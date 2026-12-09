#!/usr/bin/env python3
"""End-to-end smoke test (playwright). Run: python3 tests/e2e/smoke.py [--shots DIR]
Serves the repo on a free port and plays through the whole loop at several viewports."""
import json, os, socket, subprocess, sys, tempfile, time
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SHOTS = '/tmp/e2e'
VIEWPORTS = [('ipad', 1024, 768), ('phone', 568, 320), ('portrait', 768, 1024)]
FIRST = 'matte-3-gange-grupper'  # first station of the gange branch (leg 1)
OTHER = 'matte-3-tall-hopp-2'   # first station of another branch (leg 1)
THIRD = 'matte-3-pm-tiervenner'


def free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); p = s.getsockname()[1]; s.close(); return p


def ev(page, js):
    return page.evaluate(js)


def wait_screen(page, name, timeout=30000):
    page.wait_for_function(f"window.__skolespill && window.__skolespill.screen === '{name}'", timeout=timeout)


def shot(page, vp, name):
    os.makedirs(SHOTS, exist_ok=True)
    page.screenshot(path=f'{SHOTS}/{vp}-{name}.png')


def start_level(page, sid, level, game=None):
    ev(page, f"window.__skolespill.map.select('{sid}')")
    page.wait_for_selector('.sm-sheet:not([hidden]) .sm-card')
    page.click(f'.sm-sheet .sm-card[data-level="{level}"]')
    if level == 2:
        page.wait_for_selector('.sm-game')
        page.click(f'.sm-game[data-game="{game}"]')
    wait_screen(page, 'play')


def play_out(page, wrong_first=0, correct_then_wrong=None, timeout=120):
    """Dismiss the intro gate, then answer through the debug hook until the game ends."""
    page.wait_for_timeout(400)
    vp = page.viewport_size
    page.mouse.click(vp['width'] / 2, vp['height'] / 2)
    n = 0
    t0 = time.time()
    while ev(page, "window.__skolespill.screen") == 'play':
        if time.time() - t0 > timeout:
            raise AssertionError('game did not end')
        if correct_then_wrong is not None:
            ok = n < correct_then_wrong[0]
        else:
            ok = n >= wrong_first
        ev(page, f"window.__skolespill.answerCurrent({'true' if ok else 'false'})")
        n += 1
        page.wait_for_timeout(50)
    wait_screen(page, 'result')
    return n


def gems(page, sid):
    return ev(page, f"(window.__skolespill.state.stations['{sid}'] || {{g:[false,false,false]}}).g")


def run(p, vpname, w, h, port, errors):
    browser = None
    try:
        browser = p.chromium.launch()
    except Exception:
        browser = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    ctx = browser.new_context(viewport={'width': w, 'height': h}, accept_downloads=True, bypass_csp=True)
    page = ctx.new_page()
    page.on('console', lambda m: errors.append(f'[{vpname}] console.{m.type}: {m.text}') if m.type in ('error',) else None)
    page.on('pageerror', lambda e: errors.append(f'[{vpname}] pageerror: {e}'))
    page.goto(f'http://127.0.0.1:{port}/?test=1')

    # --- profile creation
    page.wait_for_selector('#dlg-profile[open]')
    shot(page, vpname, '01-new-profile')
    page.fill('#in-name', 'Testa')
    page.click('#grade-grid .pick[aria-label="3. trinn"]')
    page.click('#form-profile button[type=submit]')
    wait_screen(page, 'map')
    page.wait_for_timeout(800)
    shot(page, vpname, '02-map')
    assert ev(page, "document.getElementById('daily-dots').dataset.total") == '3'
    assert ev(page, "document.getElementById('daily-dots').dataset.done") == '0'
    assert page.locator('#daily-chips .chip-go').count() >= 1, 'no daily chips'

    # --- station sheet + L1 calm: some wrong answers first
    ev(page, f"window.__skolespill.map.select('{FIRST}')")
    page.wait_for_selector('.sm-sheet:not([hidden]) .sm-card')
    page.wait_for_timeout(400)
    shot(page, vpname, '03-sheet')
    page.click('.sm-sheet .sm-card[data-level="1"]')
    wait_screen(page, 'play')
    assert ev(page, "window.__skolespill.gameId") == 'calm'
    page.wait_for_timeout(500)
    shot(page, vpname, '04-calm-intro')
    page.mouse.click(w / 2, h / 2)
    page.wait_for_timeout(600)
    shot(page, vpname, '05-calm-q')
    play_out(page, wrong_first=2)
    page.wait_for_timeout(1500)
    shot(page, vpname, '06-result-gem')
    assert 'Oppdrag klart' in page.inner_text('#h-result')
    assert gems(page, FIRST)[0] is True
    page.click('#btn-map')
    wait_screen(page, 'map')
    page.wait_for_timeout(500)
    assert ev(page, "document.getElementById('daily-dots').dataset.done") == '1'
    assert ev(page, "document.getElementById('week-days').dataset.days") == '1'
    shot(page, vpname, '07-map-after')

    # --- L2 whack (new gem), then balloons (record replay)
    start_level(page, FIRST, 2, 'whack')
    assert ev(page, "window.__skolespill.gameId") == 'whack'
    page.wait_for_timeout(500)
    shot(page, vpname, '08-whack-intro')
    play_out(page)
    page.wait_for_timeout(1200)
    shot(page, vpname, '09-result-l2')
    assert gems(page, FIRST)[1] is True
    page.click('#btn-map'); wait_screen(page, 'map')
    start_level(page, FIRST, 2, 'balloons')
    assert ev(page, "window.__skolespill.gameId") == 'balloons'
    assert ev(page, "window.__skolespill.mission.kind") == 'record'
    page.wait_for_timeout(500)
    shot(page, vpname, '10-balloons-intro')
    play_out(page)
    page.wait_for_timeout(1200)
    shot(page, vpname, '11-result-record')
    page.click('#btn-map'); wait_screen(page, 'map')

    # --- L3 rocket (typed)
    start_level(page, FIRST, 3)
    assert ev(page, "window.__skolespill.gameId") == 'rocket'
    page.wait_for_timeout(500)
    page.mouse.click(w / 2, h / 2)
    page.wait_for_timeout(500)
    shot(page, vpname, '12-rocket')
    play_out(page)
    page.wait_for_timeout(1200)
    shot(page, vpname, '13-result-l3')
    assert gems(page, FIRST) == [True, True, True]
    # third mission of the day reached the daily goal? (L1,L2 counted; record does not; L3 = 3rd)
    shot(page, vpname, '13b-goal')
    assert page.is_visible('#result-goal'), 'daily goal celebration missing'
    page.click('#btn-map'); wait_screen(page, 'map')

    # --- capped mission: 4 correct then only wrong => partial progress kept
    start_level(page, OTHER, 1)
    play_out(page, correct_then_wrong=(4, 0))
    page.wait_for_timeout(1200)
    shot(page, vpname, '14-result-capped')
    assert 'Vi tar resten neste gang' in page.inner_text('#result-msg')
    p1 = ev(page, f"window.__skolespill.state.stations['{OTHER}'].p[1]")
    assert p1 == 4, f'partial progress {p1}'
    assert gems(page, OTHER)[0] is False
    page.click('#btn-map'); wait_screen(page, 'map')

    # --- quit midway keeps partial
    start_level(page, THIRD, 1)
    page.wait_for_timeout(400)
    page.mouse.click(w / 2, h / 2)
    for _ in range(3):
        ev(page, "window.__skolespill.answerCurrent(true)")
        page.wait_for_timeout(1700)
    page.click('#btn-quit')
    page.wait_for_selector('#dlg-message[open]')
    shot(page, vpname, '15-quit-dialog')
    assert 'Vil du avslutte' in page.inner_text('#dlg-msg-title')
    page.click('#dlg-msg-actions .btn-danger')
    wait_screen(page, 'map')
    pq = ev(page, f"window.__skolespill.state.stations['{THIRD}'].p[1]")
    assert pq == 3, f'quit partial {pq}'

    # --- settings behind adult lock
    page.click('#btn-settings')
    page.wait_for_selector('#dlg-lock[open]')
    shot(page, vpname, '16-lock')
    box = page.locator('#btn-lock-hold').bounding_box()
    page.mouse.move(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
    page.mouse.down(); page.wait_for_timeout(2300); page.mouse.up()
    page.wait_for_selector('#lock-step2:not([hidden])')
    page.fill('#lock-in', '1')
    page.press('#lock-in', 'Enter')
    assert page.is_visible('#lock-err')
    page.fill('#lock-in', '156')
    shot(page, vpname, '17-lock-q')
    page.press('#lock-in', 'Enter')
    wait_screen(page, 'settings')
    page.click('#set-daily .pick[data-value="4"]')
    assert ev(page, "window.__skolespill.state.settings.daily") == 4
    page.wait_for_timeout(300)
    shot(page, vpname, '18-settings')
    with page.expect_download() as dl:
        page.click('#btn-export')
    path = dl.value.path()
    data = json.load(open(path))
    assert data['app'] == 'skolespill' and data['state']['v'] == 2
    page.set_input_files('#file-import', path)
    page.wait_for_selector('#dlg-message[open]')
    page.click('#dlg-msg-actions .btn')
    page.click('#btn-settings-back'); wait_screen(page, 'map')
    assert ev(page, "document.getElementById('daily-dots').dataset.total") == '4'

    # --- reload keeps state
    before = ev(page, "JSON.stringify(window.__skolespill.state.stations)")
    page.reload()
    wait_screen(page, 'map')
    after = ev(page, "JSON.stringify(window.__skolespill.state.stations)")
    assert before == after, 'state lost on reload'
    page.wait_for_timeout(600)
    shot(page, vpname, '19-map-reloaded')

    # --- profiles screen
    page.click('#btn-player'); wait_screen(page, 'profiles')
    shot(page, vpname, '20-profiles')
    ctx.close(); browser.close()


def main():
    global SHOTS
    if '--shots' in sys.argv:
        SHOTS = sys.argv[sys.argv.index('--shots') + 1]
    only = [a for a in sys.argv[1:] if a in {v[0] for v in VIEWPORTS}]
    port = free_port()
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(0.8)
    errors = []
    try:
        with sync_playwright() as p:
            for name, w, h in VIEWPORTS:
                if only and name not in only:
                    continue
                print(f'== {name} {w}x{h}', flush=True)
                run(p, name, w, h, port, errors)
    finally:
        srv.terminate()
    if errors:
        print('\n'.join(errors)); sys.exit(1)
    print('E2E OK')


if __name__ == '__main__':
    main()

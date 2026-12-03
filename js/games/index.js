// Game registry: each entry is a module namespace exporting meta + start().
import * as invaders from './invaders.js';
import * as whack from './whack.js';
import * as balloons from './balloons.js';

export const games = [invaders, whack, balloons];

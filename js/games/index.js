// Game registry: each entry is a module namespace exporting meta + start().
import * as whack from './whack.js';
import * as balloons from './balloons.js';

export const games = [whack, balloons];

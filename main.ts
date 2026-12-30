

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
for (const value of readdirSync('/input'))
    writeFileSync('/output/' + value.slice(0, - 2) + 'out', readFileSync('/input/' + value, 'utf8').replace(/([^\n])([^\n])/ug,'$2$1'))
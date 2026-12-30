

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
for (const entry of readdirSync('/input'))
    writeFileSync('/output/' + entry.slice(0, - 2) + 'out', readFileSync('/input/' + entry, 'utf8').replace(/([^\n])([^\n])/ug,'$2$1'))

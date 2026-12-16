#!/usr/bin/env node
// Lists every remaining TODO placeholder in src/ and public/. Cross-platform (no grep needed).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, extname } from 'node:path';

const ROOTS = ['src', 'public'];
const EXTENSIONS = new Set(['.astro', '.ts', '.md', '.mdx', '.css', '.txt', '.svg', '.json']);
const SKIP = new Set([join('scripts', 'find-todos.mjs')]);

function* walk(dir) {
    for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) yield* walk(path);
        else if (EXTENSIONS.has(extname(name)) && !SKIP.has(path)) yield path;
    }
}

let count = 0;
for (const root of ROOTS) {
    for (const file of walk(root)) {
        readFileSync(file, 'utf8')
            .split(/\r?\n/)
            .forEach((line, i) => {
                if (line.includes('TODO')) {
                    count++;
                    console.log(`${relative('.', file)}:${i + 1}  ${line.trim()}`);
                }
            });
    }
}
console.log(count ? `\n${count} TODO line(s) left.` : 'No TODOs left.');

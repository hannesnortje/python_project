#!/usr/bin/env node

import { App } from './app';

async function main() {
    const app = new App();
    await app.start();
}

main().catch(console.error);

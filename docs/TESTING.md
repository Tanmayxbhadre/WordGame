# Testing Guide

## Unit & Integration Tests (Vitest)
```bash
npm test
```
Covers `@wordshift/word-dictionary`, `@wordshift/game-engine` (validation, BFS solver, AI bot, state machine), and `@wordshift/web` API helpers & multiplayer flow.

## End-to-End Tests (Playwright)
```bash
npx playwright install chromium
npm run test:e2e
```
Runs desktop Chrome and mobile Pixel 7 viewport specs against `apps/web`.

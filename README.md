# Playwright Data-Driven Test Suite – Technical Evaluation

This repository contains my submission for the Loop Technical Evaluation. 
It demonstrates a scalable, data-driven test suite for a demo Asana-style task management app using Playwright and JavaScript.

## Key Highlights

- Data-driven testing: Test scenarios are defined in `tasks.json` to minimize code duplication and improve maintainability.
- Scalable design: Each task in the JSON file automatically becomes a separate Playwright test.
- Scoped locators: Ensures tasks and their tags are correctly verified without false positives.
- Cross-browser support: Tests run on Chromium, Firefox, and WebKit.
- Clear test reporting: Failures are isolated per task for easy debugging.


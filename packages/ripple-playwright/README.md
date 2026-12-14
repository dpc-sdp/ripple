# ripple-playwright

Playwright component tests for Ripple.

Run `pnpm test-ct` to run the component tests, or `pnpm test-ui` for Playwright's interactive UI.

Mount a story by its path relative to `specs/`, without `.story.ts`, followed by its export name, such as `ripple-ui-core/RplAccordion/Default`. 
Keep callbacks and slots in the story, and expose observable callback results through the DOM.

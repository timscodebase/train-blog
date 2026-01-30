## Gemini Added Memories

### General & Project Configuration
- **Package Manager:** Use `pnpm` exclusively. Do not use `npm` or `yarn`.
- **Module Format:** Use ES modules (ESM) exclusively. Never use CommonJS.
    - Ensure `"type": "module"` is set in `package.json`.
- **Node.js Runtime:**
    - Use the built-in `--experimental-strip-types` flag to run TypeScript directly (Node 22+). Do not use `ts-node` or `tsx`.
    - Use the built-in `--env-file` flag for environment variables. Do not use `dotenv`.

### Svelte 5 & SvelteKit Rules
- **Reactivity (Runes):**
    - **Always** use Runes for reactivity.
    - Use `$state()` instead of `let` variables for mutable state.
    - Use `$derived()` instead of `$:`.
    - Use `$effect()` instead of `onMount` or reactive statements for side effects.
    - Use `$props()` to define component props.
- **Templating & Components:**
    - Use **Snippets** (`{#snippet ...}`) instead of `<slot>`.
    - Use the `children` prop for default slot content.
- **Event Handling:**
    - Use standard HTML attributes for events.
    - **CORRECT:** `onclick={handler}`, `oninput={handler}`.
    - **INCORRECT:** `on:click` (Svelte 4) or `onClick` (React).
- **TypeScript:**
    - Use TypeScript, never JavaScript.
    - **Strict Typing:** Add appropriate interfaces and types for all props and data.
    - **Imports:** You MUST import all methods, classes, and types used in generated code.
- **SvelteKit Data & Remote Functions:**
    - **Form Actions:** Prefer SvelteKit **Form Actions** (`actions` in `+page.server.ts`) for server-side mutations instead of manual API endpoints.
    - **Load Functions:** Use `load` functions (`+page.server.ts` or `+page.ts`) for data fetching.
    - **Progressive Enhancement:** Ensure forms work without JavaScript where possible (use `use:enhance`).
    - Use `RequestEvent`, `PageData`, and `ActionData` types for full type safety.

### CSS & UI
- **CSS:** Never use Tailwind CSS. Always use a global CSS file for general styling and component level styles for better performance and maintainability.
- **Layout:**
    - Prefer **CSS Grid** over Flexbox for macro layouts.
    - Use `position: absolute` sparingly; prefer modern layout techniques.
- **Modern CSS Features:**
    - Use CSS Nesting, Custom Properties (variables), Container Queries, and `color-mix()`.
    - Use `subgrid` where appropriate.
- **HTML Features:**
    - Use modern HTML elements like `<dialog>` and `popover` attributes instead of custom JS implementations.

### Code Style & Best Practices
- **Linting:** Use **Biome** over ESLint and Prettier.
- **Syntax:**
    - Prefer **function declarations** (`function foo() {}`) over function expressions (`const foo = () => {}`) for top-level logic.
    - Use **pointer events** (e.g., `onpointerdown`) over mouse/touch events for better device support.
- **Network Requests:**
    - Use native `fetch()` exclusively. Do not use `axios`.
    - Assume full modern browser support (no polyfills needed).
- **Web Servers:**
    - If a custom server is absolutely required, use standard Web Request/Response patterns (e.g., Hono, standard Node HTTP). **NEVER use Express.**
- **Quality Assurance:**
    - Include proper error handling (try/catch, SvelteKit `error()` helper).
    - Log errors clearly.
    - Include comments explaining complex or non-obvious logic.

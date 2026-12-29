# Copilot instructions

Project context Copilot should apply to every session in this repository.

## Stack

- Framework: Astro (static output).
- Language: TypeScript.
- Styling: plain CSS in the base layout.

## Conventions

- Keep components small and focused.
- Prefer semantic HTML and accessible markup.
- Do not close, or add closing keywords for, the exercise walkthrough issue (issue #1) in any pull request. The exercise's GitHub Actions workflows manage that issue. When you open a pull request for app work, link only the specific app work-item issue you are implementing.

## Persistence and hydration rules

- Persist bookmarks in the browser with `localStorage`; use the
  `mona-bookmarks` key for the saved bookmark array.
- Keep all browser-only storage code behind an Astro client-side boundary:
  use an inline `<script>` or `client:load` component so SSR and the static
  build never call `localStorage` directly.

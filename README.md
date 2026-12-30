# NecroMerger Event Timer

Plan and track NecroMerger events. A static web app: progress is saved in the browser's local storage.

```sh
npm install
npm run dev      # development server
npm test         # unit tests, including template validation
npm run build    # static site in dist/
```

`dist/` can be hosted on any static host, including in a subfolder.

## Adding an event template

1. Copy `src/templates/example.ts` and fill in the milestones. The format is documented in `src/types.ts`.
2. Add the template to the list in `src/templates/index.ts`.
3. Run `npm test` to check its ids and times.

Milestone times are `HH:MM` since the start of the event, and hours may exceed 23. Keep ids unchanged once published, as saved progress refers to them.

The example template is only listed by the development server.

# vendor

Unpublished builds of Hylē's own dependencies, until they reach npm.

- `kenos-ui-react-datepicker-0.5.3-3ff52e9.tgz`: `@kenos-ui/react-datepicker` from
  `allysontsoares/kenos-ui` at commit `3ff52e9` (keyboard focus fixes in the popover), packed
  with `pnpm pack` in `packages/datepicker`. Once a version with those fixes is published, set
  `packages/ui/package.json` back to `"@kenos-ui/react-datepicker": "catalog:"` and delete it.

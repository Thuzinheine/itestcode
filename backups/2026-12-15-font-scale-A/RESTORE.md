# Font-scale fix A — pre-change backup

Snapshot taken before the typography fixes:

1. `src/index.css` — scope the `0.94em` optical scale on `.font-mono` to the
   `components` layer so Tailwind's `text-xs` / `text-sm` / `text-[11px]`
   utilities win again.
2. `src/App.tsx` — scan result page heading `text-lg` (18px) -> `text-base`
   (16px), matching the other pages.

Files:

- `index.css.bak` (8859 bytes, SHA256 prefix 4D99FA7073AF4286)
- `App.tsx.bak` (206945 bytes, SHA256 prefix F52B2D520F68AF91)

## Restore

From the project root:

```powershell
Copy-Item -LiteralPath 'backups\2026-12-15-font-scale-A\index.css.bak' -Destination 'src\index.css' -Force
Copy-Item -LiteralPath 'backups\2026-12-15-font-scale-A\App.tsx.bak' -Destination 'src\App.tsx' -Force
```

Then run `npm run lint` and `npm run build` again.

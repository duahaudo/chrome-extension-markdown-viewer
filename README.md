# Markdown Viewer

Chrome extension that opens `.md` files (any URL, local files, Google Drive/Docs) in a markdown viewer with an outline, themes and a raw/rendered toggle.

## Build

```sh
npm install && npm run build
```

Then open `chrome://extensions`, enable Developer mode, click "Load unpacked" and select `dist/`.

For local files (`file:///…/*.md`), also turn on "Allow access to file URLs" in the extension details.

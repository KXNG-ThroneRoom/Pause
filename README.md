# Pause

![Illustration of the Pause browser extension](media/cover.png)

Pause puts a five-minute math challenge in front of X, Twitter and Instagram. It runs inside your browser. Command-line tools, API clients and separate scraping browsers keep working.

## Demo

[Watch the 20-second launch trailer](media/demo.mp4). The trailer animates a sample challenge and skips steps. Sound on for the original score.

## How it works

Solve ten problems like **12 × 3 + 150 − 24**. The timer counts only while the challenge has focus. Each question shows a new red warning. The pulse stops when your device requests reduced motion.

Finishing both steps opens the requested page for up to five minutes. Hiding the unlocked tab or loading a fresh page brings the challenge back. Navigation within a single-page app can continue until the timer expires.

## Chrome and Brave

1. Download and extract this repository.
2. Open `chrome://extensions` or `brave://extensions` and enable Developer mode.
3. Choose **Load unpacked** and select the **chromium** folder. Reload any open target pages.

## Safari on Mac and iPhone

With Xcode installed on a Mac, run this from the repository root. Replace the bundle identifier with your own unique identifier.

```sh
xcrun safari-web-extension-converter "$PWD/safari" --app-name PauseSafari --bundle-identifier com.example.PauseSafari --copy-resources
```

In Xcode, select your signing team for the app and extension targets. Run the macOS scheme on your Mac or the iOS scheme on your connected iPhone. Free development builds may need periodic renewal.

Enable Pause in Safari Extensions and grant website access individually for x.com, twitter.com and instagram.com. Reload the page. Check that the timer and first problem appear. Private browsing needs separate permission.

## Scope and privacy

Pause adds friction. You can disable it. It cannot block native apps or another browser without the extension. It temporarily keeps the requested URL in extension session storage to return you to the page. The extension has no analytics or external backend.

## Tests

Run from the repository root with Node.js. These simulate the browser APIs and clock. Test permissions and redirects separately in a real browser.

```sh
node tests/chromium.cjs
node tests/safari.cjs
```

## License

[MIT](LICENSE)

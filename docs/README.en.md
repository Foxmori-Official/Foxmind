<div align="center">
  <img src="../public/icons/foxmind.svg" alt="" width="80" height="80">
  <h1>Foxmind</h1>
  <p>Summarize pages and selections, revisit local summaries, export pages and send resources to Foxdown</p>
  <p><a href="https://github.com/Foxmori-Official/Foxmind/releases/latest">Download</a> · <a href="../README.md">简体中文</a></p>
  <p><a href="https://chromewebstore.google.com/detail/mkegimjlnmfpekldpmibabhljacigkkk"><img src="https://raw.githubusercontent.com/Foxmori-Official/Foxdown/main/docs/assets/chrome-web-store-badge.png" alt="Install Foxmind from the Chrome Web Store" width="170" height="48"></a></p>
</div>

## Quick install

1. Install Foxmind from the [Chrome Web Store](https://chromewebstore.google.com/detail/mkegimjlnmfpekldpmibabhljacigkkk). To install manually, download and extract `foxmind-0.0.4.zip` from [GitHub Releases](https://github.com/Foxmori-Official/Foxmind/releases/latest). Open `chrome://extensions` or `edge://extensions`, enable **Developer mode**, select **Load unpacked**, and choose the folder containing `manifest.json`.
2. Choose an AI service. For Foxmori, sign in at [foxmori.com](https://foxmori.com/#models), read your account and obtain a key, or enter an existing Foxmori key. For another provider, select Custom AI service.
3. Choose a chat model and enable page content permission. Pin Foxmind, open a webpage, click its icon and choose **Summarize page**.

Click the toolbar icon again to close the panel. The manifest requires Chrome / Edge 116 or later. Automated browser acceptance uses Chromium.

For manual upgrades, replace the files in the original extension folder, reload the extension and refresh open pages. See the corresponding [release notes](https://github.com/Foxmori-Official/Foxmind/releases) for features in a downloaded build.

## Interface

Foxmind follows the Foxmori website’s palette and font stacks, with original clay illustration icons bundled locally. Settings place model, account and Foxdown controls on the left and the searchable archive on the right, with light and dark appearance support.

## Features

- Summarize pages with expandable source passages. Completed summaries stay visible when you navigate.
- Summarize selections independently between the page summary and resources.
- Search locally archived summaries by title, URL, summary or quoted evidence, then open, delete or clear records.
- Export pages as static HTML or Markdown. HTML retains external asset URLs.
- Discover attachments and permitted media requests, then send them to a Foxdown server.

The interface supports English and Simplified Chinese.

## Custom AI service

Select Custom AI service in Settings and enter an OpenAI-compatible API base URL, API key and model ID. Load models from /models or enter a model ID directly, then save and grant access to the service. A root URL defaults to /v1. Pasted /chat/completions URLs are converted to their base URL.

Leave the key empty only for services that do not require authentication. Foxmori and custom configurations are stored separately. Switching services or changing the API address requires page content permission again. Requests go directly to the selected service and use non-streaming Chat Completions with source-backed JSON summaries.

## Foxdown

Start [Foxdown](https://github.com/Foxmori-Official/Foxdown), enter its server address in Settings and add its Web API token if configured. The default local address is http://127.0.0.1:16801. Connect and save, then refresh resources after starting media playback.

## Privacy

Summaries require page content permission and an explicit button click. Page titles and extracted text are sent to the selected AI service. Normal-window summaries, quoted passages and full source URLs remain in this browser profile's local archive and are available after switching Foxmori accounts. Private-window summaries last until that window closes.

Settings and API keys are stored locally. Page export runs locally. Download handoff sends resource URLs and required request headers to the configured Foxdown server.

## Build

Use Node.js 26 and npm.

~~~sh
git clone https://github.com/Foxmori-Official/Foxmind.git
cd Foxmind
npm ci
npm run build
~~~

Load dist in the browser. Run npm run typecheck and npm test for checks. Install Chromium with npx playwright install chromium, then run npm run test:browser. On a headless Linux host use xvfb-run --auto-servernum npm run test:browser. Run npm run package to create the ZIP and SHA256 checksums. GitHub Actions builds release artifacts.

## License

Foxmind uses GPL-3.0. Mozilla Readability, Turndown and its GFM plugin retain their respective licenses. [License](../LICENSE)

See the [Chinese README](../README.md#致谢与许可) for related projects.

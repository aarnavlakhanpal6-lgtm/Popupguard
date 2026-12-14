# Popupguard
PopupGuard is a lightweight Manifest V3 browser extension for Chrome and Edge designed to block intrusive ads and unsolicited popups on everyday and sketchy websites.
# 🛡️ PopupGuard

A lightweight Manifest V3 browser extension for Chrome and Edge that blocks unsolicited popups, malicious ad networks, and forced redirects on sketchy and everyday websites.

## Features
- **Network-Level Blocking:** Uses `declarativeNetRequest` to block known ad and popup domains before they load.
- **Anti-Popup Script:** Overrides `window.open` to stop background scripts from spawning unwanted tabs without user interaction.
- **Zero Tracking:** Runs 100% locally with minimal permissions.

## Installation (Developer Mode)
1. Clone or download this repository.
2. Open Chrome/Edge and navigate to `chrome://extensions`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the `popup-guard-extension` folder.
5. 

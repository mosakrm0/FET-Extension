# BAU Portal 95 (Chrome Extension)

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Manifest](https://img.shields.io/badge/Manifest-V3-green.svg)
![Tech Stack](https://img.shields.io/badge/Tech-Vanilla_JS_%7C_CSS3-orange.svg)

A lightweight, zero-dependency Chrome Extension that transforms the legacy student registration portals (`/reg_new/`) of **Al-Balqa Applied University (BAU)** — including the University Center and all BAU faculties and colleges — into an authentic, responsive **Vintage Windows 95** desktop experience, without affecting any backend functionality.

## Key Features

* **Authentic Windows 95 UI:** Classic `#008080` teal desktop, `#C0C0C0` 3D beveled window chrome, `#000080` → `#1084D0` titlebars, Explorer-style RTL sidebar, sunken data wells, and a bottom taskbar with a live system-tray clock.
* **Classic Light & Win95 Night Dark Modes:** Switch seamlessly between Classic Win95 Light and Win95 Night Dark, synced live across all open portal tabs via `chrome.storage.local`.
* **One-Click Enable/Disable:** Toggle the Windows 95 UI on or off anytime from the extension popup.
* **Fully Responsive:** Adapts cleanly across wide desktops, laptops, tablets (off-canvas RTL drawer), and mobile screens (touch-friendly controls, `16px` inputs, and stacked grade cards).
* **Practical Enhancements:** Client-side quick search/filter on long study plans and grade tables, one-click Student ID copy, and clean `@media print` transcript styling.
* **Safe Legacy Integration:** Preserves all legacy JSP IDs, hidden login inputs, server error banners, and backend handlers.

## Technical Architecture

* `manifest.json`: Configured for **Manifest V3** with minimal `storage` permission, wired `action` popup, and `icons`.
* `content.js`: Isolated-world bridge that syncs `bauTheme` and `bauEnabled` via `chrome.storage.local` + `chrome.storage.onChanged` and injects `modern-ui.js` into the page's `MAIN` world.
* `modern-ui.js`: Core Windows 95 UI engine that safely detects Login, Main Portal, and standalone subpages, overriding legacy rendering functions without breaking backend state.
* `styles.css`: Clean, modular Windows 95 Design System with 3D bevels, Dark Mode tokens, responsive breakpoints, and print styles.
* `popup.html` / `popup.js`: Windows 95 Properties dialog for toggling the extension and switching themes.

## Installation (Developer Mode)

1. Clone this repository:
   ```bash
   git clone https://github.com/mosakrm0/bau-portal-modernizer.git
   ```
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select this repository folder.
5. Visit the FET Student Portal (`/reg_new/`) and enjoy the Windows 95 experience.

## Project Structure

```text
├── icons/               # Retro Win95 extension icons (16x16, 48x48, 128x128)
├── content.js           # Isolated-world bridge & storage sync
├── manifest.json        # Extension configuration (Manifest V3)
├── modern-ui.js         # MAIN-world Win95 UI engine & legacy overrides
├── popup.html           # Win95 Properties popup interface
├── popup.js             # Popup theme & enable/disable logic
├── README.md            # Project documentation
└── styles.css           # Windows 95 Design System & responsive styles
```

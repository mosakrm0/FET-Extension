# BAU Portal 95 (Chrome, Edge & Firefox Extension)

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Manifest](https://img.shields.io/badge/Manifest-V3-green.svg)
![Tech Stack](https://img.shields.io/badge/Tech-Vanilla_JS_%7C_CSS3-orange.svg)

A lightweight, zero-dependency Manifest V3 browser extension (compatible with **Google Chrome**, **Microsoft Edge**, and **Mozilla Firefox**) that transforms the legacy student registration portals (`/reg_new/`) of **Al-Balqa Applied University (BAU)** — including the University Center and all BAU faculties and colleges — into an authentic, responsive **Win95 Remastered Interactive Desktop OS** experience, without affecting any backend functionality.

## Key Features

* **Win95 Remastered Desktop OS:** Subtle dithered `#008080` teal desktop with colorful 32px shortcut icons for every portal section, a compact **Student Info** desktop widget, and a bottom taskbar with **Show Desktop**, theme toggle, and a live system-tray clock.
* **Single Active Tabbed Window:** Top folder-tab strip for 1-click switching between portal sections, plus working **Minimize (`_`)**, **Maximize/Restore (`□`)**, and **Close to Desktop (`×`)** window controls.
* **Authentic `BAU 95` Start Menu:** Classic Start Menu with a vertical navy **`BAU 95`** banner, all 9 portal sections, Quick Print, Light/Dark theme toggle, and Shut Down (Logout).
* **Win95 Network Logon Dialog:** Clean horizontal login dialog that preserves hidden JSP form fields and only displays actual server error messages.
* **Classic Light & Win95 Night Dark Modes:** Switch seamlessly between Classic Win95 Light and Win95 Night Dark, synced live across all open portal tabs via `chrome.storage.local`.
* **One-Click Enable/Disable:** Toggle the Windows 95 UI on or off anytime from the extension's Win95 Properties popup.
* **Full Portal Coverage & Enhancements:**
  * Overrides all core portal screens, including **Registration** (segmented Win95 plan progress bars, searchable courses grid, time-conflict detection, live weekly timetable with Print & `.ics` calendar export, responsive section/registered tables) and **Diploma Equalization** (also accessible from the Start Menu when available).
  * **Interactive What-If GPA Calculator** inside the Grades dashboard, plus client-side quick search/filter (`/` to focus, `Esc` to clear, `Alt+1..9` tab switching), one-click Student ID copy, and clean `@media print` transcript styling.
  * Null-safe `sendRMIRequest` patch and `doOnLoad()` startup re-render so sections load instantly without requiring a page refresh.
* **Fully Responsive:** Adapts cleanly across wide desktops, laptops, tablets (`<= 1024px`), and mobile screens (`<= 640px` touch-friendly controls and `16px` inputs; `<= 520px` stacked labeled grade cards).

## Supported Portals

Automatically activates on `/reg_new/*` across all HTTP/HTTPS ports for:

`*.bau.edu.jo`, `*.fet.edu.jo`, `*.huson.edu.jo`, `*.amman.edu.jo`, `*.irbid.edu.jo`, `*.ajloun.edu.jo`, `*.karak.edu.jo`, `*.zarqa.edu.jo`, `*.aqaba.edu.jo`, `*.maan.edu.jo`, `*.shoubak.edu.jo`, `*.alia.edu.jo`, `*.rahma.edu.jo`

## Technical Architecture

* `manifest.json`: Configured for **Manifest V3** with minimal `storage` permission, wired `action` popup, `icons`, and all-BAU `/reg_new/*` match patterns.
* `content.js`: Isolated-world bridge that syncs `bauTheme` and `bauEnabled` via `chrome.storage.local` + `chrome.storage.onChanged` and injects `styles.css`, `modern-ui.js`, and `modules/*.js` into the page's `MAIN` world.
* `modern-ui.js`: MAIN-world Win95 Desktop OS engine that safely detects Login, Main Portal, and standalone subpages, overriding legacy rendering functions while preserving all backend state.
* `modules/`: Modular feature overrides for `registration.js`, `grades-plan.js`, `portal-apps.js`, and `bootstrap.js` (final startup re-render).
* `styles.css`: Clean, modular Win95 Remastered Design System with 3D bevels, Dark Mode tokens, responsive breakpoints, and print styles.
* `popup.html` / `popup.js`: Win95 Properties dialog for toggling the extension, switching themes, and opening BAU's all-faculties registration hub.

## Installation (Developer Mode)

1. Clone this repository:
   ```bash
   git clone https://github.com/mosakrm0/bau-portal-modernizer.git
   ```
2. **Google Chrome / Microsoft Edge:**
   - Navigate to `chrome://extensions/` (or `edge://extensions/`).
   - Enable **Developer mode**.
   - Click **Load unpacked** and select the `FET-Extension` folder.
3. **Mozilla Firefox:**
   - https://addons.mozilla.org/en-US/firefox/addon/bau-portal-95/
4. Visit any BAU Student Portal (`/reg_new/`) and enjoy the Windows 95 experience.

## Project Structure

```text
├── icons/               # Retro Win95 extension icons (16x16, 48x48, 128x128)
├── modules/             # Modular feature overrides & bootstrap loader
│   ├── bootstrap.js     # Final startup re-render (doOnLoad)
│   ├── grades-plan.js   # Study plan & grades overrides
│   ├── portal-apps.js   # Services, announcements, payment, transfer, etc.
│   └── registration.js  # Course registration & section overrides
├── content.js           # Isolated-world bridge & storage sync
├── manifest.json        # Extension configuration (Manifest V3)
├── modern-ui.js         # MAIN-world Win95 Desktop OS engine & legacy overrides
├── popup.html           # Win95 Properties popup interface
├── popup.js             # Popup theme & enable/disable logic
├── README.md            # Project documentation
└── styles.css           # Win95 Remastered Design System & responsive styles
```

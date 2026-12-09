# Hammerspoon 2 Key Mappings

[简体中文](README.md) · English

Customize macOS shortcuts with Hammerspoon 2 and edit them in a local browser-based settings page. Use regular keys or modifiers as triggers, and assign actions globally or per app. When both rules match the same shortcut, the rule for the frontmost app wins.

Actions include sending keystrokes, typing text, launching or focusing apps, controlling volume and media, running system functions, arranging windows, and switching Spaces. Caps Lock acts as a trigger instead of toggling capitalization. Unmapped Caps Lock combinations still work as Hyper (⌘⌥⌃⇧).

## Setup

1. Put the repository files in your Hammerspoon 2 configuration directory (for example, `~/.config/Hammerspoon2`), preserving the layout of `init.js`, `lib/`, and `web/`. Back up and merge any existing configuration before replacing files.
2. Start Hammerspoon 2, grant Input Monitoring, Accessibility, and event-posting permissions, then reload the configuration. Key mappings work without the settings page running.
3. To edit mappings, install Node.js and pnpm and make sure `hs2` is on your `PATH`. Run this from the configuration directory:

   ```sh
   pnpm run web
   ```

4. Open the [local settings page](http://127.0.0.1:47329/). Press `Ctrl+C` or close the terminal tab running the command to stop the server. Active mappings stay in effect. If the server is already running, `pnpm run web` can take over and stop it.

## Edit mappings

1. Select or create a trigger combination, then select the key to map.
2. Choose an action and a scope. Leave the app field blank for a global rule, or enter a bundle ID to limit it to the frontmost app.
3. Click **暂存规则** (Stage Rule), then **保存并应用** (Save and Apply). On success, the rules are written to `keymap.json` in the configuration directory and take effect without a reload.

The **系统功能** (System Functions) group includes display brightness, keyboard backlight, Mission Control, Spotlight, Dictation, Do Not Disturb, Launchpad/Apps, input source switching, Emoji & Symbols, and Lock Screen. Brightness and backlight require supported hardware. To use Dictation, enable it in System Settings and focus a text field that supports it. Spotlight and input source switching use your macOS keyboard shortcut settings. Do Not Disturb uses Control Center and supports English, Simplified Chinese, and Traditional Chinese.

`keymap.json` is local and ignored by version control. The built-in mappings are used if the file is missing or cannot be loaded. If the settings page reports that the keyboard listener is unavailable after you update permissions, reload Hammerspoon 2 and run `pnpm run web` again.

## Built-in mappings

| Shortcut | Sends |
| --- | --- |
| `Caps Lock` + `H` / `J` / `K` / `L` | `←` / `↓` / `↑` / `→` |
| `⌘1` | `⌃⇧Tab` |
| `⌘2` | `⌃Tab` |

## Development

- [`init.js`](init.js): loads the configuration and starts the keyboard listener.
- [`lib/keymap.js`](lib/keymap.js): defines the built-in mappings, validates rules, and matches keystrokes.
- [`web/`](web/): local settings page.

Run the key mapping tests:

```sh
pnpm test
```

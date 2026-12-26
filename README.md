# Kova

A Windows desktop app for finding Minecraft Java Edition modpacks together with friends. The interface is in Russian. Project descriptions appear in the language used by their authors.

**Version 0.1.0 · Catalog preview**
Search Modrinth by name, narrow the results by Minecraft version, loader or category, and save favorites on your computer. Switch between a list and a grid, choose an accent color or use a picture as your background.

![Kova showing Modrinth modpacks and filters](docs/catalog.png)

## Current limits

Selecting a pack opens its Modrinth page. The CurseForge button opens the official catalog in your browser. Built-in CurseForge search, pack installation, Microsoft sign-in and game launch are planned.

## Run on Windows

Install Git and Node.js with npm. From PowerShell run

```powershell
git clone https://github.com/Ko4ergaaa/Kova.git
cd Kova
npm.cmd ci
npm.cmd start
```

The catalog needs an internet connection. Preferences and favorites stay on the device.

| Command | Result |
| --- | --- |
| `npm.cmd run build` | Check TypeScript and build the React interface with Vite |
| `npm.cmd test` | Test the built app in Electron with Playwright and a separate profile. Requires Modrinth access |
| `npm.cmd run package` | Create the portable Windows folder in `release\Kova` |

Keep the entire folder together and run `Kova.exe` inside it.

## Appearance

![Kova accent colors and background settings](docs/settings.png)

Kova is an independent hobby project. Modpack icons, names and descriptions belong to their respective creators.

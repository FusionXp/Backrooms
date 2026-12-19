<div align="center">

<img src="img/readme/banner.png" alt="Backrooms - Bigotes Group" width="100%">

<br>

<img src="https://readme-typing-svg.demolab.com?font=Special+Elite&size=20&duration=3500&pause=900&color=F2E6A6&center=true&vCenter=true&width=650&lines=La+pared+no+estaba+ah%C3%AD.;No+sigas+las+voces.;Si+te+quedas+quieto%2C+algo+se+acerca." alt="Animated tagline: the wall wasn't there / don't follow the voices / if you stand still, something gets closer">

<br>

<a href="https://github.com/FusionXp/Backrooms/releases/download/v0.4/Backrooms_Beta_0.4.rar"><img src="https://img.shields.io/badge/Download-Beta_0.4-F2E6A6?style=for-the-badge&labelColor=0B0B14" alt="Download Beta 0.4"></a>
<a href="https://fusionxp.github.io/Backrooms/"><img src="https://img.shields.io/badge/Official-website-00F0FF?style=for-the-badge&labelColor=0B0B14" alt="Official website"></a>
<img src="https://img.shields.io/badge/Price-Free-FF2E63?style=for-the-badge&labelColor=0B0B14" alt="Free">

<br>

<img src="https://img.shields.io/badge/Godot-0B0B14?style=flat-square&logo=godotengine&logoColor=00F0FF" alt="Made with Godot">
<img src="https://img.shields.io/badge/Windows_10%2F11-0B0B14?style=flat-square&logo=windows&logoColor=00F0FF" alt="Windows 10/11">
<img src="https://img.shields.io/badge/Status-In_development-0B0B14?style=flat-square&labelColor=FF2E63" alt="In development">

</div>

---

# BACKROOMS

First-person psychological horror game for Windows, made by **Bigotes Group** (Joel Serrano and Anthony Lozada).
You lean on a wall in an empty office at 03:17 a.m. and fall into an endless maze. You have no weapons: only a flashlight that runs out, an old camera, your ears and your nerves.

This repository holds **the landing page** (Spanish) and links to the game downloads. The page lives at <https://fusionxp.github.io/Backrooms/>.

```
Genre:      Psychological horror · Survival horror
Platform:   Windows 10/11 (64-bit)
Engine:     Godot Engine
Version:    Beta 0.4
Price:      Free
```

## The game

| | |
|---|---|
| Changing maze | Every run generates new corridors. |
| Night-vision camera | Sees in the dark and rewinds what happened behind you. It sometimes fails and needs a hit. |
| 4-minute flashlight | The battery does not recharge. |
| Sound that follows you | Whispers, footsteps that are not yours and recorded voices. Play with headphones. |
| Four creatures | Every level has its own monster and its own way of hunting. |
| Sanity | When it drops: hallucinations and blackouts. |

| Level | Name | Goal | Creature |
|:-:|---|---|---|
| `00` | **The Lobby** | Turn on 3 light boxes to open the exit | The shadow that gets closer |
| `01` | **Habitable Zone** | Survive between storage rooms and offices | The Smiler |
| `02` | **The Pools** | Dive, hide and find the drain | The Drowned |
| `03` | **Lights Out** (new) | Follow 3 radios, ignore the voices, reach the elevator | The Imitators |

<table>
  <tr>
    <td><img src="img/level0-corridor.jpg" alt="Level 0: a creature at the end of a yellow corridor"></td>
    <td><img src="img/level1-safe-zone.jpg" alt="Level 1: the safe zone"></td>
  </tr>
  <tr>
    <td align="center"><sub>Level 0 · The Lobby</sub></td>
    <td align="center"><sub>Level 1 · Habitable Zone</sub></td>
  </tr>
  <tr>
    <td><img src="img/level2-pools.jpg" alt="Level 2: flooded pools"></td>
    <td><img src="img/level3-pipe.jpg" alt="Level 3: the pipe you fell through"></td>
  </tr>
  <tr>
    <td align="center"><sub>Level 2 · The Pools</sub></td>
    <td align="center"><sub>Level 3 · Lights Out</sub></td>
  </tr>
</table>

## How to play

1. Download **[Backrooms_Beta_0.4.rar](https://github.com/FusionXp/Backrooms/releases/download/v0.4/Backrooms_Beta_0.4.rar)** (228 MB).
2. Extract the `.rar` file (Windows 11 opens it natively; on Windows 10 use WinRAR or 7-Zip).
3. Open `Backrooms - Bigotes Group.exe`.
4. If the blue "Windows protected your PC" screen appears, click "More info" and then "Run anyway". It shows up for most new indie games that are not signed with a paid certificate.

Only download the game from this repository or from the [official page](https://fusionxp.github.io/Backrooms/).

<details>
<summary>Check that the file is the official one (SHA-256)</summary>

```
c3dc6737491a687c1033e8edcc76b752c9277d2e2c01ed95e55e0d132ee2c922
```

In PowerShell, inside the folder with the file:

```
Get-FileHash Backrooms_Beta_0.4.rar
```

</details>

| Key | Action | Key | Action |
|:-:|---|:-:|---|
| `W A S D` | Walk | `F` | Flashlight |
| `Shift` | Run (makes noise) | `C` | Video camera |
| `Ctrl` | Walk slowly · dive | `N` | Night vision |
| `Space` | Swim up | `G` | Hit the camera when it fails |
| `Q` / `E` | Lean around corners | `TAB` | Show the objective |
| `Click` | Use · pick up | `R` | Rewind the camera (Level 3) |
| `Esc` | Pause | `Right click` | Throw a light stick (Level 3) |

Minimum: Windows 10 64-bit, 4-core CPU, 8 GB RAM, Vulkan GPU with 2 GB (GTX 1050 or similar), 700 MB free.
Recommended: Windows 11, 6-8 cores, 16 GB RAM, GTX 1660 / RTX 3050 or better, headphones.

---

## The website

A static page: plain HTML, CSS and JavaScript (ES modules). No framework, no build step, no cookies, no tracking. It is published with GitHub Pages straight from the repository.

### Features

- Dark horror look with film grain, hero parallax, glitch title and a typed clock in the story.
- Level cards and a filterable gallery that open in an image viewer (native `<dialog>`: Escape key, focus trap, swipe on phones, arrow keys).
- Keyboard section: press a key and it lights up on the page.
- Download block with the SHA-256 check and a "copy" button.
- "Reduce animations" switch. It also follows the system setting `prefers-reduced-motion`.
- Current section underlined in the menu; clickable logo; skip link; mobile menu.
- Unknown addresses go to a friendly `404.html`; unknown or old Spanish `#hashes` are cleaned or mapped to the new ones.

### Folder structure

```
index.html            the page (Spanish text, English code)
404.html              page for unknown addresses
css/                  one file per topic (tokens, base, header, hero, gallery, viewer...)
fonts/                Special Elite and Inter, self-hosted (no Google Fonts)
img/                  screenshots, icons, grain texture
js/
  config.js           release data (version, date, size, link, SHA-256), site url, timings
  app.js              starts everything
  data/               screenshot list
  lib/                pure functions (routes, gallery helpers, date format)
  services/           preferences saved in the browser
  ui/                 one module per behavior (menu, scroll, viewer, gallery, effects...)
tests/                node:test checks
```

### Publishing a new version

1. Create the GitHub release and upload the `.rar`.
2. Edit **`js/config.js`**: `version`, `date`, `sizeMb`, `fileName`, `url`, `sha256`.
3. Update the same values in `index.html` (download box, changelog, hero note) and in this README.
4. Add the new screenshots to `js/data/screenshots.js` and `img/`.
5. Run `npm test`. It fails if the page, the README and `config.js` disagree, or if a link or image is broken.

### Security

- `Content-Security-Policy` in a `<meta>` tag: `default-src 'none'`, scripts, styles, fonts and images only from the same origin. No inline scripts or styles, no `eval`.
- No `innerHTML` anywhere (ESLint blocks it); elements are built with `textContent`.
- External links use `rel="noopener noreferrer"`. Referrer policy: `strict-origin-when-cross-origin`.
- Hash routes are checked against a whitelist.
- Known limits: GitHub Pages does not allow custom HTTP headers, so `frame-ancestors`, HSTS and similar headers cannot be set, and the CSP can only come from the `<meta>` tag.

### Privacy

No cookies, no forms, no analytics. The only thing saved in the visitor's browser is the "reduce animations" choice (`localStorage`, key `backrooms.reduceMotion`).

### Development

```bash
npm install        # only needed for ESLint
npm test           # unit and consistency tests (no dependencies)
npm run lint       # ESLint
python3 -m http.server 8000   # then open http://localhost:8000
```

The `404.html` file uses `<base href="/Backrooms/">`, so it only previews correctly on GitHub Pages.

### Roadmap

- English version of the page.
- Show the version and download link from `config.js` automatically (needs a small build step, so it is not done yet).
- Screenshots as WebP.

---

<div align="center">

A game by **Bigotes Group** · More projects in **[Joel Serrano's portfolio](https://fusionxp.github.io)**

<sub>Inspired by the Backrooms concept.</sub>

</div>

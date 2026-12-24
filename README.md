<div align="center">

<img src="img/readme/banner.png" alt="Backrooms - Bigotes Group" width="100%">

<br>

<img src="https://readme-typing-svg.demolab.com?font=Special+Elite&size=20&duration=3500&pause=900&color=F2E6A6&center=true&vCenter=true&width=650&lines=La+pared+no+estaba+ah%C3%AD.;No+sigas+las+voces.;Si+te+quedas+quieto%2C+algo+se+acerca." alt="Animated tagline: the wall wasn't there / don't follow the voices / if you stand still, something gets closer">

<br>

<a href="https://github.com/FusionXp/Backrooms/releases/download/v0.5/Backrooms_Beta_0.5.zip"><img src="https://img.shields.io/badge/Download-Beta_0.5-F2E6A6?style=for-the-badge&labelColor=0B0B14" alt="Download Beta 0.5"></a>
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
Version:    Beta 0.5
Age:        18+ (blood and violence, can be reduced in the options)
Price:      Free
```

## The game

| | |
|---|---|
| Changing maze | Every run generates new corridors. |
| Night-vision camera | Sees in the dark and rewinds what happened behind you. It sometimes fails and needs a hit. |
| Flashlight with batteries | It runs out. Spare batteries are hidden in the levels. |
| Inventory | Five slots for batteries and almond water (keys 1 to 5). |
| 3D cutscenes | Seven scenes made inside the game engine. |
| Sound that follows you | Whispers, footsteps that are not yours and recorded voices. Play with headphones. |
| Four creatures | Every level has its own monster and its own way of hunting. |
| Sanity | When it drops: hallucinations and blackouts. Almond water calms you down. |

| Level | Name | Goal | Creature |
|:-:|---|---|---|
| `00` | **The Lobby** | Turn on 3 light boxes to open the exit | The Shadow |
| `01` | **Habitable Zone** | Survive between storage rooms and offices | The Smiler |
| `02` | **The Pools** | Dive, hide and find the drain | The Drowned |
| `03` | **Lights Out** | Follow 3 radios, ignore the voices, reach the elevator | The Imitators |

<table>
  <tr>
    <td><img src="img/level0-corridor.webp" alt="Level 0: a creature at the end of a yellow corridor"></td>
    <td><img src="img/level1-dock.webp" alt="Level 1: the loading dock"></td>
  </tr>
  <tr>
    <td align="center"><sub>Level 0 · The Lobby</sub></td>
    <td align="center"><sub>Level 1 · Habitable Zone</sub></td>
  </tr>
  <tr>
    <td><img src="img/level2-pools.webp" alt="Level 2: flooded pools"></td>
    <td><img src="img/level3-imitator.webp" alt="Level 3: an Imitator seen with night vision"></td>
  </tr>
  <tr>
    <td align="center"><sub>Level 2 · The Pools</sub></td>
    <td align="center"><sub>Level 3 · Lights Out</sub></td>
  </tr>
</table>

## How to play

1. Download **[Backrooms_Beta_0.5.zip](https://github.com/FusionXp/Backrooms/releases/download/v0.5/Backrooms_Beta_0.5.zip)** (541 MB).
2. Extract the `.zip` file (right click, "Extract all").
3. Open `Backrooms.exe`.
4. If the blue "Windows protected your PC" screen appears, click "More info" and then "Run anyway". It shows up for most new indie games that are not signed with a paid certificate.

Only download the game from this repository or from the [official page](https://fusionxp.github.io/Backrooms/).

<details>
<summary>Check that the file is the official one (SHA-256)</summary>

```
5e0c85bd7a598686026918b596b092df4ac5ae46f52c9b4fe4bcf157aa96f50d
```

In PowerShell, inside the folder with the file:

```
Get-FileHash Backrooms_Beta_0.5.zip
```

</details>

| Key | Action | Key | Action |
|:-:|---|:-:|---|
| `W A S D` | Walk | `F` | Flashlight |
| `Shift` | Run (makes noise) | `C` | Video camera |
| `Ctrl` | Walk slowly · dive | `N` | Night vision |
| `Space` | Swim up · skip the scene | `G` | Hit the camera when it fails |
| `Q` / `E` | Lean around corners | `TAB` | Show the objective |
| `Click` | Use · pick up | `R` | Rewind the camera |
| `1` to `5` | Use the inventory | `Right click` | Throw a light stick |
| `F2` | Change quality | `F11` | Full screen |
| `Esc` | Pause | | |

Estimated minimum (not measured on every machine): Windows 10 64-bit, 4-core CPU, 8 GB RAM, Vulkan GPU with 2 GB (GTX 1050 or similar), 1.6 GB free (zip plus extracted game).
Estimated recommended: Windows 11, 6-8 cores, 16 GB RAM, GTX 1660 / RTX 3050 or better, headphones.

---

## The website

A static page: plain HTML, CSS and JavaScript (ES modules). No framework, no build step, no cookies, no tracking. It is published with GitHub Pages straight from the repository.

### Features

- **The fall:** scrolling plays the opening scene of the game frame by frame on a canvas (110 pictures, about 2 MB, loaded only when you get close).
- **Four levels, one per screen.** Each one stays for a moment and the next one covers it, like falling a floor. Every level has its own light, looping footage of the game and several places to visit.
- **Level 3 is playable:** the pointer, the finger or the arrow keys move a camera with night vision. The Imitator freezes while you look at it and gets closer when you do not. The rules are plain functions in `lib/night.js`, with tests.
- Ambient music of each level, composed for the game. Off by default and not downloaded until the visitor turns it on.
- The four creatures with how they hunt and how to survive them.
- Trailer in a dialog: nothing downloads or sounds before pressing play.
- A keyboard that lights up with the real keys and explains each one.
- Image viewer on the native `<dialog>`: Escape key, focus trap, swipe on phones, arrow keys.
- "Reduce animations" switch in the footer. It also follows `prefers-reduced-motion`: the fall becomes three pictures, the videos stop and Level 3 shows the lit room.
- Everything can be read without JavaScript.
- Unknown addresses go to a friendly `404.html`; unknown or old `#hashes` are cleaned or mapped to the new ones.

### Folder structure

```
index.html            the page (Spanish text, English code)
404.html              page for unknown addresses
fonts/                Special Elite, Barlow and Barlow Condensed, self-hosted (no Google Fonts)
img/                  screenshots, portraits and posters (WebP)
img/fall/             the 110 frames of the opening scene
media/                trailer and silent loops (H.264), ambient music (MP3)
app/0.5.1/            CSS and JavaScript of this version (see "Changing CSS or JavaScript")
  css/                one file per topic (tokens, base, hero, fall, levels, night, creatures...)
  js/
    config.js         release data (version, date, size, link, SHA-256), site url, timings
    app.js            starts everything
    data/             screenshots and keyboard layout
    lib/              pure functions (routes, fall, night, gallery, date format)
    services/         preferences saved in the browser
    ui/               one module per behavior
tests/                node:test checks
```

### Publishing a new version

1. Create the GitHub release and upload the `.zip`.
2. Edit **`app/<version>/js/config.js`**: `version`, `date`, `sizeMb`, `fileName`, `url`, `sha256`.
3. Update the same values in `index.html` (cover note, download section, history) and in this README.
4. Add the new screenshots to `data/screenshots.js` and `img/`, and the videos to `media/`.
5. Run `npm test`. It fails if the page, the README and `config.js` disagree, or if a link or image is broken.

### Changing CSS or JavaScript

Browsers keep these files in their cache. To make sure nobody gets the new page with old styles, copy the folder with a new name (`app/0.5.1` to `app/0.5.2`), update `ASSETS_VERSION` in `config.js` and replace the paths in `index.html`, `404.html` and `tests/`. `npm test` fails if any of them disagree.

GitHub Pages lets browsers keep each page for about 10 minutes, so for a while some visitors still have the previous `index.html`. Leave the previous folder in `app/` when you publish a change, and delete the one before it.

### Security

- `Content-Security-Policy` in a `<meta>` tag: `default-src 'none'`, scripts, styles, fonts, images, videos and music only from the same origin, and no network requests from the code (`connect-src 'none'`). No inline scripts or styles, no `eval`.
- Trusted Types are required and no policy is allowed, so the browser itself refuses any attempt to write HTML from JavaScript.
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

---

<div align="center">

A game by **Bigotes Group** · More projects in **[Joel Serrano's portfolio](https://fusionxp.github.io)**

<sub>Inspired by the Backrooms concept.</sub>

</div>

import { initMotion } from "./ui/motion.js";
import { initRouter } from "./ui/router.js";
import { initMenu } from "./ui/menu.js";
import { initScroll } from "./ui/scroll.js";
import { initLoops } from "./ui/loops.js";
import { initFlashlight } from "./ui/flashlight.js";
import { initFall } from "./ui/fall.js";
import { initLevels } from "./ui/levels.js";
import { initNight } from "./ui/night.js";
import { initCreatures } from "./ui/creatures.js";
import { initSound } from "./ui/sound.js";
import { initTheater } from "./ui/theater.js";
import { initViewer } from "./ui/viewer.js";
import { initControls } from "./ui/controls.js";
import { initDownload } from "./ui/download.js";

function getStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

// Styles that need JavaScript wait for this class,
// so the page is complete if the script never runs.
document.body.classList.add("is-ready");

const sound = initSound();
const loops = initLoops();
const night = initNight(sound);
const viewer = initViewer();
const levels = initLevels(viewer, sound);
const fall = initFall();

initMotion(getStorage(), (reduced) => {
  loops.setAllowed(!reduced);
  night.setAllowed(!reduced);
  fall.setAllowed(!reduced);
});

initRouter();
initMenu();
initFlashlight();
initCreatures();
initTheater(sound);
initControls(() => viewer.isOpen());
initDownload();
initScroll([levels.update, fall.update]);

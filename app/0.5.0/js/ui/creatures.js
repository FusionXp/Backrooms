// On wide screens the four doors share the row and the one you point at opens.

import { byId } from "./dom.js";

export function initCreatures() {
  const doors = [...byId("creature-row").querySelectorAll(".creature")];

  function open(door) {
    doors.forEach((other) => other.classList.toggle("is-open", other === door));
  }

  doors.forEach((door) => {
    door.tabIndex = 0;
    door.addEventListener("pointerenter", () => open(door));
    door.addEventListener("focus", () => open(door));
    door.addEventListener("click", () => open(door));
  });
  open(doors[1]);
}

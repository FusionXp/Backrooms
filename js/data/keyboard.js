// Left half of a keyboard plus the mouse. Each key is [id, label, width class].
// The meaning of every key is written once, in the #key-list of index.html.

export const ROWS = Object.freeze([
  [["escape", "Esc"], [null, "F1"], ["f2", "F2"], [null, "F3"], [null, "F4"], ["f11", "F11"], [null, "", "key-w6 key-gap"]],
  [[null, "|", "key-w3"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], [null, "6"], [null, "7", "key-w3"]],
  [["tab", "TAB", "key-w5"], ["q", "Q"], ["w", "W"], ["e", "E"], ["r", "R"], [null, "T"], [null, "Y", "key-w5"]],
  [[null, "Mayús", "key-w6"], ["a", "A"], ["s", "S"], ["d", "D"], ["f", "F"], ["g", "G"], [null, "H"]],
  [["shift", "Shift", "key-w6"], [null, "Z"], [null, "X"], ["c", "C"], [null, "V"], [null, "B"], ["n", "N"]],
  [["control", "Ctrl", "key-w6"], [null, "Alt"], ["space", "Espacio", "key-w8"], ["mouse-left", "Clic izq.", "key-w6"], ["mouse-right", "Clic der.", "key-w6"]],
]);

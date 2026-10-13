export interface KeyItem {
  code: string
  label: string
  subLabel?: string
  widthClass?: string
  extraClass?: string
  rowSpan?: number
  colSpan?: number
}

// Function Key Row (Row 0 of Main Section)
export const fRowGroups: KeyItem[][] = [
  [
    { code: 'Escape', label: 'Esc', extraClass: 'k-esc' }
  ],
  [
    { code: 'F1', label: 'F1', extraClass: 'k-fkey' },
    { code: 'F2', label: 'F2', extraClass: 'k-fkey' },
    { code: 'F3', label: 'F3', extraClass: 'k-fkey' },
    { code: 'F4', label: 'F4', extraClass: 'k-fkey' }
  ],
  [
    { code: 'F5', label: 'F5', extraClass: 'k-fkey' },
    { code: 'F6', label: 'F6', extraClass: 'k-fkey' },
    { code: 'F7', label: 'F7', extraClass: 'k-fkey' },
    { code: 'F8', label: 'F8', extraClass: 'k-fkey' }
  ],
  [
    { code: 'F9', label: 'F9', extraClass: 'k-fkey' },
    { code: 'F10', label: 'F10', extraClass: 'k-fkey' },
    { code: 'F11', label: 'F11', extraClass: 'k-fkey' },
    { code: 'F12', label: 'F12', extraClass: 'k-fkey' }
  ]
]

// Main Alphanumeric Rows
export const mainRow1: KeyItem[] = [
  { code: 'Backquote', label: '`', subLabel: '~' },
  { code: 'Digit1', label: '1', subLabel: '!' },
  { code: 'Digit2', label: '2', subLabel: '@' },
  { code: 'Digit3', label: '3', subLabel: '#' },
  { code: 'Digit4', label: '4', subLabel: '$' },
  { code: 'Digit5', label: '5', subLabel: '%' },
  { code: 'Digit6', label: '6', subLabel: '^' },
  { code: 'Digit7', label: '7', subLabel: '&' },
  { code: 'Digit8', label: '8', subLabel: '*' },
  { code: 'Digit9', label: '9', subLabel: '(' },
  { code: 'Digit0', label: '0', subLabel: ')' },
  { code: 'Minus', label: '-', subLabel: '_' },
  { code: 'Equal', label: '=', subLabel: '+' },
  { code: 'Backspace', label: 'Backspace', subLabel: '⌫', widthClass: 'k-backspace', extraClass: 'k-mod' }
]

export const mainRow2: KeyItem[] = [
  { code: 'Tab', label: 'Tab', subLabel: '⇥', widthClass: 'k-tab', extraClass: 'k-mod' },
  { code: 'KeyQ', label: 'Q' },
  { code: 'KeyW', label: 'W' },
  { code: 'KeyE', label: 'E' },
  { code: 'KeyR', label: 'R' },
  { code: 'KeyT', label: 'T' },
  { code: 'KeyY', label: 'Y' },
  { code: 'KeyU', label: 'U' },
  { code: 'KeyI', label: 'I' },
  { code: 'KeyO', label: 'O' },
  { code: 'KeyP', label: 'P' },
  { code: 'BracketLeft', label: '[', subLabel: '{' },
  { code: 'BracketRight', label: ']', subLabel: '}' },
  { code: 'Backslash', label: '\\', subLabel: '|', widthClass: 'k-backslash', extraClass: 'k-mod' }
]

export const mainRow3: KeyItem[] = [
  { code: 'CapsLock', label: 'Caps Lock', subLabel: '⇪', widthClass: 'k-caps', extraClass: 'k-mod' },
  { code: 'KeyA', label: 'A' },
  { code: 'KeyS', label: 'S' },
  { code: 'KeyD', label: 'D' },
  { code: 'KeyF', label: 'F' },
  { code: 'KeyG', label: 'G' },
  { code: 'KeyH', label: 'H' },
  { code: 'KeyJ', label: 'J' },
  { code: 'KeyK', label: 'K' },
  { code: 'KeyL', label: 'L' },
  { code: 'Semicolon', label: ';', subLabel: ':' },
  { code: 'Quote', label: "'", subLabel: '"' },
  { code: 'Enter', label: 'Enter', subLabel: '↵', widthClass: 'k-enter', extraClass: 'k-enter-key' }
]

export const mainRow4: KeyItem[] = [
  { code: 'ShiftLeft', label: 'Shift', subLabel: '⇧', widthClass: 'k-shift-l', extraClass: 'k-mod' },
  { code: 'KeyZ', label: 'Z' },
  { code: 'KeyX', label: 'X' },
  { code: 'KeyC', label: 'C' },
  { code: 'KeyV', label: 'V' },
  { code: 'KeyB', label: 'B' },
  { code: 'KeyN', label: 'N' },
  { code: 'KeyM', label: 'M' },
  { code: 'Comma', label: ',', subLabel: '<' },
  { code: 'Period', label: '.', subLabel: '>' },
  { code: 'Slash', label: '/', subLabel: '?' },
  { code: 'ShiftRight', label: 'Shift', subLabel: '⇧', widthClass: 'k-shift-r', extraClass: 'k-mod' }
]

export const mainRow5: KeyItem[] = [
  { code: 'ControlLeft', label: 'Ctrl', widthClass: 'k-ctrl', extraClass: 'k-mod' },
  { code: 'MetaLeft', label: 'Win', subLabel: '⊞', widthClass: 'k-win', extraClass: 'k-mod' },
  { code: 'AltLeft', label: 'Alt', widthClass: 'k-alt', extraClass: 'k-mod' },
  { code: 'Space', label: '', widthClass: 'k-space', extraClass: 'k-space-key' },
  { code: 'AltRight', label: 'Alt', widthClass: 'k-alt', extraClass: 'k-mod' },
  { code: 'MetaRight', label: 'Win', subLabel: '⊞', widthClass: 'k-win', extraClass: 'k-mod' },
  { code: 'ContextMenu', label: 'Menu', subLabel: '☰', widthClass: 'k-menu', extraClass: 'k-mod' },
  { code: 'ControlRight', label: 'Ctrl', widthClass: 'k-ctrl', extraClass: 'k-mod' }
]

// Navigation / Editing Cluster
export const navRow0: KeyItem[] = [
  { code: 'PrintScreen', label: 'PrtScn', subLabel: 'SysRq', extraClass: 'k-nav' },
  { code: 'ScrollLock', label: 'ScrLk', extraClass: 'k-nav' },
  { code: 'Pause', label: 'Pause', subLabel: 'Break', extraClass: 'k-nav' }
]

export const navRow1: KeyItem[] = [
  { code: 'Insert', label: 'Insert', extraClass: 'k-nav' },
  { code: 'Home', label: 'Home', extraClass: 'k-nav' },
  { code: 'PageUp', label: 'PgUp', extraClass: 'k-nav' }
]

export const navRow2: KeyItem[] = [
  { code: 'Delete', label: 'Delete', extraClass: 'k-nav' },
  { code: 'End', label: 'End', extraClass: 'k-nav' },
  { code: 'PageDown', label: 'PgDn', extraClass: 'k-nav' }
]

export const navArrowUpRow: KeyItem[] = [
  { code: 'ArrowUp', label: '▲', extraClass: 'k-arrow' }
]

export const navArrowDownRow: KeyItem[] = [
  { code: 'ArrowLeft', label: '◀', extraClass: 'k-arrow' },
  { code: 'ArrowDown', label: '▼', extraClass: 'k-arrow' },
  { code: 'ArrowRight', label: '▶', extraClass: 'k-arrow' }
]

// Numeric Keypad (Numpad)
export const numpadRow1: KeyItem[] = [
  { code: 'NumLock', label: 'Num', subLabel: 'Lock', extraClass: 'k-numlock' },
  { code: 'NumpadDivide', label: '/', extraClass: 'k-numpad-op' },
  { code: 'NumpadMultiply', label: '*', extraClass: 'k-numpad-op' },
  { code: 'NumpadSubtract', label: '-', extraClass: 'k-numpad-op' }
]

// Numpad Grid Keys (4 columns)
export const numpadGridKeys: KeyItem[] = [
  // Row 1 of Grid
  { code: 'Numpad7', label: '7', subLabel: 'Home' },
  { code: 'Numpad8', label: '8', subLabel: '▲' },
  { code: 'Numpad9', label: '9', subLabel: 'PgUp' },
  { code: 'NumpadAdd', label: '+', rowSpan: 2, extraClass: 'k-tall-add' },

  // Row 2 of Grid
  { code: 'Numpad4', label: '4', subLabel: '◀' },
  { code: 'Numpad5', label: '5' },
  { code: 'Numpad6', label: '6', subLabel: '▶' },

  // Row 3 of Grid
  { code: 'Numpad1', label: '1', subLabel: 'End' },
  { code: 'Numpad2', label: '2', subLabel: '▼' },
  { code: 'Numpad3', label: '3', subLabel: 'PgDn' },
  { code: 'NumpadEnter', label: 'Enter', subLabel: '↵', rowSpan: 2, extraClass: 'k-tall-enter' },

  // Row 4 of Grid
  { code: 'Numpad0', label: '0', subLabel: 'Ins', colSpan: 2, extraClass: 'k-wide-zero' },
  { code: 'NumpadDecimal', label: '.', subLabel: 'Del' }
]

// Legacy row exports for backward compatibility
export const row1 = mainRow1.map(k => [k.code, k.label, k.subLabel || '', k.widthClass || ''])
export const row2 = mainRow2.map(k => [k.code, k.label, k.subLabel || '', k.widthClass || ''])
export const row3 = mainRow3.map(k => [k.code, k.label, k.subLabel || '', k.widthClass || ''])
export const row4 = mainRow4.map(k => [k.code, k.label, k.subLabel || '', k.widthClass || ''])
export const row5 = mainRow5.map(k => [k.code, k.label, k.subLabel || '', k.widthClass || ''])
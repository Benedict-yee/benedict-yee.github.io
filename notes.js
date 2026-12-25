// Puts each note beside the phrase it belongs to and draws the line between them.
const desk = document.querySelector('.desk .wrap')
const page = desk.querySelector('.page')
const notes = desk.querySelector('.notes')
const lines = desk.querySelector('svg')

function place() {
  lines.replaceChildren()
  for (const note of notes.children) note.removeAttribute('style')
  if (getComputedStyle(lines).display === 'none') return

  const box = desk.getBoundingClientRect()
  const edge = page.getBoundingClientRect().right - box.left
  const column = notes.getBoundingClientRect()
  let free = 0

  for (const note of notes.children) {
    const phrase = page.querySelector(`[data-n="${note.dataset.n}"]`).getClientRects()[0]
    const top = Math.max(free, phrase.top - column.top - 2)
    free = top + note.offsetHeight
    note.style.cssText = `position: absolute; top: ${top}px`

    const from = phrase.bottom - box.top + 1
    const to = column.top - box.top + top + 11
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    line.setAttribute('d', `M${edge - 46} ${from}H${edge}L${column.left - box.left - 8} ${to}`)
    lines.append(line)
  }
}

document.fonts.ready.then(place)
addEventListener('resize', place)

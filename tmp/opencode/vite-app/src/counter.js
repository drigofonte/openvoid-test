export function setupCounter(element) {
  let counter = 0

  const colors = [
    '#ff6b6b', '#ff9f43', '#ffd32a', '#54a0ff', '#5f27cd',
    '#00d2d3', '#ff9ff3', '#1dd1a1',
  ]

  const setCounter = (count) => {
    counter = count
    const color = colors[counter % colors.length]
    element.innerHTML = `Count is <strong>${counter}</strong>`
    element.style.setProperty('--accent', color)
    element.style.color = color
    element.style.borderColor = color
    element.style.boxShadow = `0 0 12px ${color}55`

    // pop animation
    element.classList.remove('pop')
    void element.offsetWidth // reflow
    element.classList.add('pop')
  }

  element.addEventListener('click', () => setCounter(counter + 1))
  setCounter(0)
}

// Particle background
export function setupParticles() {
  const canvas = document.createElement('canvas')
  canvas.id = 'particles'
  document.body.prepend(canvas)

  const ctx = canvas.getContext('2d')
  let W, H, particles

  function resize() {
    W = canvas.width = window.innerWidth
    H = canvas.height = window.innerHeight
  }

  function createParticles() {
    particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.2,
    }))
  }

  function draw() {
    ctx.clearRect(0, 0, W, H)
    for (const p of particles) {
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(180, 130, 255, ${p.alpha})`
      ctx.fill()

      p.x += p.dx
      p.y += p.dy
      if (p.x < 0 || p.x > W) p.dx *= -1
      if (p.y < 0 || p.y > H) p.dy *= -1
    }

    // draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j]
        const dist = Math.hypot(a.x - b.x, a.y - b.y)
        if (dist < 120) {
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(180, 130, 255, ${0.15 * (1 - dist / 120)})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }
    }

    requestAnimationFrame(draw)
  }

  resize()
  createParticles()
  draw()
  window.addEventListener('resize', () => { resize(); createParticles() })
}

// Typewriter effect
export function setupTypewriter(element, text, speed = 60) {
  element.textContent = ''
  element.style.borderRight = '2px solid #ff6b6b'
  let i = 0
  const interval = setInterval(() => {
    element.textContent += text[i++]
    if (i >= text.length) {
      clearInterval(interval)
      // blink cursor then remove
      setTimeout(() => { element.style.borderRight = 'none' }, 1200)
    }
  }, speed)
}

// Ripple on button click
export function addRipple(button) {
  button.style.position = 'relative'
  button.style.overflow = 'hidden'
  button.addEventListener('click', (e) => {
    const rect = button.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const ripple = document.createElement('span')
    ripple.className = 'ripple'
    ripple.style.cssText = `left:${x}px;top:${y}px`
    button.appendChild(ripple)
    ripple.addEventListener('animationend', () => ripple.remove())
  })
}

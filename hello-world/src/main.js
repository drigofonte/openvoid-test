import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="container">
    <div class="card">
      <div class="pulse-ring"></div>
      <h1 class="title">Hello, <span class="gradient">World!</span></h1>
      <p class="subtitle">Vite + Vanilla JS</p>
      <div class="badges">
        <span class="badge">HMR</span>
        <span class="badge">Fast</span>
        <span class="badge">Simple</span>
      </div>
    </div>
  </div>
`

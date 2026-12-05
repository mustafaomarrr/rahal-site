// Direction A boards: real-photo slots and a clickable planner (board demo only, not site code).

// Photo slots: <figure data-slot="hero" data-need="…"> loads assets/brand/<slot>.(webp|jpg|jpeg|png).
// Until Mustafa's photos are there, the slot shows a labelled placeholder naming the file it expects.
for (const fig of document.querySelectorAll('[data-slot]')) {
  const { slot, need = '', alt = '' } = fig.dataset
  const exts = ['webp', 'jpg', 'jpeg', 'png']
  let i = 0
  const img = new Image()
  img.alt = alt
  img.decoding = 'async'
  const next = () => {
    if (i >= exts.length) {
      fig.classList.add('is-empty')
      fig.innerHTML = `<span class="ph-photo"><b>صورة حقيقية من رحّال</b><span>${need}</span><code dir="ltr">assets/brand/${slot}.jpg</code></span>`
      return
    }
    img.src = `../../../assets/brand/${slot}.${exts[i++]}`
  }
  img.onload = () => { fig.classList.remove('is-empty'); fig.replaceChildren(img) }
  img.onerror = next
  next()
}

// Planner: service tabs (the service chips), trip type, origin chips.
for (const planner of document.querySelectorAll('[data-planner]')) {
  const tabs = planner.querySelectorAll('[data-tab]')
  const panels = planner.querySelectorAll('[data-panel]')
  const link = planner.querySelector('[data-svc-link]')
  const labels = { flights: 'تفاصيل حجز الطيران', hotels: 'تفاصيل حجز الفنادق', esim: 'تفاصيل رحّال eSIM' }
  const pages = { flights: 'a-flights.html', hotels: 'a-hotels.html', esim: 'a-esim.html' }
  // Buying an eSIM is not a booking: on that tab the button uses the approved «افتح رحّال بالتطبيق».
  const cta = planner.querySelector('[data-cta]')
  const ctaLabels = { flights: 'كمّل حجزك بالتطبيق', hotels: 'كمّل حجزك بالتطبيق', esim: 'افتح رحّال بالتطبيق' }
  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      for (const t of tabs) t.setAttribute('aria-selected', String(t === tab))
      for (const p of panels) p.hidden = p.dataset.panel !== tab.dataset.tab
      if (link) { link.firstChild.textContent = labels[tab.dataset.tab]; link.href = pages[tab.dataset.tab] }
      if (cta && ctaLabels[tab.dataset.tab]) cta.firstChild.textContent = ctaLabels[tab.dataset.tab]
    })
  }
  for (const group of planner.querySelectorAll('[data-pick]')) {
    const items = group.querySelectorAll('button')
    for (const b of items) b.addEventListener('click', () => { for (const x of items) x.setAttribute('aria-pressed', String(x === b)) })
  }
}

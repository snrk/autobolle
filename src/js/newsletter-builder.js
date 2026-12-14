import { renderEmailBlock, carTitle } from '/js/email-car-card.js'

const $ = (id) => document.getElementById(id)
const list = $('nl-list')
const selected = [] // ids, dans l'ordre de clic
let cars = []

// Fetch direct (sans le cache localStorage de cars.js) pour l'état réel des annonces
async function load() {
  try {
    const res = await fetch(window.API_URL, { cache: 'no-store' })
    const json = await res.json()
    cars = (json.content || json).sort((a, b) => b.id - a.id)
    $('nl-status').textContent =
      `${cars.length} véhicules · cliquer pour sélectionner (ordre = ordre de clic)`
    renderList()
    update()
  } catch (err) {
    $('nl-status').textContent = 'Erreur de chargement des voitures'
    console.error(err)
  }
}

function renderList() {
  list.innerHTML = cars
    .map((car) => {
      const n = selected.indexOf(car.id) + 1
      const img = car.images?.[0]?.url
      return `<li data-id="${car.id}" class="${n ? 'is-on' : ''}">
        ${img ? `<img src="${img}" alt="">` : ''}
        <span>${carTitle(car)}<br><small>CHF ${car.price}</small></span>
        <span class="nl-n">${n || ''}</span>
      </li>`
    })
    .join('')
}

function update() {
  const picked = selected
    .map((id) => cars.find((c) => c.id === id))
    .filter(Boolean)
  const html = picked.length
    ? renderEmailBlock(picked, {
        title: $('nl-title').value.trim(),
        utm: $('nl-utm').value.trim(),
        showAll: $('nl-all').checked,
      })
    : ''
  $('nl-code').value = html
  // Aperçu dans une largeur d'e-mail (600 px)
  $('nl-preview').srcdoc =
    `<body style="margin:0;padding:20px 0;background:#f3f3f3;">
    <div style="max-width:600px;margin:0 auto;background:#fff;padding:20px 0;">${html || '<p style="font-family:sans-serif;text-align:center;color:#999;">Aucune voiture sélectionnée</p>'}</div>
  </body>`
}

list.addEventListener('click', (e) => {
  const li = e.target.closest('li')
  if (!li) return
  const id = Number(li.dataset.id)
  const i = selected.indexOf(id)
  i === -1 ? selected.push(id) : selected.splice(i, 1)
  renderList()
  update()
})
;['nl-title', 'nl-utm', 'nl-all'].forEach((id) =>
  $(id).addEventListener('input', update),
)

$('nl-reset').addEventListener('click', () => {
  selected.length = 0
  renderList()
  update()
})

$('nl-copy').addEventListener('click', async () => {
  const btn = $('nl-copy')
  try {
    await navigator.clipboard.writeText($('nl-code').value)
    btn.textContent = 'Copié ✓'
  } catch {
    $('nl-code').select() // fallback : sélection manuelle
    btn.textContent = 'Cmd+C pour copier'
  }
  setTimeout(() => (btn.textContent = 'Copier le HTML'), 2000)
})

load()

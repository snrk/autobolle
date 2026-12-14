// Génère le bloc HTML « voitures » pour la newsletter Infomaniak.
// Compatible e-mail : tables, styles inline, pas de SVG ni de CSS externe.
// Colonnes « hybrides » (inline-block) : 2 par ligne, 1 sur mobile ;
// les commentaires [if mso] forcent les 2 colonnes dans Outlook desktop.

const SITE_URL = 'https://autobolle.ch'
const FONT = 'Helvetica, Arial, sans-serif'
const C = {
  brand: '#0db7a8',
  text: '#151515',
  shade: '#7f7f7f',
  card: '#ffffff',
  border: '#e2e2e2',
}

const FUELS = {
  'petrol': 'Essence',
  'diesel': 'Diesel',
  'electric': 'Électrique',
  'phev-petrol': 'Hybride rechargeable',
  'mhev-petrol': 'Micro-hybride essence',
  'hev-petrol': 'Hybride essence',
  'plug-in-hybrid': 'Hybride rechargeable',
  'hybrid': 'Hybride',
}

const sep = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "'")
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : '')
const UPPER = ['bmw', 'mg', 'ds', 'byd', 'gmc']
const makeName = (s) =>
  UPPER.includes(s)
    ? s.toUpperCase()
    : (s ?? '').split('-').map(cap).join('-')
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[c],
  )

export const carTitle = (car) =>
  `${makeName(car.makeKey)} ${car.versionFullName ?? cap(car.modelKey)}`

function carUrl(car, utm) {
  const p = new URLSearchParams({ id: car.id })
  if (utm) {
    p.set('utm_source', 'newsletter')
    p.set('utm_medium', 'email')
    p.set('utm_campaign', utm)
  }
  return `${SITE_URL}/vehicules-occasion/?${p}`
}

function specs(car) {
  const ch = Math.round(car.kiloWatts * 1.35962)
  return [
    car.firstRegistrationYear,
    car.mileage != null && `${sep(car.mileage)} km`,
    FUELS[car.fuelType] ?? cap(car.fuelType),
    car.kiloWatts && `${car.kiloWatts} kW (${ch} ch)`,
  ]
    .filter(Boolean)
    .map(esc)
    .join(' &middot; ')
}

function card(car, utm) {
  const url = esc(carUrl(car, utm))
  const title = esc(carTitle(car))
  const img = car.images?.[0]?.url
  return `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.card}" style="background:${C.card};border:1px solid ${C.border};border-top:3px solid ${C.brand};border-radius:12px;border-collapse:separate;overflow:hidden;">
  ${
    img
      ? `<tr><td style="padding:0;line-height:0;font-size:0;">
    <a href="${url}" target="_blank" style="text-decoration:none;"><img src="${esc(img)}" width="278" alt="${title}" style="display:block;width:100%;max-width:278px;height:auto;border:0;"></a>
  </td></tr>`
      : ''
  }
  <tr><td style="padding:16px 16px 20px;font-family:${FONT};text-align:left;">
    <a href="${url}" target="_blank" style="font-family:${FONT};font-size:16px;line-height:21px;font-weight:bold;color:${C.text};text-decoration:none;">${title}</a>
    <p style="margin:8px 0 0;font-family:${FONT};font-size:15px;line-height:20px;font-weight:bold;color:${C.text};">CHF ${sep(car.price)}.&ndash;</p>
    <p style="margin:10px 0 16px;font-family:${FONT};font-size:13px;line-height:19px;color:${C.shade};">${specs(car)}</p>
    <a href="${url}" target="_blank" style="display:inline-block;padding:9px 18px;background:${C.text};border-radius:8px;font-family:${FONT};font-size:13px;line-height:16px;font-weight:bold;color:#ffffff;text-decoration:none;">Voir le véhicule</a>
  </td></tr>
</table>`
}

// cars : voitures sélectionnées, dans l'ordre d'affichage
// opts : { title, utm, showAll }
export function renderEmailBlock(
  cars,
  { title = '', utm = '', showAll = true } = {},
) {
  const rows = []
  for (let i = 0; i < cars.length; i += 2) {
    const pair = cars.slice(i, i + 2)
    const cols = pair
      .map(
        (car) => `
<!--[if mso]><td width="290" valign="top"><![endif]-->
<div style="display:inline-block;width:100%;max-width:290px;vertical-align:top;font-size:14px;">
  <div style="padding:0 5px 20px;">${card(car, utm)}</div>
</div>
<!--[if mso]></td><![endif]-->`,
      )
      .join('')
    rows.push(`
<tr><td align="center" style="font-size:0;text-align:center;">
  <!--[if mso]><table role="presentation" width="580" cellpadding="0" cellspacing="0" border="0"><tr><![endif]-->
  ${cols}
  <!--[if mso]></tr></table><![endif]-->
</td></tr>`)
  }

  const allParams = utm
    ? `?utm_source=newsletter&amp;utm_medium=email&amp;utm_campaign=${encodeURIComponent(utm)}`
    : ''

  return `<!-- Autobolle · bloc voitures · début -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;margin:0 auto;">
  ${title ? `<tr><td style="padding:0 15px 16px;font-family:${FONT};font-size:22px;line-height:28px;font-weight:bold;color:${C.text};text-align:left;">${esc(title)}</td></tr>` : ''}
  ${rows.join('')}
  ${
    showAll
      ? `<tr><td align="left" style="padding:0 15px;">
    <a href="${SITE_URL}/vehicules-occasion/${allParams}" target="_blank" style="display:inline-block;padding:10px 20px;border:1px solid ${C.text};border-radius:8px;font-family:${FONT};font-size:13px;line-height:16px;font-weight:bold;color:${C.text};text-decoration:none;">Voir tous nos véhicules</a>
  </td></tr>`
      : ''
  }
</table>
<!-- Autobolle · bloc voitures · fin -->`
}

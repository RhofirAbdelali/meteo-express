import test from 'node:test'
import assert from 'node:assert/strict'
import { creerApp } from '../src/app.js'

function fauxFetch(url) {
  if (url.includes('geocoding')) {
    const vide = url.includes('Inconnue')
    return Promise.resolve({
      ok: true,
      json: async () =>
        vide ? {} : { results: [{ name: 'Paris', country: 'France', latitude: 48.85, longitude: 2.35 }] },
    })
  }
  return Promise.resolve({
    ok: true,
    json: async () => ({ current: { temperature_2m: 7.5, wind_speed_10m: 12, time: '2026-12-09T16:00' } }),
  })
}

async function appel(chemin) {
  const app = creerApp(fauxFetch)
  const serveur = app.listen(0)
  const { port } = serveur.address()
  const reponse = await fetch(`http://localhost:${port}${chemin}`)
  const corps = await reponse.json()
  serveur.close()
  return { statut: reponse.status, corps }
}

test('renvoie la météo d\'une ville', async () => {
  const { statut, corps } = await appel('/api/meteo?ville=Paris')
  assert.equal(statut, 200)
  assert.equal(corps.ville, 'Paris')
  assert.equal(corps.temperature, 7.5)
})

test('refuse une requête sans ville', async () => {
  const { statut } = await appel('/api/meteo')
  assert.equal(statut, 400)
})

test('renvoie 404 pour une ville inconnue', async () => {
  const { statut } = await appel('/api/meteo?ville=Inconnue')
  assert.equal(statut, 404)
})

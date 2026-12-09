const GEO = 'https://geocoding-api.open-meteo.com/v1/search'
const PREVISIONS = 'https://api.open-meteo.com/v1/forecast'

export async function chercherVille(nom, fetchFn = fetch) {
  const url = `${GEO}?name=${encodeURIComponent(nom)}&count=1&language=fr`
  const reponse = await fetchFn(url)
  if (!reponse.ok) throw new Error('Service de géocodage indisponible')
  const donnees = await reponse.json()
  const ville = donnees.results && donnees.results[0]
  if (!ville) return null
  return { nom: ville.name, pays: ville.country, latitude: ville.latitude, longitude: ville.longitude }
}

export async function meteoPour(nom, fetchFn = fetch) {
  const ville = await chercherVille(nom, fetchFn)
  if (!ville) return null
  const url = `${PREVISIONS}?latitude=${ville.latitude}&longitude=${ville.longitude}&current=temperature_2m,wind_speed_10m`
  const reponse = await fetchFn(url)
  if (!reponse.ok) throw new Error('Service météo indisponible')
  const donnees = await reponse.json()
  return {
    ville: ville.nom,
    pays: ville.pays,
    temperature: donnees.current.temperature_2m,
    vent: donnees.current.wind_speed_10m,
    heure: donnees.current.time,
  }
}

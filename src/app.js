import express from 'express'
import { meteoPour } from './meteo.js'

export function creerApp(fetchFn = fetch) {
  const app = express()
  app.use(express.static(new URL('../public', import.meta.url).pathname))

  app.get('/api/meteo', async (req, res) => {
    const ville = (req.query.ville || '').toString().trim()
    if (!ville) {
      return res.status(400).json({ erreur: 'Le paramètre "ville" est obligatoire' })
    }
    try {
      const meteo = await meteoPour(ville, fetchFn)
      if (!meteo) return res.status(404).json({ erreur: 'Ville introuvable' })
      res.json(meteo)
    } catch (e) {
      res.status(502).json({ erreur: e.message })
    }
  })

  return app
}

import { creerApp } from './app.js'

const port = process.env.PORT || 3000
creerApp().listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`)
})

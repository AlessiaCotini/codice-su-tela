import { useEffect, useState } from 'react'
import { projectsFallback } from '../data/projectsFallback'

export function useProjects(lang) {
  const [loaded, setLoaded] = useState({})   // le risposte dell'API, una per lingua

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/projects?lang=${lang}`)
      .then((res) => {
        if (!res.ok) throw new Error(`l'API ha risposto ${res.status}`)
        return res.json()
      })
      .then((data) => setLoaded((prev) => ({ ...prev, [lang]: data })))
      .catch((err) => console.warn('Uso la copia locale dei progetti:', err.message))
  }, [lang])

  return loaded[lang] ?? projectsFallback[lang]
}
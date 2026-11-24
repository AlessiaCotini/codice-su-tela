import { useEffect, useState } from 'react'

export function useProjects(lang) {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/projects?lang=${lang}`)
      .then((res) => res.json())
      .then((data) => setProjects(data))
  }, [lang])

  return projects
}
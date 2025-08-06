import React, { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    axios.get('/api/projects')
      .then(res => setProjects(res.data))
      .catch(err => console.error('خطا:', err))
  }, [])

  return (
    <div style={{ direction: 'rtl', padding: '2rem', fontFamily: 'Tahoma' }}>
      <h1>سیستم کنترل پروژه‌های شرکت طاق گستران غرب</h1>
      <ul>
        {projects.map(p => (
          <li key={p.id}>
            <strong>{p.name}</strong> - {p.client} - پیشرفت: {p.progress}٪
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App

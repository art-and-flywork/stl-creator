import { otherCreatorLink } from '@stl-creator/keycap-kit/share'
import { loadAnalytics } from '@stl-creator/stl-kit/analytics'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@stl-creator/stl-kit/styles/base.css'
import '@stl-creator/stl-kit/styles/app.css'
import App from './App.tsx'

loadAnalytics()

// a shared link for the other keycap creator opens there
const other = otherCreatorLink('set')
if (other) location.replace(other)
else {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

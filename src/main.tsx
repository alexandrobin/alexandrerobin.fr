import { createRoot } from 'react-dom/client'
import SiteRoutes from './SiteRoutes'
import './index.css'

// Handle GitHub Pages 404 redirect
const params = new URLSearchParams(window.location.search);
const redirect = params.get('redirect');
if (redirect) {
  // Remove the redirect parameter and navigate to the actual path
  window.history.replaceState(null, '', redirect);
}

createRoot(document.getElementById('root')!).render(<SiteRoutes />)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {Logeado} from './components/Logeado'


const user = {
  nombre : "Unicornio",
  logeado : false
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Logeado Loging={user} />
  </StrictMode>,
)

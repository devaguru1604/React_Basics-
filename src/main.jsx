import { createRoot } from 'react-dom/client'
import Fruitlist from './car.jsx'

const myelement = (
  <table>
    <tr>
      <th>Firstname</th>
    </tr>
    <tr>
      <th>Lastname</th>
    </tr>
  </table>
)

createRoot(document.getElementById('test')).render(
 Fruitlist()
)  
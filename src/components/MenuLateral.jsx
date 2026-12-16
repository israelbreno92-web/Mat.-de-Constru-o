import { Link } from 'react-router-dom'
import './MenuLateral.css'

function MenuLateral() {
  return (
    <aside className="menu-lateral">
      <h2>Menu</h2>
      <ul>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/clientes">Clientes</Link></li>
        <li><Link to="/produtos">Produtos</Link></li>
        <li><Link to="/">Sair</Link></li>
      </ul>
    </aside>
  )
}

export default MenuLateral
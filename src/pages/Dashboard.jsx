import Cabecalho from '../components/Cabecalho'
import MenuLateral from '../components/MenuLateral'
import CartaoIndicador from '../components/CartaoIndicador'

function Dashboard() {
  return (
    <div>
      <Cabecalho />
      <div className="layout">
        <MenuLateral />
        <main className="conteudo">
          <h2>Dashboard</h2>
          <p>Bem-vindo ao painel administrativo da Construtora & Depósito Agulhas Negras!</p>
          <div className="indicadores">
            <CartaoIndicador titulo="Clientes & Obras Ativas" valor="210" />
            <CartaoIndicador titulo="Itens no Catálogo" valor="640" />
            <CartaoIndicador titulo="Faturamento Mensal" valor="R$ 94.320,00" />
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard
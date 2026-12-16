import Cabecalho from '../components/Cabecalho'
import MenuLateral from '../components/MenuLateral'
import Botao from '../components/Botao'

function Produtos() {
  const produtos = [
    { 
      id: 1, 
      codigo: 'MAT-001', 
      nome: 'Cimento CP II-E-32 50kg (Votoran)', 
      categoria: 'Básicos', 
      estoque: '140 sacos', 
      preco: 'R$ 36,90' 
    },
    { 
      id: 2, 
      codigo: 'MAT-014', 
      nome: 'Tijolo Cerâmico 8 Furos (Milheiro)', 
      categoria: 'Alvenaria', 
      estoque: '12 milheiros', 
      preco: 'R$ 890,00' 
    },
    { 
      id: 3, 
      codigo: 'MAT-032', 
      nome: 'Areia Lavada Média (Metro Cúbico)', 
      categoria: 'Agregados', 
      estoque: '28 m³', 
      preco: 'R$ 135,00' 
    }
  ]

  return (
    <div>
      <Cabecalho />
      <div className="layout">
        <MenuLateral />
        <main className="conteudo">
          <div className="cabecalho-pagina">
            <h2>Catálogo de Materiais</h2>
            <Botao>Novo produto</Botao>
          </div>
          <table className="tabela-dados">
            <thead>
              <tr>
                <th>Código</th>
                <th>Material</th>
                <th>Categoria</th>
                <th>Estoque</th>
                <th>Preço Unitário</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((produto) => (
                <tr key={produto.id}>
                  <td>{produto.codigo}</td>
                  <td>{produto.nome}</td>
                  <td>{produto.categoria}</td>
                  <td>{produto.estoque}</td>
                  <td>{produto.preco}</td>
                  <td>
                    <Botao variante="editar">Editar</Botao>
                    <Botao variante="excluir">Excluir</Botao>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </main>
      </div>
    </div>
  )
}

export default Produtos
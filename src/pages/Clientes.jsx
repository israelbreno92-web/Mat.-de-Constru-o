import Cabecalho from '../components/Cabecalho'
import MenuLateral from '../components/MenuLateral'
import Botao from '../components/Botao'

function Clientes() {
  const clientes = [
    { id: 1, nome: 'Construtora Serra Azul Ltda', documento: '18.452.901/0001-44', telefone: '(24) 3354-8890' },
    { id: 2, nome: 'Carlos Eduardo (Empreiteiro)', documento: '234.567.890-12', telefone: '(24) 99812-3344' },
    { id: 3, nome: 'Mariana Costa', documento: '123.456.789-00', telefone: '(24) 99876-5432' }
  ]

  return (
    <div>
      <Cabecalho />
      <div className="layout">
        <MenuLateral />
        <main className="conteudo">
          <div className="cabecalho-pagina">
            <h2>Clientes e Construtoras</h2>
            <Botao>Novo Cliente</Botao>
          </div>
          <table className="tabela-dados">
            <thead>
              <tr>
                <th>Nome / Razão Social</th>
                <th>CPF / CNPJ</th>
                <th>Telefone / WhatsApp</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.nome}</td>
                  <td>{cliente.documento}</td>
                  <td>{cliente.telefone}</td>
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

export default Clientes
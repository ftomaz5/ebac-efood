import { Prato as PratoType } from '../../data'
import { resumir } from '../../utils'
import { Botao, Card, Descricao, Imagem, Titulo } from './styles'

type Props = {
  prato: PratoType
  aoClicar: () => void
}

const Prato = ({ prato, aoClicar }: Props) => (
  <Card>
    <Imagem src={prato.foto} alt={prato.nome} />
    <Titulo>{prato.nome}</Titulo>
    <Descricao>{resumir(prato.descricao, 160)}</Descricao>
    <Botao type="button" onClick={aoClicar}>
      Adicionar ao carrinho
    </Botao>
  </Card>
)

export default Prato

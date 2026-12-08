import { Prato as PratoType } from '../../data'
import { Botao, Card, Descricao, Imagem, Titulo } from './styles'

type Props = {
  prato: PratoType
}

const Prato = ({ prato }: Props) => (
  <Card>
    <Imagem src={prato.imagem} alt={prato.titulo} />
    <Titulo>{prato.titulo}</Titulo>
    <Descricao>{prato.descricao}</Descricao>
    <Botao type="button">Adicionar ao carrinho</Botao>
  </Card>
)

export default Prato

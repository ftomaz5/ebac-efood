import estrela from '../../assets/estrela.svg'
import { Restaurante as RestauranteType } from '../../data'
import {
  Botao,
  Card,
  Cabecalho,
  Conteudo,
  Descricao,
  Imagem,
  Nota,
  Tag,
  Tags,
  Titulo
} from './styles'

type Props = {
  restaurante: RestauranteType
}

const Restaurante = ({ restaurante }: Props) => (
  <Card>
    <Imagem src={restaurante.imagem} alt={restaurante.titulo} />
    <Tags>
      {restaurante.tags.map((tag) => (
        <Tag key={tag}>{tag}</Tag>
      ))}
    </Tags>
    <Conteudo>
      <Cabecalho>
        <Titulo>{restaurante.titulo}</Titulo>
        <Nota>
          {restaurante.nota}
          <img src={estrela} alt="estrela" />
        </Nota>
      </Cabecalho>
      <Descricao>{restaurante.descricao}</Descricao>
      <Botao to="/perfil">Saiba mais</Botao>
    </Conteudo>
  </Card>
)

export default Restaurante

import estrela from '../../assets/estrela.svg'
import { Restaurante as RestauranteType } from '../../data'
import { capitalizar, resumir } from '../../utils'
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
    <Imagem src={restaurante.capa} alt={restaurante.titulo} />
    <Tags>
      {restaurante.destacado && <Tag>Destaque da semana</Tag>}
      <Tag>{capitalizar(restaurante.tipo)}</Tag>
    </Tags>
    <Conteudo>
      <Cabecalho>
        <Titulo>{restaurante.titulo}</Titulo>
        <Nota>
          {restaurante.avaliacao}
          <img src={estrela} alt="estrela" />
        </Nota>
      </Cabecalho>
      <Descricao>{resumir(restaurante.descricao, 250)}</Descricao>
      <Botao to={`/perfil/${restaurante.id}`}>Saiba mais</Botao>
    </Conteudo>
  </Card>
)

export default Restaurante

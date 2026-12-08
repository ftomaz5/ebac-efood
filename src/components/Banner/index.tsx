import { Container } from '../../styles'
import { Imagem, Tipo, Titulo } from './styles'

type Props = {
  tipo: string
  titulo: string
  imagem: string
}

const Banner = ({ tipo, titulo, imagem }: Props) => (
  <Imagem style={{ backgroundImage: `url("${imagem}")` }}>
    <Container>
      <Tipo>{tipo}</Tipo>
      <Titulo>{titulo}</Titulo>
    </Container>
  </Imagem>
)

export default Banner

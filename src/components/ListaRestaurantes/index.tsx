import { Restaurante as RestauranteType } from '../../data'
import { Container } from '../../styles'
import Restaurante from '../Restaurante'
import { Grid } from './styles'

type Props = {
  restaurantes: RestauranteType[]
}

const ListaRestaurantes = ({ restaurantes }: Props) => (
  <Container>
    <Grid>
      {restaurantes.map((restaurante) => (
        <li key={restaurante.id}>
          <Restaurante restaurante={restaurante} />
        </li>
      ))}
    </Grid>
  </Container>
)

export default ListaRestaurantes

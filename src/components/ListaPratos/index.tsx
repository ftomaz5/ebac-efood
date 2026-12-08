import { Prato as PratoType } from '../../data'
import { Container } from '../../styles'
import Prato from '../Prato'
import { Grid } from './styles'

type Props = {
  pratos: PratoType[]
}

const ListaPratos = ({ pratos }: Props) => (
  <Container>
    <Grid>
      {pratos.map((prato) => (
        <li key={prato.id}>
          <Prato prato={prato} />
        </li>
      ))}
    </Grid>
  </Container>
)

export default ListaPratos

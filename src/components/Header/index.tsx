import { Link } from 'react-router-dom'

import logo from '../../assets/logo.svg'
import { Container } from '../../styles'
import { HeaderBar, Titulo } from './styles'

const Header = () => (
  <HeaderBar>
    <Container>
      <Link to="/">
        <img src={logo} alt="efood" />
      </Link>
      <Titulo>
        Viva experiências gastronômicas
        <br />
        no conforto da sua casa
      </Titulo>
    </Container>
  </HeaderBar>
)

export default Header

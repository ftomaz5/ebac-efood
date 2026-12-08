import { Link } from 'react-router-dom'

import logo from '../../assets/logo.svg'
import { Container } from '../../styles'
import { Barra, Carrinho, Conteudo, LinkHome } from './styles'

const HeaderPerfil = () => (
  <Barra>
    <Container>
      <Conteudo>
        <LinkHome to="/">Restaurantes</LinkHome>
        <Link to="/">
          <img src={logo} alt="efood" />
        </Link>
        <Carrinho>0 produto(s) no carrinho</Carrinho>
      </Conteudo>
    </Container>
  </Barra>
)

export default HeaderPerfil

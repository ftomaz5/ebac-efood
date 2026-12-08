import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import logo from '../../assets/logo.svg'
import { RootReducer } from '../../store'
import { abrir } from '../../store/reducers/carrinho'
import { Container } from '../../styles'
import { Barra, Carrinho, Conteudo, LinkHome } from './styles'

const HeaderPerfil = () => {
  const itens = useSelector((state: RootReducer) => state.carrinho.itens)
  const dispatch = useDispatch()

  return (
    <Barra>
      <Container>
        <Conteudo>
          <LinkHome to="/">Restaurantes</LinkHome>
          <Link to="/">
            <img src={logo} alt="efood" />
          </Link>
          <Carrinho type="button" onClick={() => dispatch(abrir())}>
            {itens.length} produto(s) no carrinho
          </Carrinho>
        </Conteudo>
      </Container>
    </Barra>
  )
}

export default HeaderPerfil

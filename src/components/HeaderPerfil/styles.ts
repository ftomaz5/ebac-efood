import { Link } from 'react-router-dom'
import styled from 'styled-components'

import fundo from '../../assets/fundo.svg'
import { cores } from '../../styles'

export const Barra = styled.header`
  background-image: url("${fundo}");
  background-size: 120px;
  padding: 64px 0;
`

export const Conteudo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 18px;
  font-weight: 900;

  img {
    width: 125px;
    display: block;
  }
`

export const LinkHome = styled(Link)`
  color: ${cores.rosa};
  text-decoration: none;
`

export const Carrinho = styled.button`
  background: none;
  border: none;
  color: ${cores.rosa};
  font-size: 18px;
  font-weight: 900;
  cursor: pointer;
`

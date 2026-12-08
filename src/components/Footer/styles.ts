import styled from 'styled-components'

import { cores } from '../../styles'

export const Rodape = styled.footer`
  background-color: ${cores.bege};
  padding: 40px 0;
  text-align: center;

  img {
    width: 125px;
  }
`

export const Redes = styled.ul`
  display: flex;
  justify-content: center;
  gap: 8px;
  margin: 32px 0 80px;

  a {
    color: ${cores.rosa};
    display: block;
  }
`

export const Texto = styled.p`
  font-size: 10px;
  max-width: 480px;
  margin: 0 auto;
`

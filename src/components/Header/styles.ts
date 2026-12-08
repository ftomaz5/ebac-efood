import styled from 'styled-components'

import fundo from '../../assets/fundo.svg'

export const HeaderBar = styled.header`
  background-image: url("${fundo}");
  background-size: 120px;
  padding: 40px 0;
  text-align: center;

  img {
    width: 125px;
  }
`

export const Titulo = styled.h1`
  font-size: 36px;
  font-weight: 900;
  line-height: 42px;
  margin-top: 138px;
`

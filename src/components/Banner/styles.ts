import styled from 'styled-components'

import { cores } from '../../styles'

export const Imagem = styled.div`
  position: relative;
  height: 280px;
  background-size: cover;
  background-position: center;
  color: ${cores.branco};

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.5);
  }

  > div {
    position: relative;
    z-index: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding-top: 24px;
    padding-bottom: 32px;
  }
`

export const Tipo = styled.span`
  font-size: 32px;
  font-weight: 100;
`

export const Titulo = styled.h2`
  font-size: 32px;
  font-weight: 900;
`

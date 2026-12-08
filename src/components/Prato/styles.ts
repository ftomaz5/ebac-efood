import styled from 'styled-components'

import { cores } from '../../styles'

export const Card = styled.div`
  background-color: ${cores.rosa};
  color: ${cores.bege};
  padding: 8px;
  height: 100%;
  display: flex;
  flex-direction: column;
`

export const Imagem = styled.img`
  width: 100%;
  height: 167px;
  object-fit: cover;
  display: block;
`

export const Titulo = styled.h3`
  font-size: 16px;
  font-weight: 900;
  margin: 8px 0;
`

export const Descricao = styled.p`
  font-size: 14px;
  line-height: 22px;
  margin-bottom: 8px;
  flex: 1;
`

export const Botao = styled.button`
  background-color: ${cores.bege};
  color: ${cores.rosa};
  border: none;
  width: 100%;
  padding: 4px 0;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
`

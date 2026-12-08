import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { cores } from '../../styles'

export const Card = styled.div`
  position: relative;
  background-color: ${cores.branco};
`

export const Imagem = styled.img`
  display: block;
  width: 100%;
  height: 217px;
  object-fit: cover;
`

export const Tags = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  gap: 8px;
`

export const Tag = styled.span`
  background-color: ${cores.rosa};
  color: ${cores.bege};
  font-size: 12px;
  font-weight: 700;
  padding: 6px 4px;
`

export const Conteudo = styled.div`
  border: 1px solid ${cores.rosa};
  border-top: none;
  padding: 8px;
`

export const Cabecalho = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const Titulo = styled.h3`
  font-size: 18px;
  font-weight: 700;
`

export const Nota = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 700;

  img {
    width: 21px;
  }
`

export const Descricao = styled.p`
  font-size: 14px;
  line-height: 22px;
  margin: 16px 0;
`

export const Botao = styled(Link)`
  display: inline-block;
  background-color: ${cores.rosa};
  color: ${cores.bege};
  font-size: 14px;
  font-weight: 700;
  padding: 4px 6px;
  text-decoration: none;
`

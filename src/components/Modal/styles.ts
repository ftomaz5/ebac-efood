import styled from 'styled-components'

import { cores } from '../../styles'

export const Tela = styled.div`
  position: fixed;
  inset: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`

export const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.8);
`

export const Conteudo = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  gap: 24px;
  max-width: 1024px;
  width: 100%;
  background-color: ${cores.rosa};
  color: ${cores.branco};
  padding: 32px;

  @media (max-width: 767px) {
    flex-direction: column;
    padding: 24px;
  }
`

export const Foto = styled.img`
  width: 280px;
  height: 280px;
  object-fit: cover;
  flex-shrink: 0;

  @media (max-width: 767px) {
    width: 100%;
    height: 200px;
  }
`

export const Informacoes = styled.div`
  h3 {
    font-size: 18px;
    font-weight: 900;
    margin-bottom: 16px;
  }

  p {
    font-size: 14px;
    line-height: 22px;
    margin-bottom: 16px;
  }
`

export const Botao = styled.button`
  background-color: ${cores.bege};
  color: ${cores.rosa};
  border: none;
  padding: 4px 8px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
`

export const BotaoFechar = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  background: none;
  border: none;
  cursor: pointer;

  img {
    width: 16px;
    display: block;
  }
`

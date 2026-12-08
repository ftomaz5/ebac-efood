import styled from 'styled-components'

import { cores } from '../../styles'

export const Tela = styled.div`
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  justify-content: flex-end;
`

export const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.7);
`

export const Sidebar = styled.aside`
  position: relative;
  z-index: 1;
  width: 360px;
  max-width: 100%;
  height: 100%;
  overflow-y: auto;
  background-color: ${cores.rosa};
  padding: 32px 8px 16px;
`

export const Lista = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const Item = styled.li`
  position: relative;
  display: flex;
  gap: 8px;
  background-color: ${cores.bege};
  color: ${cores.rosa};
  padding: 8px;

  > img {
    width: 80px;
    height: 80px;
    object-fit: cover;
  }

  h3 {
    font-size: 18px;
    font-weight: 900;
    margin-bottom: 16px;
  }

  span {
    font-size: 14px;
  }
`

export const BotaoRemover = styled.button`
  position: absolute;
  right: 8px;
  bottom: 8px;
  background: none;
  border: none;
  cursor: pointer;

  img {
    width: 16px;
    display: block;
  }
`

export const Total = styled.div`
  display: flex;
  justify-content: space-between;
  color: ${cores.bege};
  font-size: 14px;
  font-weight: 700;
  margin: 40px 0 16px;
`

export const Botao = styled.button`
  width: 100%;
  background-color: ${cores.bege};
  color: ${cores.rosa};
  border: none;
  padding: 4px 0;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
`

export const Vazio = styled.p`
  color: ${cores.bege};
  font-size: 14px;
  font-weight: 700;
  text-align: center;
  line-height: 22px;
`

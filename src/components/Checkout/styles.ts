import styled from 'styled-components'

import { cores } from '../../styles'

export const Titulo = styled.h3`
  color: ${cores.bege};
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 16px;
`

export const Linha = styled.div`
  display: flex;
  gap: 32px;
`

export const Campo = styled.div<{ $largura?: string }>`
  display: flex;
  flex-direction: column;
  flex: ${({ $largura }) => ($largura ? `0 0 ${$largura}` : '1')};
  margin-bottom: 8px;

  label {
    color: ${cores.bege};
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 8px;
  }

  input {
    width: 100%;
    height: 32px;
    padding: 0 8px;
    border: 2px solid ${cores.bege};
    background-color: ${cores.bege};
    color: #4b4b4b;
    font-size: 14px;
    font-weight: 700;

    &.erro {
      border-color: #ffb930;
    }
  }

  small {
    color: #ffe08a;
    font-size: 12px;
    margin-top: 4px;
  }
`

export const Botoes = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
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

  &:disabled {
    opacity: 0.7;
    cursor: wait;
  }
`

export const Texto = styled.p`
  color: ${cores.bege};
  font-size: 14px;
  line-height: 22px;
  margin-bottom: 24px;
`

export const Erro = styled.p`
  color: #ffe08a;
  font-size: 14px;
  font-weight: 700;
  margin-top: 8px;
`

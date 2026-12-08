import { useEffect } from 'react'

import fechar from '../../assets/fechar.svg'
import { Prato } from '../../data'
import { formataPreco } from '../../utils'
import { Botao, BotaoFechar, Conteudo, Foto, Informacoes, Overlay, Tela } from './styles'

type Props = {
  prato: Prato
  aoFechar: () => void
}

const Modal = ({ prato, aoFechar }: Props) => {
  useEffect(() => {
    const fecharComEsc = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') aoFechar()
    }
    window.addEventListener('keydown', fecharComEsc)
    return () => window.removeEventListener('keydown', fecharComEsc)
  }, [aoFechar])

  return (
    <Tela>
      <Overlay onClick={aoFechar} />
      <Conteudo role="dialog" aria-modal="true" aria-label={prato.nome}>
        <BotaoFechar type="button" onClick={aoFechar} aria-label="Fechar">
          <img src={fechar} alt="" />
        </BotaoFechar>
        <Foto src={prato.foto} alt={prato.nome} />
        <Informacoes>
          <h3>{prato.nome}</h3>
          <p>{prato.descricao}</p>
          <p>Serve: {prato.porcao}</p>
          <Botao type="button">Adicionar ao carrinho - {formataPreco(prato.preco)}</Botao>
        </Informacoes>
      </Conteudo>
    </Tela>
  )
}

export default Modal

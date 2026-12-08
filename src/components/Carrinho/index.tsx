import { useDispatch, useSelector } from 'react-redux'

import lixeira from '../../assets/lixeira.svg'
import { RootReducer } from '../../store'
import { fechar, remover } from '../../store/reducers/carrinho'
import { calculaTotal, formataPreco } from '../../utils'
import {
  Botao,
  BotaoRemover,
  Item,
  Lista,
  Overlay,
  Sidebar,
  Tela,
  Total,
  Vazio
} from './styles'

const Carrinho = () => {
  const { aberto, itens } = useSelector((state: RootReducer) => state.carrinho)
  const dispatch = useDispatch()

  if (!aberto) return null

  return (
    <Tela>
      <Overlay onClick={() => dispatch(fechar())} />
      <Sidebar aria-label="Carrinho">
        {itens.length === 0 ? (
          <Vazio>
            O carrinho está vazio. Adicione pelo menos um produto para continuar com a compra.
          </Vazio>
        ) : (
          <>
            <Lista>
              {itens.map((item) => (
                <Item key={item.id}>
                  <img src={item.foto} alt={item.nome} />
                  <div>
                    <h3>{item.nome}</h3>
                    <span>{formataPreco(item.preco)}</span>
                  </div>
                  <BotaoRemover
                    type="button"
                    onClick={() => dispatch(remover(item.id))}
                    aria-label={`Remover ${item.nome}`}
                  >
                    <img src={lixeira} alt="" />
                  </BotaoRemover>
                </Item>
              ))}
            </Lista>
            <Total>
              <span>Valor total</span>
              <span>{formataPreco(calculaTotal(itens))}</span>
            </Total>
            <Botao type="button">Continuar com a entrega</Botao>
          </>
        )}
      </Sidebar>
    </Tela>
  )
}

export default Carrinho

import { useFormik } from 'formik'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import * as Yup from 'yup'

import { useFinalizarCompraMutation } from '../../services/api'
import { RootReducer } from '../../store'
import { fechar, limpar } from '../../store/reducers/carrinho'
import { calculaTotal, formataPreco } from '../../utils'
import { Botao, Botoes, Campo, Erro, Linha, Texto, Titulo } from './styles'

type Props = {
  aoVoltarParaCarrinho: () => void
}

type Etapa = 'entrega' | 'pagamento'

const somenteNumeros = (valor: string) => valor.replace(/\D/g, '')

const Checkout = ({ aoVoltarParaCarrinho }: Props) => {
  const [etapa, setEtapa] = useState<Etapa>('entrega')
  const itens = useSelector((state: RootReducer) => state.carrinho.itens)
  const dispatch = useDispatch()
  const [finalizarCompra, { data, isLoading, isError, isSuccess }] = useFinalizarCompraMutation()

  const form = useFormik({
    initialValues: {
      receiver: '',
      description: '',
      city: '',
      zipCode: '',
      number: '',
      complement: '',
      cardName: '',
      cardNumber: '',
      cardCode: '',
      expiresMonth: '',
      expiresYear: ''
    },
    validationSchema: Yup.object({
      receiver: Yup.string().min(3, 'Informe o nome completo').required('Campo obrigatório'),
      description: Yup.string().min(5, 'Endereço muito curto').required('Campo obrigatório'),
      city: Yup.string().required('Campo obrigatório'),
      zipCode: Yup.string().length(8, 'O CEP deve ter 8 números').required('Campo obrigatório'),
      number: Yup.string().required('Campo obrigatório'),
      complement: Yup.string(),
      cardName: Yup.string().when([], {
        is: () => etapa === 'pagamento',
        then: (schema) => schema.min(3, 'Informe o nome do cartão').required('Campo obrigatório')
      }),
      cardNumber: Yup.string().when([], {
        is: () => etapa === 'pagamento',
        then: (schema) => schema.length(16, 'O cartão deve ter 16 números').required('Campo obrigatório')
      }),
      cardCode: Yup.string().when([], {
        is: () => etapa === 'pagamento',
        then: (schema) => schema.length(3, 'O CVV deve ter 3 números').required('Campo obrigatório')
      }),
      expiresMonth: Yup.string().when([], {
        is: () => etapa === 'pagamento',
        then: (schema) =>
          schema
            .required('Campo obrigatório')
            .test('mes', 'Mês inválido', (valor) => Number(valor) >= 1 && Number(valor) <= 12)
      }),
      expiresYear: Yup.string().when([], {
        is: () => etapa === 'pagamento',
        then: (schema) => schema.length(4, 'Use 4 números').required('Campo obrigatório')
      })
    }),
    onSubmit: (valores) => {
      if (etapa === 'entrega') {
        setEtapa('pagamento')
        form.setTouched({})
        return
      }

      finalizarCompra({
        products: itens.map((item) => ({ id: item.id, price: item.preco })),
        delivery: {
          receiver: valores.receiver,
          address: {
            description: valores.description,
            city: valores.city,
            zipCode: valores.zipCode,
            number: Number(valores.number),
            complement: valores.complement
          }
        },
        payment: {
          card: {
            name: valores.cardName,
            number: valores.cardNumber,
            code: Number(valores.cardCode),
            expires: {
              month: Number(valores.expiresMonth),
              year: Number(valores.expiresYear)
            }
          }
        }
      })
    }
  })

  const erroDoCampo = (campo: keyof typeof form.values) =>
    form.touched[campo] && form.errors[campo] ? form.errors[campo] : ''

  const campoTexto = (
    campo: keyof typeof form.values,
    rotulo: string,
    opcoes: { largura?: string; numerico?: boolean; maximo?: number } = {}
  ) => (
    <Campo $largura={opcoes.largura}>
      <label htmlFor={campo}>{rotulo}</label>
      <input
        id={campo}
        name={campo}
        type="text"
        inputMode={opcoes.numerico ? 'numeric' : undefined}
        maxLength={opcoes.numerico ? undefined : opcoes.maximo}
        value={form.values[campo]}
        onChange={(evento) =>
          form.setFieldValue(
            campo,
            opcoes.numerico
              ? somenteNumeros(evento.target.value).slice(0, opcoes.maximo)
              : evento.target.value
          )
        }
        onBlur={form.handleBlur}
        className={erroDoCampo(campo) ? 'erro' : ''}
      />
      {erroDoCampo(campo) && <small>{erroDoCampo(campo)}</small>}
    </Campo>
  )

  const concluir = () => {
    dispatch(limpar())
    dispatch(fechar())
  }

  if (isSuccess && data) {
    return (
      <div>
        <Titulo>Pedido realizado - {data.orderId}</Titulo>
        <Texto>
          Estamos felizes em informar que seu pedido já está em processo de preparação e, em breve,
          será entregue no endereço fornecido.
        </Texto>
        <Texto>
          Gostaríamos de ressaltar que nossos entregadores não estão autorizados a realizar
          cobranças extras.
        </Texto>
        <Texto>
          Lembre-se da importância de higienizar as mãos após o recebimento do pedido, garantindo
          assim sua segurança e bem-estar durante a refeição.
        </Texto>
        <Texto>
          Esperamos que desfrute de uma deliciosa e agradável experiência gastronômica. Bom
          apetite!
        </Texto>
        <Botao type="button" onClick={concluir}>
          Concluir
        </Botao>
      </div>
    )
  }

  return (
    <form onSubmit={form.handleSubmit} noValidate>
      {etapa === 'entrega' ? (
        <>
          <Titulo>Entrega</Titulo>
          {campoTexto('receiver', 'Quem irá receber')}
          {campoTexto('description', 'Endereço')}
          {campoTexto('city', 'Cidade')}
          <Linha>
            {campoTexto('zipCode', 'CEP', { numerico: true, maximo: 8 })}
            {campoTexto('number', 'Número', { numerico: true, maximo: 6 })}
          </Linha>
          {campoTexto('complement', 'Complemento (opcional)')}
          <Botoes>
            <Botao type="submit">Continuar com o pagamento</Botao>
            <Botao type="button" onClick={aoVoltarParaCarrinho}>
              Voltar para o carrinho
            </Botao>
          </Botoes>
        </>
      ) : (
        <>
          <Titulo>Pagamento - Valor a pagar {formataPreco(calculaTotal(itens))}</Titulo>
          {campoTexto('cardName', 'Nome no cartão')}
          <Linha>
            {campoTexto('cardNumber', 'Número do cartão', { numerico: true, maximo: 16 })}
            {campoTexto('cardCode', 'CVV', { largura: '88px', numerico: true, maximo: 3 })}
          </Linha>
          <Linha>
            {campoTexto('expiresMonth', 'Mês de vencimento', { numerico: true, maximo: 2 })}
            {campoTexto('expiresYear', 'Ano de vencimento', { numerico: true, maximo: 4 })}
          </Linha>
          <Botoes>
            <Botao type="submit" disabled={isLoading}>
              {isLoading ? 'Finalizando...' : 'Finalizar pagamento'}
            </Botao>
            <Botao type="button" onClick={() => setEtapa('entrega')} disabled={isLoading}>
              Voltar para a edição de endereço
            </Botao>
          </Botoes>
          {isError && <Erro>Não foi possível finalizar o pedido. Tente novamente.</Erro>}
        </>
      )}
    </form>
  )
}

export default Checkout

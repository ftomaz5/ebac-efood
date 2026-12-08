import { Prato } from '../data'

export const formataPreco = (preco: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(preco)

export const resumir = (texto: string, limite: number) =>
  texto.length > limite ? `${texto.slice(0, limite - 3)}...` : texto

export const capitalizar = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1)

export const calculaTotal = (itens: Prato[]) =>
  itens.reduce((acumulador, item) => acumulador + item.preco, 0)

export type Prato = {
  id: number
  nome: string
  descricao: string
  foto: string
  porcao: string
  preco: number
}

export type Restaurante = {
  id: number
  titulo: string
  destacado: boolean
  tipo: string
  avaliacao: number
  descricao: string
  capa: string
  cardapio: Prato[]
}

export const API_URL = 'https://api-ebac.vercel.app/api/efood/restaurantes'

export const buscarRestaurantes = async (): Promise<Restaurante[]> => {
  const resposta = await fetch(API_URL)
  if (!resposta.ok) throw new Error('Erro ao buscar restaurantes')
  return resposta.json()
}

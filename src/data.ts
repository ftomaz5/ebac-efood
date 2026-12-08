import sushi from './assets/sushi.svg'
import macarrao from './assets/macarrao.svg'
import pizza from './assets/pizza.svg'

export type Restaurante = {
  id: number
  titulo: string
  nota: number
  descricao: string
  imagem: string
  tags: string[]
}

export type Prato = {
  id: number
  titulo: string
  descricao: string
  imagem: string
}

const descricaoItaliana =
  'A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo no conforto do seu lar. Entrega rápida, embalagens cuidadosas e sabor inesquecível. Peça já!'

export const restaurantes: Restaurante[] = [
  {
    id: 1,
    titulo: 'Hioki Sushi',
    nota: 4.9,
    descricao:
      'Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida. Experimente o Japão sem sair do lar com nosso delivery!',
    imagem: sushi,
    tags: ['Destaque da semana', 'Japonesa']
  },
  ...[2, 3, 4, 5, 6].map((id) => ({
    id,
    titulo: 'La Dolce Vita Trattoria',
    nota: 4.6,
    descricao: descricaoItaliana,
    imagem: macarrao,
    tags: ['Italiana']
  }))
]

export const pratos: Prato[] = [1, 2, 3, 4, 5, 6].map((id) => ({
  id,
  titulo: 'Pizza Marguerita',
  descricao:
    'A clássica Marguerita: molho de tomate suculento, mussarela derretida, manjericão fresco e um toque de azeite. Sabor e simplicidade!',
  imagem: pizza
}))

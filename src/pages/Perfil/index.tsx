import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import Banner from '../../components/Banner'
import HeaderPerfil from '../../components/HeaderPerfil'
import ListaPratos from '../../components/ListaPratos'
import { Restaurante, buscarRestaurantes } from '../../data'
import { Container, Mensagem } from '../../styles'
import { capitalizar } from '../../utils'

const Perfil = () => {
  const { id } = useParams()
  const [restaurante, setRestaurante] = useState<Restaurante>()
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    setCarregando(true)
    buscarRestaurantes()
      .then((dados) => setRestaurante(dados.find((item) => item.id === Number(id))))
      .catch(() => setRestaurante(undefined))
      .finally(() => setCarregando(false))
  }, [id])

  return (
    <>
      <HeaderPerfil />
      {carregando && (
        <Container>
          <Mensagem>Carregando cardápio...</Mensagem>
        </Container>
      )}
      {!carregando && !restaurante && (
        <Container>
          <Mensagem>Restaurante não encontrado.</Mensagem>
        </Container>
      )}
      {restaurante && (
        <>
          <Banner
            tipo={capitalizar(restaurante.tipo)}
            titulo={restaurante.titulo}
            imagem={restaurante.capa}
          />
          <ListaPratos pratos={restaurante.cardapio} />
        </>
      )}
    </>
  )
}

export default Perfil

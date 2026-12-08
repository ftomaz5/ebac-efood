import { useEffect, useState } from 'react'

import Header from '../../components/Header'
import ListaRestaurantes from '../../components/ListaRestaurantes'
import { Restaurante, buscarRestaurantes } from '../../data'
import { Container, Mensagem } from '../../styles'

const Home = () => {
  const [restaurantes, setRestaurantes] = useState<Restaurante[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(false)

  useEffect(() => {
    buscarRestaurantes()
      .then((dados) => setRestaurantes(dados))
      .catch(() => setErro(true))
      .finally(() => setCarregando(false))
  }, [])

  return (
    <>
      <Header />
      {carregando && (
        <Container>
          <Mensagem>Carregando restaurantes...</Mensagem>
        </Container>
      )}
      {erro && (
        <Container>
          <Mensagem>Não foi possível carregar os restaurantes.</Mensagem>
        </Container>
      )}
      {!carregando && !erro && <ListaRestaurantes restaurantes={restaurantes} />}
    </>
  )
}

export default Home

import Header from '../../components/Header'
import ListaRestaurantes from '../../components/ListaRestaurantes'
import { restaurantes } from '../../data'

const Home = () => (
  <>
    <Header />
    <ListaRestaurantes restaurantes={restaurantes} />
  </>
)

export default Home

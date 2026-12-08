import banner from '../../assets/macarrao.svg'
import Banner from '../../components/Banner'
import HeaderPerfil from '../../components/HeaderPerfil'
import ListaPratos from '../../components/ListaPratos'
import { pratos } from '../../data'

const Perfil = () => (
  <>
    <HeaderPerfil />
    <Banner tipo="Italiana" titulo="La Dolce Vita Trattoria" imagem={banner} />
    <ListaPratos pratos={pratos} />
  </>
)

export default Perfil

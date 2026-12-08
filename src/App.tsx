import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Carrinho from './components/Carrinho'
import Footer from './components/Footer'
import Home from './pages/Home'
import Perfil from './pages/Perfil'
import { store } from './store'
import { EstiloGlobal } from './styles'

const App = () => (
  <Provider store={store}>
    <BrowserRouter>
      <EstiloGlobal />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/perfil/:id" element={<Perfil />} />
      </Routes>
      <Footer />
      <Carrinho />
    </BrowserRouter>
  </Provider>
)

export default App

import logo from '../../assets/logo.svg'
import { Container } from '../../styles'
import { Redes, Rodape, Texto } from './styles'

const Footer = () => (
  <Rodape>
    <Container>
      <img src={logo} alt="efood" />
      <Redes>
        <li>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <circle cx="12" cy="12" r="12" fill="currentColor" />
              <rect x="6.5" y="6.5" width="11" height="11" rx="3" fill="none" stroke="#FFEBD9" strokeWidth="1.6" />
              <circle cx="12" cy="12" r="2.6" fill="none" stroke="#FFEBD9" strokeWidth="1.6" />
            </svg>
          </a>
        </li>
        <li>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <circle cx="12" cy="12" r="12" fill="currentColor" />
              <path d="M13.2 18v-5.2h1.8l.3-2h-2.1V9.5c0-.6.2-1 1-1h1.1V6.7a14 14 0 0 0-1.6-.1c-1.6 0-2.7 1-2.7 2.8v1.4H9.2v2h1.8V18z" fill="#FFEBD9" />
            </svg>
          </a>
        </li>
        <li>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <circle cx="12" cy="12" r="12" fill="currentColor" />
              <path d="M17.5 8.6c-.4.2-.8.3-1.3.4.5-.3.8-.7 1-1.2-.4.3-.9.4-1.4.5a2.2 2.2 0 0 0-3.8 2 6.3 6.3 0 0 1-4.6-2.3 2.2 2.2 0 0 0 .7 3c-.4 0-.7-.1-1-.3 0 1.1.8 2 1.8 2.2-.3.1-.7.1-1 0 .3.9 1.1 1.5 2.1 1.5a4.4 4.4 0 0 1-3.3.9 6.3 6.3 0 0 0 9.7-5.6c.4-.3.8-.7 1.1-1.1z" fill="#FFEBD9" />
            </svg>
          </a>
        </li>
      </Redes>
      <Texto>
        A efood é uma plataforma para divulgação de estabelecimentos, a responsabilidade pela
        entrega, qualidade dos produtos é toda do estabelecimento contratado.
      </Texto>
    </Container>
  </Rodape>
)

export default Footer

import { useState } from 'react'

import { Prato as PratoType } from '../../data'
import { Container } from '../../styles'
import Modal from '../Modal'
import Prato from '../Prato'
import { Grid } from './styles'

type Props = {
  pratos: PratoType[]
}

const ListaPratos = ({ pratos }: Props) => {
  const [pratoSelecionado, setPratoSelecionado] = useState<PratoType | null>(null)

  return (
    <Container>
      <Grid>
        {pratos.map((prato) => (
          <li key={prato.id}>
            <Prato prato={prato} aoClicar={() => setPratoSelecionado(prato)} />
          </li>
        ))}
      </Grid>
      {pratoSelecionado && (
        <Modal prato={pratoSelecionado} aoFechar={() => setPratoSelecionado(null)} />
      )}
    </Container>
  )
}

export default ListaPratos

import styled from 'styled-components'

export const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  padding: 56px 0 120px;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`

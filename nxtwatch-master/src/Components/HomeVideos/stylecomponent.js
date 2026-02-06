import styled from 'styled-components'

export const Allvideoscontainer = styled.div`
  display: flex;
  flex-direction: row;
  list-style-type: none;
  padding: 0px;
  flex-wrap: wrap;
  width: 100%;
`
export const Noitemsinthelistcontainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-itens: center;
`

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`
export const Noitemsimage = styled.img`
  width: 200px;
  height: 400px;
`

export const Noitemspara = styled.p`
  color: ${props => props.textcolor};
`
export const Noitemshead = styled.h1`
  color: ${props => props.textcolor};
`

export const Noitemsbutton = styled.button`
  background-color: #3b82f6;
  color: ${props => props.textcolor};
`

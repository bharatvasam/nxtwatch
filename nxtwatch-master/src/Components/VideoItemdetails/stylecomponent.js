import styled from 'styled-components'

export const Navigationbarandhomevideos = styled.div`
  display: flex;
`
export const Wholehomecontainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: ${props => props.bgcolor};
  color: ${props => props.textcolor};
`

export const Videoanddescription = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
`

export const Loadercontainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
`

import styled from 'styled-components'

export const Failureviewcontainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
export const Failureheaddescription = styled.p`
  color: ${props => props.textcolor};
`
export const Failureparadescription = styled.h1`
  color: ${props => props.textcolor};
`
export const Retrybutton = styled.button`
  background-color: #3b82f6;
  color: ${props => props.textcolor};
`
export const Failureimage = styled.img`
  width: 400px;
  height: 400px;
`

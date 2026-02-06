import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const Contactheading = styled.p`
  color: ${props => props.color};
`

export const Contactnote = styled.p`
  color: ${props => props.color};
`

export const Contactinfo = styled.div`
  display: flex;
  flex-direction: column;
`

export const Contacticons = styled.div`
  display: flex;
`

export const Contactimage = styled.img`
  border-radius: 10px;
  width: 40px;
  height: 40px;
  margin-right: 5px;
`

export const NavbarContianer = styled.div`
  width: 20%;
  margin-top: 0px;
  background-color: ${props => props.bgcolor};
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`

export const Navlistcontainer = styled.div`
  display: flex;
  flex-direction: column;
`

export const Navlistcontaineritem = styled.div`
  display: flex;
  flex-direction: column;
`

export const Unorderedlist = styled.div`
  display: flex;
  flex-direction: row;
`

export const contacthe = styled.p``

export const Navlink = styled(Link)`
  text-decoration: none;
`

export const Navlinkitem = styled.div`
  background-color: ${props => props.bgcolor};
  display: flex;
  flex-direction: row;
  align-items: center;
`

export const Navtext = styled.p`
  color: ${props => props.color};
`

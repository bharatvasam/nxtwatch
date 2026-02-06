import styled from 'styled-components'

import {Link} from 'react-router-dom'

export const Nvbarheader = styled.nav`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-left: 40px;
  padding-right: 40px;
  width: 100%;
  height: 70px;
  background-color: ${props => props.bgcolor};
`

export const Logoutbutton = styled.button`
  border: 2px solid black;
  color: black;
  background-color: transparent;
  border: solid 2px ${props => props.color};
  color: ${props => props.color};
`

export const Modaldesc = styled.p`
  color: ${props => props.color};
`

export const Buttoncontainer = styled.div`
  display: flex;
`
export const Confirmbutton = styled.button`
  background-color: #3b82f6;
  border: none;
  padding: 5px;

  color: white;
`

export const Closebutton = styled.button`
  color: black;
  background-color: white;
  padding: 5px;
  margin-right: 10px;
`

export const Profileimage = styled.img`
  width: 20px;
  height: 20px;
  margin-top: 6px;
  margin-right: 10px;
  margin-left: 10px;
`

export const Modalcontainer = styled.div`
  border: black;
  color: ${props => props.color};
  background-color: black;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 100px;
  border-radius: 30px;
  background-color: ${props => props.bgcolor};
`

export const Themebutton = styled.button`
  background-color: transparent;
  outline: none;
  border: none;
  padding-bottom: 5px;
`

export const Headerlogo = styled.img`
  width: 100px;
  height: 40px;
`

export const Actioncontainer = styled.div`
  display: flex;
  flex-direction: row;
`

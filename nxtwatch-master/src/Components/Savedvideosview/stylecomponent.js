import styled from 'styled-components'

export const Navigationbarandtrendingvideoscontainer = styled.div`
  display: flex;
`
export const Trendingvideocontainer = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  background-color: ${props => props.bgcolor};
  padding-left: 10px;
`
export const Allvideoscontainer = styled.ul`
  display: flex;
  flex-direction: row;
  list-style-type: none;
  padding: 0px;
  flex-wrap: wrap;
  width: 100%;
`
export const Noitemsviewcontainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const Noitemimage = styled.img`
  width: 400px;
  height: 400px;
`
export const Nosavedhead = styled.p`
  color: ${props => props.textcolor};
`

export const Nosavedpara = styled.p`
  color: ${props => props.textcolor};
`

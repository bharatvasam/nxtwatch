import styled from 'styled-components'

export const Navigationbarandhomevideos = styled.div`
  display: flex;
`

export const Banner = styled.div`
  background-image: url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png');
  background-size: cover;
  display: flex;
  justify-content: space-between;
  width: 98%;
  padding: 10px;
`
export const Noitemsviewcontainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const Trendingvideocontainer = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin: 10px;
  background-color: ${props => props.bgcolor};
`
export const Retrybutton = styled.button`
  background-color: #4f46e5;
  color: white;
  outline: none;
  border: none;
  padding: 10px;
`

export const Noitemimage = styled.img`
  width: 400px;
  height: 250px;
`
export const Nosavedhead = styled.p`
  color: ${props => props.textcolor};
`

export const Nosavedpara = styled.p`
  color: ${props => props.textcolor};
`

export const Searchcontainer = styled.div`
  display: flex;
  padding: 10px;

  background-color: ${props => props.bgcolor};
  margin-top: 10px;
`

export const Searchinpiut = styled.input`
  width: 300px;
  outline: black;
  background-color: ${props => props.bgcolor};
`
export const Searchbutton = styled.button`
  outline: none;
  background-color: ${props => props.bgcolor};
`

export const Bannerandvideos = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: ${props => props.bgcolor};
`

export const Addclosebuton = styled.button`
  outline: none;
  border: none;
  background-color: transparent;
  cursor: pointer;
`
export const Loadercontainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
`
export const Wholehomecontainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
`
export const VideosContainer = styled.div`
  display: flex;
  flex-direction: row;
  background-color: ${props => props.bgcolor};
  justify-content: center;
  margin: 10px;
`

export const Headerlogo = styled.img`
  width: 100px;
  height: 40px;
`

export const Bannerdescription = styled.p`
  color: black;
  font-size: 20px;
`

export const Getitnowbutton = styled.button`
  border: solid 1px black;
  color: black;
  background-color: white;
`

export const Banneroneside = styled.div``

export const Bannersecondside = styled.div`
  display: flex;
`

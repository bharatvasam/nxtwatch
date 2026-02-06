import styled from 'styled-components'

export const Itemcontainer = styled.div`
  display: flex;
`

export const Itemimage = styled.div`
  background-image: url(${props => props.thumbnailUrl});
  background-size: cover;
  background-position: center;
  width: 40%;
  height: 200px;
`
export const Itemimageprofile = styled.img`
  width: 40px;
  height: 40px;
  margin: 20px;
`

export const Itemdetailscontainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 10px;
`

export const Viewsandtime = styled.div`
  display: flex;
`

export const Views = styled.p`
  color: ${props => props.textcolor};
`

export const Time = styled.p`
  color: ${props => props.textcolor};
`

export const Videoname = styled.p`
  color: ${props => props.textcolor};
`

export const Videotitle = styled.p`
  color: ${props => props.textcolor};
`

export const Wholetrendingitem = styled.div`
  width: 100%;
  margin-top: 10px;
`

import styled from 'styled-components'

export const Videocontainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 30%;
  margin-right: 10px;
`
export const Videoimage = styled.img`
  height: 140px;
  width: 100%;
`
export const VideoDescription = styled.div`
  display: flex;
`

export const Description = styled.div``

export const Videoname = styled.p`
  color: ${props => props.textcolor};
`

export const ChannelName = styled.p`
  color: ${props => props.textcolor};
`
export const Viewsandtime = styled.div`
  display: flex;
`
export const Views = styled.p`
  color: ${props => props.textcolor};
`
export const Profileimg = styled.img`
  width: 40px;
  height: 30px;
  margin-top: 16px;
`
export const Time = styled.p`
  color: ${props => props.textcolor};
`

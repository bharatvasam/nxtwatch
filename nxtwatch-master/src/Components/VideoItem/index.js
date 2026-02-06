import {Link} from 'react-router-dom'

import Themeandvideocontext from '../../Context/Themeandvideocontext'

import {
  Videocontainer,
  Videoimage,
  VideoDescription,
  Profileimg,
  Description,
  Videoname,
  Viewsandtime,
  Views,
  Time,
  ChannelName,
} from './stylecomponent'

const VideoItem = props => (
  <Themeandvideocontext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const bgcolor = isDarkTheme ? 'black' : 'white'
      const textcolor = isDarkTheme ? 'white' : 'black'
      const {videoitem} = props

      const {
        title,
        id,
        thumbnailUrl,
        viewCount,
        name,
        profileImageUrl,
      } = videoitem
      return (
        <Videocontainer>
          <Link to={`/videos/${id}`}>
            <Videoimage src={thumbnailUrl} alt="video thumbnail" />
            <VideoDescription>
              <Profileimg src={profileImageUrl} alt="channel logo" />
              <Description>
                <Videoname textcolor={textcolor}>{title}</Videoname>
                <ChannelName textcolor={textcolor}>{name}</ChannelName>
                <Viewsandtime>
                  <Views textcolor={textcolor}>{viewCount} views</Views>
                  <Time>{}</Time>
                </Viewsandtime>
              </Description>
            </VideoDescription>
          </Link>
        </Videocontainer>
      )
    }}
  </Themeandvideocontext.Consumer>
)
export default VideoItem

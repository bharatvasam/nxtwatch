import {Link} from 'react-router-dom'
import Themeandvideocontext from '../../Context/Themeandvideocontext'

import {
  Wholegamingitem,
  Gamingimage,
  Views,
  Watchingworldwide,
  Name,
  Videodescription,
  Viewandwatchingworldwide,
} from './strylecomponent'

const Gamingvideoitem = props => (
  <Themeandvideocontext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const bgcolor = isDarkTheme ? 'black' : 'white'
      const textcolor = isDarkTheme ? 'white' : 'black'
      const {videoitem} = props

      if (!videoitem) {
        return null
      }

      const {title, id, thumbnailUrl, viewCount} = videoitem

      return (
        <Link to={`/videos/${id}`}>
          <Wholegamingitem>
            <Gamingimage src={thumbnailUrl} alt="video thumbnail" />
            <Videodescription>
              <Name textcolor={textcolor}>{title}</Name>
              <Viewandwatchingworldwide>
                <Views textcolor={textcolor}>{viewCount}</Views>
                <Watchingworldwide textcolor={textcolor}>
                  Watching worldwide
                </Watchingworldwide>
              </Viewandwatchingworldwide>
            </Videodescription>
          </Wholegamingitem>
        </Link>
      )
    }}
  </Themeandvideocontext.Consumer>
)
export default Gamingvideoitem

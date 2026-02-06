import {Link} from 'react-router-dom'
import Themeandvideocontext from '../../Context/Themeandvideocontext'

import {
  Itemcontainer,
  Itemimage,
  Itemdetailscontainer,
  Videotitle,
  Videoname,
  Viewsandtime,
  Views,
  Itemimageprofile,
  Wholetrendingitem,
  Time,
} from './stylecomponent'

const Savedvideoitem = props => (
  <Themeandvideocontext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const bgcolor = isDarkTheme ? 'black' : 'white'
      const textcolor = isDarkTheme ? 'white' : 'black'
      const {details} = props

      const {
        title,
        id,
        thumbnailUrl,
        viewCount,
        profileImageUrl,
        name,
      } = details

      return (
        <Wholetrendingitem>
          <Link to={`/videos/${id}`}>
            <Itemcontainer bgcolor={bgcolor}>
              <Itemimage thumbnailUrl={thumbnailUrl}>
                <Itemimageprofile src={profileImageUrl} />
              </Itemimage>
              <Itemdetailscontainer>
                <Videotitle textcolor={textcolor}>{title}</Videotitle>
                <Videoname textcolor={textcolor}>{name}</Videoname>
                <Viewsandtime>
                  <Views textcolor={textcolor}>{viewCount} Views</Views>
                  <Time textcolor={textcolor}>2 years</Time>
                </Viewsandtime>
              </Itemdetailscontainer>
            </Itemcontainer>
          </Link>
        </Wholetrendingitem>
      )
    }}
  </Themeandvideocontext.Consumer>
)
export default Savedvideoitem

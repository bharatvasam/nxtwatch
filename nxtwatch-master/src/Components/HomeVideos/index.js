import Themeandvideocontext from '../../Context/Themeandvideocontext'
import VideoItem from '../VideoItem'
import {
  Allvideoscontainer,
  Noitemsinthelistcontainer,
  Noitemsimage,
  Noitemshead,
  Noitemsbutton,
  Noitemspara,
  Container,
} from './stylecomponent'

const HomeVideos = props => (
  <Themeandvideocontext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const bgcolor = isDarkTheme ? 'black' : 'white'
      const textcolor = isDarkTheme ? 'white' : 'black'
      const {homevideos, onRetry} = props
      const getthevideos = () => {
        onRetry()
      }
      return homevideos.length > 0 ? (
        <Allvideoscontainer bgcolor={bgcolor}>
          {homevideos.map(videoitem => (
            <VideoItem videoitem={videoitem} key={videoitem.id} />
          ))}
        </Allvideoscontainer>
      ) : (
        <Noitemsinthelistcontainer>
          <Container>
            <Noitemsimage src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png " />
            <Noitemshead textcolor={textcolor}>
              No Search results found
            </Noitemshead>
            <Noitemspara textcolor={textcolor}>
              Try different keywords or remove search file
            </Noitemspara>
            <Noitemsbutton textcolor={textcolor} onClick={getthevideos}>
              Retry
            </Noitemsbutton>
          </Container>
        </Noitemsinthelistcontainer>
      )
    }}
  </Themeandvideocontext.Consumer>
)
export default HomeVideos

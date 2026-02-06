import Themeandvideocontext from '../../Context/Themeandvideocontext'
import Trendingvideoitem from '../Trendingvideoitem'
import {
  Allvideoscontainer,
  Noitemsinthelistcontainer,
  Noitemsimage,
  Noitemshead,
  Noitemsbutton,
  Noitemspara,
  Container,
} from './stylecomponent'

const Trendingvideos = props => (
  <Themeandvideocontext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const bgcolor = isDarkTheme ? 'black' : 'white'
      const textcolor = isDarkTheme ? 'white' : 'black'
      const {trendingvideos, onRetry} = props // Fixed typo

      const getthevideos = () => {
        onRetry()
      }

      return (
        <Allvideoscontainer bgcolor={bgcolor}>
          {trendingvideos.map(videoitem => (
            <Trendingvideoitem videoitem={videoitem} key={videoitem.id} />
          ))}
        </Allvideoscontainer>
      )
    }}
  </Themeandvideocontext.Consumer>
)

export default Trendingvideos

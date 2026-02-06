import Themeandvideocontext from '../../Context/Themeandvideocontext'
import Gamingvideoitem from '../Gamingvideoitem'
import Allvideoscontainer from './strylecomponent'

const Gamingvideos = props => (
  <Themeandvideocontext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const bgcolor = isDarkTheme ? 'black' : 'white'
      const textcolor = isDarkTheme ? 'white' : 'black'
      const {trendingvideos, onRetry} = props
      const getthevideos = () => {
        onRetry()
      }
      return (
        <Allvideoscontainer bgcolor={bgcolor}>
          {trendingvideos.map(videoitem => (
            <Gamingvideoitem videoitem={videoitem} key={videoitem.id} />
          ))}
        </Allvideoscontainer>
      )
    }}
  </Themeandvideocontext.Consumer>
)

export default Gamingvideos

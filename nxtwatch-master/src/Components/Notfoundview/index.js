import Navigationbar from '../Navigationbar'
import Header from '../Header'
import Themeandvideocontext from '../../Context/Themeandvideocontext'
import {
  Navigationbarandtrendingvideoscontainer,
  Noitemsviewcontainer,
  Noitemimage,
  Trendingvideocontainer,
  Nosavedhead,
  Nosavedpara,
} from './stylecomponent'

const Notfoundview = () => (
  <Themeandvideocontext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const bgcolor = isDarkTheme ? 'black' : 'white'
      const textcolor = isDarkTheme ? 'white' : 'black'
      return (
        <>
          <Header />
          <Navigationbarandtrendingvideoscontainer>
            <Navigationbar />
            <Trendingvideocontainer>
              <Noitemsviewcontainer>
                {isDarkTheme ? (
                  <Noitemimage
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png "
                    alt="not found"
                  />
                ) : (
                  <Noitemimage
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png "
                    alt="not found"
                  />
                )}
                <Nosavedhead textcolor={textcolor}>Page Not Found</Nosavedhead>
                <Nosavedpara textcolor={textcolor}>
                  we are sorry, the page you requested could not be found.
                </Nosavedpara>
              </Noitemsviewcontainer>
            </Trendingvideocontainer>
          </Navigationbarandtrendingvideoscontainer>
        </>
      )
    }}
  </Themeandvideocontext.Consumer>
)

export default Notfoundview

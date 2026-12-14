import Navigationbar from '../Navigationbar'

import Header from '../Header'
import Savedvideoitem from '../Savedvideoitem'

import {
  Trendingvideocontainer,
  Navigationbarandtrendingvideoscontainer,
  Noitemsviewcontainer,
  Noitemimage,
  Allvideoscontainer,
  Nosavedhead,
  Nosavedpara,
} from './stylecomponent'

import Themeandvideocontext from '../../Context/Themeandvideocontext'

const Savedvideosview = () => (
  <Themeandvideocontext.Consumer>
    {value => {
      const {isDarkTheme, savedVideos} = value
      const bgcolor = isDarkTheme ? 'black' : 'white'
      const textcolor = isDarkTheme ? 'white' : 'black'
      return (
        <>
          <Header />
          <Navigationbarandtrendingvideoscontainer>
            <Navigationbar />
            <Trendingvideocontainer bgcolor={bgcolor}>
              {savedVideos.length === 0 ? (
                <Noitemsviewcontainer>
                  <Noitemimage
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                    alt="no saved videos"
                  />
                  <Nosavedhead textcolor={textcolor}>
                    No saved videos found
                  </Nosavedhead>
                  <Nosavedpara textcolor={textcolor}>
                      Save your videos by clicking a button
                  </Nosavedpara>
                </Noitemsviewcontainer>
              ) : (
                <Allvideoscontainer type="none">
                  {savedVideos.map(eachitem => (
                    <Savedvideoitem details={eachitem} key={eachitem.id} />
                  ))}
                </Allvideoscontainer>
              )}
            </Trendingvideocontainer>
          </Navigationbarandtrendingvideoscontainer>
        </>
      )
    }}
  </Themeandvideocontext.Consumer>
)

export default Savedvideosview

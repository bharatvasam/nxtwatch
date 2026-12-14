import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Navigationbar from '../Navigationbar'
import Failureview from '../Failureview'
import Trendingvideos from '../Trendingvideos'
import Header from '../Header'
import Themeandvideocontext from '../../Context/Themeandvideocontext'
import {
  Trendingvideocontainer,
  Loadercontainer,
  Navigationbarandtrendingvideoscontainer,
} from './stylecomponent'

const apiconstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  in_progress: 'IN_PROGRESS',
}

class Trendingview extends Component {
  state = {trendingvideos: [], apistatus: apiconstants.initial}

  componentDidMount() {
    this.gettrendingvideos()
  }

  gettrendingvideos = async () => {
    this.setState({apistatus: apiconstants.in_progress})
    const JwtToken = Cookies.get('jwt_token')
    const apiurl = 'https://apis.ccbp.in/videos/trending'
    const options = {
      headers: {
        Authorization: `Bearer ${JwtToken}`,
      },
      method: 'GET',
    }
    try {
      const response = await fetch(apiurl, options)
      if (response.ok) {
        const data = await response.json()
        const getdata = data.videos.map(eachitem => ({
          id: eachitem.id,
          title: eachitem.title,
          thumbnailUrl: eachitem.thumbnail_url,
          viewCount: eachitem.view_count,
          publishedAt: eachitem.published_at,
          name: eachitem.channel.name,
          profileImageUrl: eachitem.channel.profile_image_url,
        }))
        this.setState({
          apistatus: apiconstants.success,
          trendingvideos: getdata,
        })
      } else {
        this.setState({apistatus: apiconstants.failure})
      }
    } catch {
      this.setState({apistatus: apiconstants.failure})
    }
  }

  onretry = () => {
    this.gettrendingvideos()
  }

  renderfailureview = () => <Failureview onRetry={this.onretry} />

  rendersuccessview = () => {
    const {trendingvideos} = this.state
    return (
      <Trendingvideos trendingvideos={trendingvideos} onRetry={this.onretry} />
    )
  }

  renderprogressview = () => (
    <Loadercontainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" width={50} height={50} />
    </Loadercontainer>
  )

  getrendervideos = () => {
    const {apistatus} = this.state
    switch (apistatus) {
      case apiconstants.success:
        return this.rendersuccessview()
      case apiconstants.failure:
        return this.renderfailureview()
      case apiconstants.in_progress:
        return this.renderprogressview()
      default:
        return null
    }
  }

  render() {
    return (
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
                <Trendingvideocontainer bgcolor={bgcolor}>
                  {this.getrendervideos()}
                </Trendingvideocontainer>
              </Navigationbarandtrendingvideoscontainer>
            </>
          )
        }}
      </Themeandvideocontext.Consumer>
    )
  }
}

export default Trendingview

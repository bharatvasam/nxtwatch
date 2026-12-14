import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {AiOutlineClose, AiOutlineSearch} from 'react-icons/ai'
import HomeVideos from '../HomeVideos'
import Navigationbar from '../Navigationbar'
import Failureview from '../Failureview'
import Header from '../Header'
import Themeandvideocontext from '../../Context/Themeandvideocontext'

import {
  Navigationbarandhomevideos,
  Banner,
  Wholehomecontainer,
  Headerlogo,
  Addclosebuton,
  Bannerdescription,
  Getitnowbutton,
  Searchbutton,
  Searchcontainer,
  Searchinpiut,
  Bannerandvideos,
  Banneroneside,
  Loadercontainer,
  Bannersecondside,
  VideosContainer,
  Noitemsviewcontainer,
  Noitemimage,
  Nosavedhead,
  Nosavedpara,
  Retrybutton,
  Trendingvideocontainer,
} from './styledcomponents'

const apiconstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inprogress: 'INPROGRESS',
}

class Home extends Component {
  state = {
    homevideos: {},
    searchinput: '',
    apistatus: apiconstants.initial,
    bannerDisplay: 'flex',
  }

  componentDidMount() {
    this.getvideos()
  }

  getvideos = async () => {
    const {searchinput, apistatus} = this.state
    const jwtToken = Cookies.get('jwt_token')
    this.setState({apistatus: apiconstants.inprogress})

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const url = `https://apis.ccbp.in/videos/all?search=${searchinput}`
    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const updateddata = data.videos.map(eachvideo => ({
          id: eachvideo.id,
          title: eachvideo.title,
          thumbnailUrl: eachvideo.thumbnail_url,
          viewCount: eachvideo.view_count,
          name: eachvideo.channel.name,
          profileImageUrl: eachvideo.channel.profile_image_url,
        }))
        this.setState({
          homevideos: updateddata,
          apistatus: apiconstants.success,
        })
      } else {
        this.setState({apistatus: apiconstants.failure})
      }
    } catch {
      this.setState({apistatus: apiconstants.failure})
    }
  }

  onchangesearch = event => {
    this.setState({searchinput: event.target.value})
  }

  onclickclose = () => {
    this.setState({bannerDisplay: 'none'})
  }

  getsearchvideos = () => {
    this.getvideos()
  }

  renderloadingview = () => (
    <Loadercontainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" width={50} height={50} />
    </Loadercontainer>
  )

  rendersuccessview = () => {
    const {homevideos} = this.state
    return <HomeVideos homevideos={homevideos} onRetry={this.onretry} />
  }

  onretry = () => {
    this.getvideos()
  }

  renderfailureview = () => <Failureview onRetry={this.onretry} />

  getrendervideos = () => {
    const {apistatus} = this.state
    switch (apistatus) {
      case apiconstants.inprogress:
        return this.renderloadingview()
      case apiconstants.failure:
        return this.renderfailureview()
      case apiconstants.success:
        return this.rendersuccessview()
      default:
        return null
    }
  }

  render() {
    const {homevideos} = this.state
    return (
      <Themeandvideocontext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const {bannerDisplay, searchinput} = this.state
          const bgcolor = isDarkTheme ? 'black' : 'white'
          const textcolor = isDarkTheme ? '#f9f9f9' : '#231f20'

          return (
            <Wholehomecontainer>
              <Header />
              <Navigationbarandhomevideos>
                <Navigationbar />
                <Bannerandvideos bgcolor={bgcolor} data-testid="home">
                  <Banner style={{display: bannerDisplay}} data-testid="banner">
                    <Banneroneside>
                      <Headerlogo
                        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                        alt="nxt watch logo"
                      />
                      <Bannerdescription>
                        Buy Nxt Watch Premium plans with UPI
                      </Bannerdescription>
                      <Getitnowbutton>GET IT NOW</Getitnowbutton>
                    </Banneroneside>
                    <Bannersecondside>
                      <div>
                        <Addclosebuton
                          onClick={this.onclickclose}
                          data-testid="close"
                        >
                          <AiOutlineClose size={25} />
                        </Addclosebuton>
                      </div>
                    </Bannersecondside>
                  </Banner>
                  <Searchcontainer bgcolor={bgcolor}>
                    <Searchinpiut
                      value={searchinput}
                      type="search"
                      placeholder="Search"
                      onChange={this.onchangesearch}
                      bgcolor={bgcolor}
                    />
                    <Searchbutton
                      type="button"
                      onClick={this.getsearchvideos}
                      bgcolor={bgcolor}
                      data-testid="searchButton"
                    >
                      <AiOutlineSearch size={20} color={textcolor} />
                    </Searchbutton>
                  </Searchcontainer>
                  {homevideos.length !== 0 ? (
                    <VideosContainer bgcolor={bgcolor}>
                      {this.getrendervideos()}
                    </VideosContainer>
                  ) : (
                    <Trendingvideocontainer bgcolor={bgcolor}>
                      <Noitemsviewcontainer>
                        <Noitemimage
                          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
                          alt="no videos"
                        />
                        <Nosavedhead textcolor={textcolor}>
                          No Search results found
                        </Nosavedhead>
                        <Nosavedpara textcolor={textcolor}>
                          Try different key words or remove search filter
                        </Nosavedpara>
                        <Retrybutton onClick={this.onretry}>Retry</Retrybutton>
                      </Noitemsviewcontainer>
                    </Trendingvideocontainer>
                  )}
                </Bannerandvideos>
              </Navigationbarandhomevideos>
            </Wholehomecontainer>
          )
        }}
      </Themeandvideocontext.Consumer>
    )
  }
}

export default Home

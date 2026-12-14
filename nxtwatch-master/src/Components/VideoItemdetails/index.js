import Loader from 'react-loader-spinner'
import {Component} from 'react'
import Cookies from 'js-cookie'
import Navigationbar from '../Navigationbar'
import Header from '../Header'
import Failureview from '../Failureview'
import Playvideo from '../Playvideo'
import Themeandvideocontext from '../../Context/Themeandvideocontext'

import {
  Wholehomecontainer,
  Navigationbarandhomevideos,
  Videoanddescription,
  Loadercontainer,
} from './stylecomponent'

const apiconstant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  progress: 'IN_PROGRESS',
}

class VideoItemdetails extends Component {
  state = {
    apistatus: apiconstant.initial,
    videodetails: {},
    isDisliked: false,
    isLiked: false,
    issave: false,
  }

  componentDidMount() {
    this.getdetailsofvideo()
  }

  componentDidUpdate(prevProps) {
    const previousId = prevProps.match.params.id
    const currentId = this.props.match.params.id
    if (previousId !== currentId) {
      this.getdetailsofvideo()
    }
  }

  getdetailsofvideo = async () => {
    this.setState({apistatus: apiconstant.progress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const updateddetails = {
          id: data.video_details.id,
          title: data.video_details.title,
          videoUrl: data.video_details.video_url,
          thumbnailUrl: data.video_details.thumbnail_url,
          viewCount: data.video_details.view_count,
          publishedAt: data.video_details.published_at,
          description: data.video_details.description,
          name: data.video_details.channel.name,
          profileImageUrl: data.video_details.channel.profile_image_url,
          subscriberCount: data.video_details.channel.subscriber_count,
        }
        this.setState({
          videodetails: updateddetails,
          apistatus: apiconstant.success,
        })
      } else {
        this.setState({apistatus: apiconstant.failure})
      }
    } catch {
      this.setState({apistatus: apiconstant.failure})
    }
  }

  onclickdislike = () => {
    this.setState(prevState => ({
      isDisliked: !prevState.isDisliked,
      isLiked: false,
    }))
  }

  onclicklike = () => {
    this.setState(prevState => ({
      isLiked: !prevState.isLiked,
      isDisliked: false,
    }))
  }

  onclicksaves = () => {
    this.setState(prevState => ({
      issave: !prevState.issave,
    }))
  }

  rendervideos = () => {
    const {apistatus} = this.state
    switch (apistatus) {
      case apiconstant.failure:
        return this.renderfailureview()
      case apiconstant.progress:
        return this.renderloadingview()
      case apiconstant.success:
        return this.rendersuccessview()
      default:
        return null
    }
  }

  rendersuccessview = () => {
    const {isDisliked, isLiked, videodetails} = this.state
    return (
      <Playvideo
        videodetails={videodetails}
        isDisliked={isDisliked}
        isLiked={isLiked}
        onclickdislike={this.onclickdislike}
        onclicklike={this.onclicklike}
        onclicksaves={this.onclicksaves}
      />
    )
  }

  onretry = () => {
    this.getdetailsofvideo()
  }

  renderfailureview = () => <Failureview onRetry={this.onretry} />

  renderloadingview = () => (
    <Loadercontainer data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" width={50} height={50} />
    </Loadercontainer>
  )

  render() {
    return (
      <Themeandvideocontext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const bgcolor = isDarkTheme ? 'black' : 'white'
          const textcolor = isDarkTheme ? 'white' : 'black'

          return (
            <Wholehomecontainer bgcolor={bgcolor} textcolor={textcolor}>
              <Header />
              <Navigationbarandhomevideos>
                <Navigationbar />
                <Videoanddescription>{this.rendervideos()}</Videoanddescription>
              </Navigationbarandhomevideos>
            </Wholehomecontainer>
          )
        }}
      </Themeandvideocontext.Consumer>
    )
  }
}

export default VideoItemdetails

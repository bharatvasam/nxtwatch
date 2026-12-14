import ReactPlayer from 'react-player'
import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {BiListPlus} from 'react-icons/bi'
import Themeandvideocontext from '../../Context/Themeandvideocontext'

import {
  Videodescriptioncontainer,
  Videonameandviewsbuttoncontainer,
  Videoname,
  Buttontext,
  Videoviewsandbuttoncontainer,
  Viewsandtime,
  Buttonscontainer,
  Videoiconanddescription,
  Iconanddetails,
  Iconimage,
  Channelname,
  Likebutton,
  Dislikebutton,
  Savebutton,
  Channelsubscribers,
  Channeldescription,
  Wholevideocontainer,
} from './stylecomponent'

const Playvideo = props => {
  const {videodetails, isDisliked, isLiked, onclickdislike, onclicklike} = props
  const {
    id,
    title,
    videoUrl,
    thumbnailUrl,
    viewCount,
    publishedAt,
    description,
    name,
    profileImageUrl,
    subscriberCount,
  } = videodetails
  const clikedlike = () => {
    onclicklike()
  }
  const clikeddislike = () => {
    onclickdislike()
  }
  return (
    <Themeandvideocontext.Consumer>
      {value => {
        const {isDarkTheme, savedVideos, addvideo} = value
        const bgcolor = isDarkTheme ? 'black' : 'white'
        const textcolor = isDarkTheme ? '#f9f9f9' : '#231f20'
        let issaved
        const index = savedVideos.findIndex(
          eachvideo => eachvideo.id === videodetails.id,
        )
        if (index === -1) {
          issaved = false
        } else {
          issaved = true
        }
        const onclicksave = () => {
          addvideo(videodetails)
        }
        const iconcolor = issaved ? '#2563eb' : textcolor
        return (
          <Wholevideocontainer>
            <ReactPlayer url={videoUrl} controls width="100%" />
            <Videodescriptioncontainer>
              <Videonameandviewsbuttoncontainer>
                <Videoname textcolor={textcolor}>{title}</Videoname>
                <Videoviewsandbuttoncontainer>
                  <Viewsandtime textcolor={textcolor}>
                    <p>{viewCount} Views</p>
                    <p>{publishedAt}</p>
                  </Viewsandtime>
                  <Buttonscontainer>
                    <Likebutton
                      type="button"
                      color={isLiked ? '#2563eb' : '#64748b'}
                      onClick={clikedlike}
                    >
                      <AiOutlineLike size={25} />
                      <Buttontext>Like</Buttontext>
                    </Likebutton>
                    <Dislikebutton
                      type="button"
                      color={isDisliked ? '#2563eb' : '#64748b'}
                      onClick={clikeddislike}
                    >
                      <AiOutlineDislike size={25} />
                      <Buttontext>DisLike</Buttontext>
                    </Dislikebutton>
                    <Savebutton
                      type="button"
                      color={issaved ? '#2563eb' : '#64748b'}
                      onClick={onclicksave}
                    >
                      <BiListPlus size={25} />
                      <Buttontext>{issaved ? 'Saved' : 'Save'}</Buttontext>
                    </Savebutton>
                  </Buttonscontainer>
                </Videoviewsandbuttoncontainer>
              </Videonameandviewsbuttoncontainer>
              <hr />
              <Videoiconanddescription>
                <Iconimage src={thumbnailUrl} alt={`${name} profile`} />
                <Iconanddetails>
                  <Channelname textcolor={textcolor}>{name}</Channelname>
                  <Channelsubscribers textcolor={textcolor}>
                    {subscriberCount}
                  </Channelsubscribers>
                  <Channeldescription>{description}</Channeldescription>
                </Iconanddetails>
              </Videoiconanddescription>
            </Videodescriptioncontainer>
          </Wholevideocontainer>
        )
      }}
    </Themeandvideocontext.Consumer>
  )
}

export default Playvideo

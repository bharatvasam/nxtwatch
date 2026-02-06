import Themeandvideocontext from '../../Context/Themeandvideocontext'

import {
  Failureheaddescription,
  Failureimage,
  Failureparadescription,
  Failureviewcontainer,
  Retrybutton,
} from './styledcomponents'

const Failureview = props => (
  <Themeandvideocontext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const bgcolor = isDarkTheme ? 'black' : 'white'
      const textcolor = isDarkTheme ? 'white' : 'black'
      const {onRetry} = props

      const getvideos = () => {
        onRetry()
      }

      return (
        <Failureviewcontainer bgcolor={bgcolor}>
          <Failureimage
            src={
              isDarkTheme
                ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
            }
            alt="failure view"
          />
          <Failureparadescription textcolor={textcolor}>
            Oops! Something Went Wrong
          </Failureparadescription>
          <Failureheaddescription textcolor={textcolor}>
            We are having some trouble to complete your request <br />
            Please try again
          </Failureheaddescription>
          <Retrybutton textcolor={textcolor} onClick={getvideos}>
            Retry
          </Retrybutton>
        </Failureviewcontainer>
      )
    }}
  </Themeandvideocontext.Consumer>
)

export default Failureview

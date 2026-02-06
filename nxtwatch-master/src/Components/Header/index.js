import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {BsMoon, BsBrightnessHigh} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'
import Popup from 'reactjs-popup'
import Themeandvideocontext from '../../Context/Themeandvideocontext'

import {
  Nvbarheader,
  Modalcontainer,
  Closebutton,
  Buttoncontainer,
  Confirmbutton,
  Profileimage,
  Logoutbutton,
  Modaldesc,
  Themebutton,
  Headerlogo,
  Actioncontainer,
} from './styledcomponents'

const Header = props => (
  <Themeandvideocontext.Consumer>
    {value => {
      const {isDarkTheme, toggletheme} = value
      const color = isDarkTheme ? '#ffffff' : '#00306e'
      const bgcolor = isDarkTheme ? '#231f20' : '#f1f5f9'
      const onChangeTheme = () => {
        toggletheme()
      }
      const onClickLogout = () => {
        const {history} = props
        Cookies.remove('jwt_token')
        history.replace('./login')
      }
      return (
        <Nvbarheader bgcolor={bgcolor}>
          <Link to="/">
            <Headerlogo
              src={
                isDarkTheme
                  ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
              }
              alt="website logo"
            />
          </Link>
          <Actioncontainer>
            <Themebutton
              type="button"
              data-testid="theme"
              onClick={onChangeTheme}
            >
              {isDarkTheme ? (
                <BsBrightnessHigh color="#ffffff" size={25} />
              ) : (
                <BsMoon size={25} />
              )}
            </Themebutton>
            <Profileimage
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
              alt="profile"
            />

            <Popup
              modal
              trigger={
                <Logoutbutton color={color} type="button">
                  Logout
                </Logoutbutton>
              }
              className="popup-content"
            >
              {close => (
                <Modalcontainer bgcolor={bgcolor}>
                  <Modaldesc color={color}>
                    Are you sure, you want to logout
                  </Modaldesc>
                  <Buttoncontainer>
                    <Closebutton
                      type="button"
                      data-testid="closeButton"
                      onClick={() => close()}
                    >
                      Cancel
                    </Closebutton>
                    <Confirmbutton type="button" onClick={onClickLogout}>
                      Confirm
                    </Confirmbutton>
                  </Buttoncontainer>
                </Modalcontainer>
              )}
            </Popup>
          </Actioncontainer>
        </Nvbarheader>
      )
    }}
  </Themeandvideocontext.Consumer>
)

export default withRouter(Header)

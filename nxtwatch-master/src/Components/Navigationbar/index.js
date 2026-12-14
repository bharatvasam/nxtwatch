import {Component} from 'react'
import {AiFillHome} from 'react-icons/ai'
import {SiYoutubegaming} from 'react-icons/si'
import {CgPlayListAdd} from 'react-icons/cg'

import {FaFire} from 'react-icons/fa'

import {
  NavbarContianer,
  Navlistcontainer,
  Navlink,
  Navlinkitem,
  Navtext,
  Contactheading,
  Contacticons,
  Contactinfo,
  Contactimage,
  Contactnote,
} from './styledcomponent'
import Themeandvideocontext from '../../Context/Themeandvideocontext'

class Navigationbar extends Component {
  renderTabItems = () => (
    <Themeandvideocontext.Consumer>
      {value => {
        const {isDarkTheme, changetab, activeTab} = value
        const textcolor = isDarkTheme ? '#ffffff' : '#00306e'
        const bgcolor = isDarkTheme ? '#231f20' : '#f1f5f9'
        const activetabbg = isDarkTheme ? '#475569' : '#cbd5e1'

        const onClickTabhome = () => {
          changetab('Home')
        }
        const onClickTabtrending = () => {
          changetab('Trending')
        }
        const onClickTabGaming = () => {
          changetab('Gaming')
        }
        const onClickTabsaved = () => {
          changetab('Saved')
        }
        return (
          <NavbarContianer bgcolor={bgcolor}>
            <Navlistcontainer type="none">
              <Navlink key="home-link" to="/">
                <Navlinkitem
                  key="home"
                  onClick={onClickTabhome}
                  style={{
                    backgroundColor:
                      activeTab === 'Home' ? activetabbg : 'none',
                  }}
                >
                  <AiFillHome
                    size={30}
                    color={activeTab === 'Home' ? '#ff0b37' : '#909090'}
                  />
                  <Navtext color={textcolor}>Home</Navtext>
                </Navlinkitem>
              </Navlink>
              <Navlink key="trending-link" to="/trending">
                <Navlinkitem
                  key="trending"
                  onClick={onClickTabtrending}
                  style={{
                    backgroundColor:
                      activeTab === 'Trending' ? activetabbg : 'none',
                  }}
                >
                  <FaFire
                    size={30}
                    color={activeTab === 'Trending' ? '#ff0b37' : '#909090'}
                  />
                  <Navtext color={textcolor}>Trending</Navtext>
                </Navlinkitem>
              </Navlink>
              <Navlink key="gaming-link" to="/gaming">
                <Navlinkitem
                  key="gaming"
                  onClick={onClickTabGaming}
                  style={{
                    backgroundColor:
                      activeTab === 'Gaming' ? activetabbg : 'none',
                  }}
                >
                  <SiYoutubegaming
                    size={30}
                    color={activeTab === 'Gaming' ? '#ff0b37' : '#909090'}
                  />
                  <Navtext color={textcolor}>Gaming</Navtext>
                </Navlinkitem>
              </Navlink>
              <Navlink key="saved-link" to="/saved-videos">
                <Navlinkitem
                  key="saved"
                  onClick={onClickTabsaved}
                  style={{
                    backgroundColor:
                      activeTab === 'Saved' ? activetabbg : 'none',
                  }}
                >
                  <CgPlayListAdd
                    size={30}
                    color={activeTab === 'Saved' ? '#ff0b37' : '#909090'}
                  />
                  <Navtext style={{color: textcolor}}>Saved Videos</Navtext>
                </Navlinkitem>
              </Navlink>
            </Navlistcontainer>
            <Contactinfo>
              <Contactheading style={{color: textcolor}}>
                CONTACT US
              </Contactheading>
              <Contacticons>
                <Contactimage
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                  alt="facebook logo"
                />
                <Contactimage
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                  alt=" twitter logo"
                />
                <Contactimage
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                  alt="linked in logo"
                />
              </Contacticons>
              <Contactnote style={{color: textcolor}}>
                Enjoy! Now to see your channels and recommendations!
              </Contactnote>
            </Contactinfo>
          </NavbarContianer>
        )
      }}
    </Themeandvideocontext.Consumer>
  )

  render() {
    return <>{this.renderTabItems()}</>
  }
}

export default Navigationbar

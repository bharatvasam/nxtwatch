import {Switch, Route, Redirect} from 'react-router-dom'
import './App.css'
import {Component} from 'react'
import ProtectedRoute from './Components/ProtectedRoute'
import LoginPage from './Components/LoginPage'
import Home from './Components/Home'
import Savedvideosview from './Components/Savedvideosview'
import VideoItemdetails from './Components/VideoItemdetails'
import Gamingview from './Components/Gamingview'
import Trendingview from './Components/Trendingview'
import Notfoundview from './Components/Notfoundview'

import Themeandvideocontext from './Context/Themeandvideocontext'

class App extends Component {
  state = {savedVideos: [], isDarkTheme: false, activeTab: 'Home'}

  changetab = tab => {
    this.setState({activeTab: tab})
  }

  toggletheme = () => {
    this.setState(prevState => ({isDarkTheme: !prevState.isDarkTheme}))
  }

  addvideo = video => {
    this.setState(prevState => {
      const index = prevState.savedVideos.findIndex(
        eachvideo => eachvideo.id === video.id,
      )
      if (index === -1) {
        return {savedVideos: [...prevState.savedVideos, video]}
      }
      return {
        savedVideos: prevState.savedVideos.filter(
          eachvideo => eachvideo.id !== video.id,
        ),
      }
    })
  }

  removevideo = id => {
    const {savedVideos} = this.state
    const updatedvideos = savedVideos.filter(eachvideo => eachvideo.id !== id)
    this.setState({savedVideos: updatedvideos})
  }

  render() {
    const {savedVideos, isDarkTheme, activeTab} = this.state
    return (
      <Themeandvideocontext.Provider
        value={{
          savedVideos,
          isDarkTheme,
          activeTab,
          toggletheme: this.toggletheme,
          addvideo: this.addvideo,
          removevideo: this.removevideo,
          changetab: this.changetab,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginPage} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={Trendingview} />
          <ProtectedRoute exact path="/gaming" component={Gamingview} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={VideoItemdetails}
          />
          <ProtectedRoute
            exact
            path="/saved-videos"
            component={Savedvideosview}
          />
          <ProtectedRoute exact path="/not-found" component={Notfoundview} />
          <Redirect to="/not-found" />
        </Switch>
      </Themeandvideocontext.Provider>
    )
  }
}

export default App

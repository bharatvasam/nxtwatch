import React from 'react'

const Themeandvideocontext = React.createContext({
  isDarkTheme: false,
  savedVideos: [],
  activeTab: 'Home',
  toggletheme: () => {},
  changetab: () => {},
  addvideo: () => {},
})

export default Themeandvideocontext

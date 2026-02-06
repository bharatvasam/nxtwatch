import './index.css'

import {Component} from 'react'

import Cookies from 'js-cookie'

import {Redirect} from 'react-router-dom'

class LoginPage extends Component {
  state = {
    username: '',
    password: '',
    issubmiterror: false,
    errormsg: '',
    showpassword: false,
  }

  onchangeusername = event => {
    this.setState({username: event.target.value})
  }

  onchangepassword = event => {
    this.setState({password: event.target.value})
  }

  onshowpassword = () => {
    this.setState(prevState => ({showpassword: !prevState.showpassword}))
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props
    this.setState({issubmiterror: false})

    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
      path: '/',
    })
    history.replace('/')
  }

  onSubmitFailure = errormsg => {
    this.setState({issubmiterror: true, errormsg})
  }

  submitForm = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userdetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userdetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {
      username,
      password,
      showpassword,
      issubmiterror,
      errormsg,
    } = this.state
    const inputtype = showpassword ? 'text' : 'password'
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="logincontainer">
        <div className="wholeformcontainer">
          <form onSubmit={this.submitForm}>
            <div className="imagecontainer">
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                className="logowidthandheight"
                alt="website logo"
              />
            </div>
            <div className="formcontainer">
              <label htmlFor="username" className="labelname">
                USERNAME
              </label>
              <input
                placeholder="Username"
                className="username"
                type="text"
                id="username"
                onChange={this.onchangeusername}
                value={username}
              />
              <label htmlFor="password" className="labelname">
                PASSWORD
              </label>
              <input
                type={inputtype}
                className="username"
                placeholder="Password"
                id="password"
                onChange={this.onchangepassword}
                value={password}
              />
              <div>
                <input
                  type="checkbox"
                  id="checkbox"
                  onChange={this.onshowpassword}
                />
                <label htmlFor="checkbox" className="showpasswordcolor">
                  Show Password
                </label>
              </div>
              <button className="loginbutton" type="submit">
                Login
              </button>
              {issubmiterror && (
                <p className="showpasswordcolor">*{errormsg}</p>
              )}
            </div>
          </form>
        </div>
      </div>
    )
  }
}

export default LoginPage

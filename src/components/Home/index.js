import {Component} from 'react'

import Loader from 'react-loader-spinner'

import Header from '../Header'
import Courses from '../Courses'

import './index.css'

const apiStatusConst = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  inProgress: 'IN PROGRESS',
  failure: 'FAILURE',
}

class Home extends Component {
  state = {courseList: [], apiStatus: apiStatusConst.initial}

  componentDidMount() {
    this.getCourses()
  }

  getCourses = async () => {
    this.setState({apiStatus: apiStatusConst.inProgress})
    const apiUrl = 'https://apis.ccbp.in/te/courses'
    const response = await fetch(apiUrl)
    if (response.ok === true) {
      const data = await response.json()
      const updatedCourse = data.courses.map(eachCou => ({
        id: eachCou.id,
        name: eachCou.name,
        logoUrl: eachCou.logo_url,
      }))
      this.setState({
        apiStatus: apiStatusConst.success,
        courseList: updatedCourse,
      })
    } else {
      this.setState({apiStatus: apiStatusConst.failure})
    }
  }

  retryBtn = () => {
    this.getCourses()
  }

  renderLoaderView = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="TailSpin" color="#00BFFF" width={50} height={50} />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/tech-era/failure-img.png"
        alt="failure view"
        className="img"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-info">
        We cannot seem to find the page you are looking for.
      </p>
      <button type="button" onClick={this.retryBtn} className="btn">
        Retry
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {courseList} = this.state
    return (
      <div className="success-view-container">
        <h1 className="heading">Courses</h1>
        <ul className="list">
          {courseList.map(eachCou => (
            <Courses key={eachCou.id} courseDetails={eachCou} />
          ))}
        </ul>
      </div>
    )
  }

  renderStateView = () => {
    const {apiStatus} = this.state
    console.log(apiStatus)
    switch (apiStatus) {
      case apiStatusConst.failure:
        return this.renderFailureView()
      case apiStatusConst.inProgress:
        return this.renderLoaderView()
      case apiStatusConst.success:
        return this.renderSuccessView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="app-container">
        <Header />
        {this.renderStateView()}
      </div>
    )
  }
}

export default Home

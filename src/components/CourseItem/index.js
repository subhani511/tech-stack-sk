import {Component} from 'react'
import Loader from 'react-loader-spinner'

import Header from '../Header'

import './index.css'

const apiStatusConstant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  inProgress: 'IN PROGRESS',
  failure: 'FAILURE',
}

class CourseItem extends Component {
  state = {courseData: [], curStatus: apiStatusConstant.initial}

  componentDidMount() {
    this.getCourseData()
  }

  getCourseData = async () => {
    this.setState({curStatus: apiStatusConstant.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const apiUrl = `https://apis.ccbp.in/te/courses/${id}`
    const response = await fetch(apiUrl)
    if (response.ok) {
      const data = await response.json()
      const updatedData = {
        id: data.course_details.id,
        name: data.course_details.name,
        imageUrl: data.course_details.image_url,
        description: data.course_details.description,
      }
      this.setState({
        curStatus: apiStatusConstant.success,
        courseData: updatedData,
      })
    } else {
      this.setState({curStatus: apiStatusConstant.failure})
    }
  }

  onClickRetryBtn = () => {
    this.getCourseData()
  }

  renderLoaderView = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="TailSpin" color="#4656a1" width={50} height={50} />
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
      <button type="button" onClick={this.onClickRetryBtn} className="btn">
        Retry
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {courseData} = this.state
    const {name, imageUrl, description} = courseData
    return (
      <div className="course-detail-card">
        <div className="course-detail-container">
          <img src={imageUrl} alt={name} className="course-detail-img" />
          <div className="course-detail-content">
            <h1 className="course-detail-name">{name}</h1>
            <p className="course-detail-info">{description}</p>
          </div>
        </div>
      </div>
    )
  }

  renderCourseView = () => {
    const {curStatus} = this.state
    switch (curStatus) {
      case apiStatusConstant.failure:
        return this.renderFailureView()
      case apiStatusConstant.inProgress:
        return this.renderLoaderView()
      case apiStatusConstant.success:
        return this.renderSuccessView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        {this.renderCourseView()}
      </>
    )
  }
}

export default CourseItem

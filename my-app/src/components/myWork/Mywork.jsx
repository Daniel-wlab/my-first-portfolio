import React from 'react'
import './Mywork.css'
import theme from '../../assets/theme.svg'
import mywork_data from '../../assets/mywork_data'
import arrow from '../../assets/arrow.svg'

const Mywork = () => {
  return (
    <div id='work'className='mywork'>
      <div className="mywork-title">
        <h1>My latest work</h1>
        <img src={theme} alt="This is a pattern" />
        
      </div>
      <div className="mywork-container">
        {mywork_data.map((work,index)=>{
          return <img key={index} src={work.w_img} alt=""/>
        })}
        </div>
        <div className="mywork-showmore">
          <p>Show more</p>
          <img src={arrow} alt="This is an arrow" />
        

      </div>

    </div>
  )
}

export default Mywork
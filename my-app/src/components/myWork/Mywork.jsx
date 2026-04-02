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
        {mywork_data.map((work, index) => {
          return (
            <article key={index} className="mywork-card">
              <a href={work.w_live} target="_blank" rel="noreferrer" aria-label={`Open ${work.w_name} live site`}>
                <img src={work.w_img} alt={work.w_name} loading="lazy" />
              </a>
              <div className="mywork-info">
                <h3>{work.w_name}</h3>
                <p>{work.w_desc}</p>
                <p className="mywork-stack">{work.w_stack.join(' • ')}</p>
                <div className="mywork-links">
                  <a href={work.w_live} target="_blank" rel="noreferrer">Live</a>
                  <a href={work.w_code} target="_blank" rel="noreferrer">Code</a>
                </div>
              </div>
            </article>
          )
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
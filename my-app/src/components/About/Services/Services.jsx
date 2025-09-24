import React from 'react'
import './Services.css'
import theme from '../../../assets/theme.svg'
import services_Data from '../../../assets/services_data'
import arrow from '../../../assets/arrow.svg'

const Services = () => {
  return (
    <div  id='services'className="services">
      <div className="services-title">
        <h1>My services</h1>
        <img src={theme} alt="Theme pattern" />
      </div>

      <div className="services-container">
        {services_Data.map((service, index) => {
          return (
            <div key={index} className="services-format">
              <h3>{service.s_no}</h3>
              <h2>{service.s_name}</h2>
              <p>{service.s_desc}</p>
              <div className="services-readmore">
                <p>Read more</p>
                <img src={arrow} alt="Arrow icon" />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Services

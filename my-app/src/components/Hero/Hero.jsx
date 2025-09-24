import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.svg'

const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img src={profile_img}alt="" />
        <h1>I’m Ian Gitau, a Frontend and Backend Developer from Kenya.  </h1>
        <p>I specialize in building responsive websites and applications using React.js, HTML, CSS, and MySQL.  </p>
        <div className="hero-action">
            <div  id='nav-contact'className="hero-connect">Connect with me</div>
            <div className="hero-resume">My resume</div>
        </div>

    </div>
  )
}

export default Hero
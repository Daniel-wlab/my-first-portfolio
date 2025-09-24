import React from 'react'
import './About.css'
import theme from '../../assets/theme.svg'
import profile_img from '../../assets/about_profile.svg'

const About = () => {
  return (
    <div id='about-me' className='about'>
        <div className="about-title">
            <h1>About me</h1>
            <img src={theme} alt="" /> 
        </div>
        <div className="about-section">
            <div className="about-left">
                <img src={profile_img} alt="" /> 
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>Hi, I’m Ian Gitau, a passionate Software Engineer and Junior Full Stack Developer from Nairobi, Kenya. I enjoy turning ideas into functional, responsive, and visually appealing web applications. My skills include React.js, HTML, CSS, JavaScript, MySQL, and Python.</p>
                    <p>As a student, I’ve already built projects like responsive dashboards, community portals, and personal applications that show my ability to solve problems with code. Beyond technical skills, I’m deeply interested in entrepreneurship and love exploring how technology can create real-world impact.</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>Frontend: HTML, CSS, JavaScript, React.js <hr style={{width:"50%"}}></hr> </p></div>
                    <div className="about-skill"><p>Backend: Python, MySQL<hr style={{width:"70%"}}></hr> </p></div>
                    <div className="about-skill"><p> Tools: Git, GitHub, Ubuntu, NPM<hr style={{width:"60%"}}></hr> </p></div>
                    <div className="about-skill"><p>Currently learning: Advanced Python, Java, and building REST APIs.<hr style={{width:"50%"}}></hr> </p></div>
 
                </div>
            </div>
        </div>
        <div className="about-achievements">
  <div className="achievement">
    <h1>10+</h1>
    <p>PROJECTS COMPLETED</p>
  </div>
  
   <div className="achievement">
    <h1>5+</h1>
    <p>TECHNOLOGIES MASTERED</p>
  </div>
  
  <div className="achievement">
    <h1>1</h1>
    <p>AI MODEL TRADING  BOT TRAINED & DEPLOYED</p>
  </div>
  
  <div className="achievement">
    <h1>∞</h1>
    <p>CONTINUOUS LEARNING & GROWTH</p>
  </div>
</div>

        </div>

    
  )
}

export default About
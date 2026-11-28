import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.jpeg'
import profile_img from '../../assets/profile_img.jpeg'
const About = () => {
  return (
    <div id='about' className='about'>
      <div className="about-title">
<h1>About me</h1>
<img src={theme_pattern} alt="" />
</div>
<div className="about-sections">
    <div className="about-left">
        <img src={profile_img} alt="" />
    </div>
    <div className="about-right">
        <div className="about-para">
            <p>I am a passionate and dedicated CSE student with a strong interest in technology and problem-solving. I enjoy learning new skills, working on academic projects and exploring new ideas.</p>
            <p> I am continuously developing my technical and professional skills through my academic journey and practical experiences.</p>    
        </div>
        <div className="about-skills">
            <div className="about-skill"><p>HTML & CSS</p><hr style={ {width:"30%"}}/></div>
             <div className="about-skill"><p>React JS</p><hr style={ {width:"28%"}}/></div>
              <div className="about-skill"><p>JavaScript</p><hr style={ {width:"35%"}}/></div>
               <div className="about-skill"><p>Java</p><hr style={ {width:"50%"}}/></div>
        </div>
    </div>
</div>
<div
 className="about-achievements">
    <div 
    className="about-achievement">
        <h1>2+</h1>
        <p>ACADEMIC PROJECTS</p>
    </div>
    <hr />
    <div
     className="about-achievement">
        <h1>2</h1>
        <p>ACADEMIC SCHOLARSHIPS</p>
    </div>
    <hr />
    <div 
     className="about-achievement">
        <h1>3rd</h1>
        <p>YEAR CSE STUDENT</p>
    </div>
</div>
</div>
  )
}
export default About

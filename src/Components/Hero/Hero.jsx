import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.jpeg'
import contactPdf from '../../assets/contact.pdf'
import cvPdf from '../../assets/Arpita_CV.pdf'

const Hero = () => {
  return (
    <div id='home'className='hero'>
      <img src={profile_img} alt="Logo"/> 
      <h1><span>Arpita Bhadra Trisha</span></h1>
      <p> CSE Student | Aspiring Web Developer | Currently learning HTML, CSS, JavaScript & React and building projects</p>
      <div className="hero-action">
        <a href={contactPdf} download className="hero-connect">
          Contact Information
        </a>
        <a href={cvPdf} download className="hero-CV">
          My CV
        </a>
      </div>
    </div>
  )
}

export default Hero
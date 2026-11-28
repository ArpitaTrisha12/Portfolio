import React from 'react'
import './Contact.css'
import { FaEnvelope, FaLinkedin, FaInstagram, FaGithub, FaFacebook } from 'react-icons/fa'

const Contact = () => {
  return (
    <div id='contact' className="contact" >
      <h1>Contact Me☎️</h1>

      <div className="contact-icons">

        <a href="mailto:arpitabhadratrisha@gmail.com">
          <FaEnvelope />
        </a>

        <a href="https://www.linkedin.com/in/arpita-bhadra-trisha-14bb68326" target="_blank">
          <FaLinkedin />
        </a>

        <a href="https://www.instagram.com/_aaaarpitaaa_?stkn=MWFsZG0zYjFqam1jbg==" target="_blank">
          <FaInstagram />
        </a>

        <a href="https://github.com/ArpitaTrisha12" target="_blank">
          <FaGithub />
        </a>

        <a href="https://www.facebook.com/share/1DGMtpi2Jh/" target="_blank">
          <FaFacebook />
        </a>

      </div>
    </div>
  )
}

export default Contact
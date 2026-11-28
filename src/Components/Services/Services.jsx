import React, { useEffect, useRef, useState } from 'react'
import './Services.css'
import Services_Data from '../../assets/services_data'

const Services = () => {

    const servicesRef = useRef(null)
    const [isVisible, setIsVisible] = useState(false)
    useEffect(() => {/*code run*/
        const observer = new IntersectionObserver( /*detector hoye kaj kore*/
            ([entry]) => {
                setIsVisible(entry.isIntersecting)
},
{
threshold: 0.2})
 if (servicesRef.current) {/*services part observe korbe*/
            observer.observe(servicesRef.current)} 
return () => {/*observe off hbe*/
            if (servicesRef.current) {
                observer.unobserve(servicesRef.current) } }}, [])
return (
<div id='services'
            className={`services ${isVisible ? 'services-active' : ''}`}
            ref={servicesRef} >
<div className="services-title">
<h1>My Services💻</h1>
</div>
 <div className="services-container">
{Services_Data.map((service, index) => {
 return <div
 key={index}
className='services-format' ><h3>{service.s_no}</h3>
<h2>{service.s_name}</h2>
<p>{service.s_desc}</p>
<div className="services-readmore">
<p>Read More → </p>
</div>
 </div>
})}
</div>
 </div>)
}

export default Services
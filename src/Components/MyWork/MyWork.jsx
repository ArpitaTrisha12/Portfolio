import React from 'react'
import'./MyWork.css'
import mywork_data from '../../assets/mywork_data'
const MyWork = () => {
  return (
    <div id='projects' className='mywork'>
        <div className="mywork-title">
            <h1>Projects</h1>
        </div>
      <div className="mywork-container">
       {mywork_data.map((work,index)=> {
    return (  /* boxcard for each to give pic and name */
        <div className="work-item" key={index}>   
            <img src={work.w_img} alt={work.w_name} />
            <p>{work.w_name}</p>
        </div>
    )
})}
      </div>
      <div className="mywork-showmore">
        <p>Show More</p>
        <span>→</span>
      </div>
      
    </div>
  )
}

export default MyWork

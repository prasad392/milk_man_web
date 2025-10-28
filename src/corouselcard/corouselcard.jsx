import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faCircleCheck,faStar} from '@fortawesome/free-solid-svg-icons'
import './corouselcard.css'
function Corouselcard({head4,para,place_time}) {
  return (
    <>
      <div className="trustpilot_coros">
        <div className="star_ver">
          <div className="stars_only">
            <h5><FontAwesomeIcon icon={faStar} />
            <FontAwesomeIcon icon={faStar} />
            <FontAwesomeIcon icon={faStar} />
            <FontAwesomeIcon icon={faStar} />
            <FontAwesomeIcon icon={faStar} /></h5>
          </div>
          <div className="verify">
            <FontAwesomeIcon icon={faCircleCheck} /> Verified
          </div>
        </div>
        <div className="head_coros">
            <p style={{fontWeight:600}}>{head4}</p>
            <p>{para}</p>
        </div>
        <div className="place_date">
          <p>{place_time}</p>
        </div>
      </div>
    </>
  )
}

export default Corouselcard

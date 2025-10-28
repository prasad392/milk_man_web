import React from 'react'
import './banner.css'
import bottle_happy from '../../../assets/cheering-bottle1.webp'
import wheel_cheet from '../../../assets/wheelie-bin.webp'
function Banner() {
    return (
        <>
        <div className="banner">
            <div className="bottle_haps">
                <div className="bottle_img">
                    <img src={bottle_happy} alt="" />
                </div>
                <div className="bottle_info">
                    <h1>140,362,278</h1>
                    <p>Plastic bottles prevented from polluting our planet*</p>
                </div>
            </div>
            <div className="wheel">
                <div className="wheel_img">
                    <img src={wheel_cheet} alt="" />
                </div>
                <div className="wheel_info">
                    <h1>329,044</h1>
                    <p>Wheelie bins of plastic erased from existence</p>
                </div>
            </div>
        </div>
        </>
    )
}

export default Banner

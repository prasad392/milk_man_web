import React from 'react'
import './sustainable_info.css'
import sustain_vedio from '../../../assets/MM_Doorstep_4.3.webm'
function Sustainable_info() {
    return (
        <>
        <div className="sustain_rel">
            <div className="sustain_info">
                <h3>A sustainable relationship</h3>
                <p>At Modern Milkman, we take pride in working directly with independent farmers and suppliers, fostering a transparent and fair relationship with everyone in our supply chain. We believe that by doing the right thing, we not only help our partners thrive but also secure a sustainable future for our community. By connecting our partners with our customers, we provide high-quality, ethically sourced products, straight to the home.</p>
            </div>
            <div className="sustain_vd">
                <video controls src={sustain_vedio}/>
            </div>
        </div>
        </>
    )
}

export default Sustainable_info

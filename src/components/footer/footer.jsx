import React from 'react'
import './footer.css'
import Only_navbar from '../dynamicnav/only_navbar'
import { footer_menu, footer_menu_hep, menuItems } from '../../data/mockData'
import google_play from '../../assets/footer_img/google_play.png'
import apple from '../../assets/footer_img/apple1.png'
import facebook from '../../assets/footer_img/facebook.png'
import insta from '../../assets/footer_img/insta.png'
import tiktok from '../../assets/footer_img/tiktok101.png'
import award1 from '../../assets/footer_img/award1.webp'
import award2 from '../../assets/footer_img/award2.webp'
import award3 from '../../assets/footer_img/award3.webp'
import award4 from '../../assets/footer_img/award4.webp'

function Footer() {
    return (
        <>
            <div className="footer_base">
                <div className="footer_items">
                    <div className="our_company">
                        <p>Our Company</p>
                        {
                            footer_menu.map((item,index)=>(
                               <div key={index}>
                                 <Only_navbar href={item.href} label={item.label}/>
                               </div>
                            ))
                        }
                    </div>
                    <div className="help_center">
                        <p>Help Center</p>
                        {
                            footer_menu_hep.map((item,index)=>(
                                <div key={index}>
                                    <Only_navbar href={item.href} label={item.label}/>
                                </div>
                            ))
                        }
                    </div>
                    <div className="download_app">
                        <p>Download Our App</p>
                        <img src={google_play} alt="" />
                        <img src={apple} alt="" />
                    </div>
                    <div className="social_media">
                        <p>Follow us (and your dreams)</p>
                        <img src={facebook} alt="" />
                        <img src={insta} alt="" />
                        <img src={tiktok} alt="" />
                    </div>
                </div>
                <hr />
                <div className="footer_awards">
                    <div className="foot_img">
                        <img src={award1} alt="" />
                        <img src={award2} alt="" />
                        <img src={award3} alt="" />
                        <img src={award4} alt="" />
                    </div>
                    <div className="copy_rit">
                        <p>&copy;2025 The Modern Milkman</p>
                        <p>* More info on our fight against un-necessary packaging and food waste can be found in our Glass Bottle Life Cycle Analysis.</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer

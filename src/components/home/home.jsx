import React, { useRef } from 'react'
import './home.css'
import home_img from '../../assets/home_img.png'
import wave from '../../assets/home-image-uk-wave.svg';

import bottles from '../../assets/bottles.webp'
import phone from '../../assets/how_it_online.webp'
import delivery from '../../assets/delivery-details.webp'
import Customcards from '../../customCards/customcards';
import { corousel_data, foodItems } from '../../data/mockData';
import CustomButton from '../../customButton/customButton';
import { Link } from 'react-router-dom';
import Banner from '../header/banner/banner';
import How_it_works from '../header/how_it_works/how_it_works';
import wave2 from '../../assets/homepage-wave-2.webp'
import wave3 from '../../assets/homepage-wave-3.webp'
import wave4 from '../../assets/homepage-wave-4.webp'
import Sustainable_info from '../header/sustainable_information/sustainable_info';
import cus1 from'../../assets/customer/374565952_693352332821300_8183586375014218439_n.avif'
import cus2 from '../../assets/customer/382048178_700986805391186_2517151207329517311_n.avif'
import cus3 from '../../assets/customer/430253032_18217899205279425_1932566385190684123_n.avif'
import cus4 from '../../assets/customer/432130114_18221134531279425_43446289602570458_n.avif'
import cus5 from '../../assets/customer/435261348_18221728585279425_7217418971757920356_n.avif'
import cus6 from '../../assets/customer/447815585_18038721022920368_419326823013176629_n.avif'

import trust_pilot from '../../assets/customer/trustpilot-logo.svg'
import Corouselcard from '../../corouselcard/corouselcard';
import milk_pours from '../../assets/customer/homepage-bottom-banner.avif'

function Home() {
    return (
        <>
        <div className="container">
           <div className="home_img">
                <div className="img1">
                    <img src={home_img} alt="" />
                </div>
                <div className="wave">
                    <img src={wave} alt="" />
                </div>
           </div>
           <div className="free_milk">
            <p>Free £15 milk hut for new customers when you spend £10 (limited time only). Happy Smiley</p>
           </div>
            <div className="milkround">
                <h1>JOIN YOUR LOCAL</h1>
                <h1>MILKROUND</h1>
                <p>No hassle. No unnecessary waste. No problem!</p>
                <div className="postcode">
                    <div>
                        <label htmlFor="">Check we deliver to you</label>
                        <div className="input_join">
                            <input type="number" placeholder='Enter Postcode'/>
                            <button type='button'>Join</button>
                        </div>
                    </div>
                    <div className="great_star">
                        <h5>Great ⭐⭐⭐⭐⭐</h5>
                    </div>
                </div>
            </div>
            <div className="key_points">
                <div className="bottle">
                    <img src={bottles} alt="" />
                    <p>Sustainable essentials</p>
                </div>
                <div className="phone">
                    <img src={phone} alt="" />
                    <p>Fuss free & flexible</p>
                </div>
                <div className="delivery">
                    <img src={delivery} alt="" />
                    <p>Delivered by 7.30am</p>
                </div>
            </div>
            <div className="pack_food">
                <h1>Fresh ways to reduce packaging & food waste</h1>
            </div>
            <div className="deliver_info">
                <p>We deliver fresh milk, groceries and household products straight to your doorstep. Order what you need, when you need it, without the unnecessary waste.</p>
            </div>
        </div>
        <div className="food_Items">
            {
                foodItems.map((item,index)=>(
                    <div className="cards" key={index}>
                        <Customcards foodImg={item.foodImg} foodName={item.foodName}/>
                    </div>
                ))
            }
        </div>
        <div className="view_pro_btn">
            <Link to={'/products'}><CustomButton  className={'view_button'} title={'View Products'} backcolor={'info'} size={'lg'}/></Link>
        </div>
        <div className="banner_com">
            <Banner/>
        </div>
        <div className="how_it_works">
            <How_it_works/>
        </div>
        <div className="join_btn">
            <Link to={'/register'}><CustomButton  className={'join_our_btn'} title={'Join our milkround'} backcolor={'info'} size={'lg'}/></Link>
        </div>
        <div className="wave2">
            <img src={wave2} alt="" />
        </div>
        <div className="sustainable_relation">
            <Sustainable_info/>
        </div>
        <div className="wave3">
            <img src={wave3} alt="" />
        </div>
        <div className="customers_lv">
            <div className="custo_head">
                <h1>Our customers love us</h1>
            </div>
            <div className="custo_para">
                <p>We love you too! - Follow us on Instagram @MODERNMILKMAN_</p>
            </div>
            <div className="custo_images">
                <img src={cus1} alt="" />
                <img src={cus2} alt="" />
                <img src={cus3} alt="" />
                <img src={cus4} alt="" />
                <img src={cus5} alt="" />
                <img src={cus6} alt="" />
            </div>
            <div className="trust_pilot_img">
                <img src={trust_pilot} alt="" />
            </div>
            <div className="corouserl_cards">
                {
                    corousel_data.map((item,index)=>(
                        <Corouselcard key={index} head4={item.head4} para={item.para} place_time={item.place_time}/>
                    ))
                }
            </div>
            <div className="rating-text">
                <p>Rated 3.9/5 based on 37,619 reviews. Showing our 5 star reviews.</p>
                <img src={trust_pilot} alt="" />
            </div>
            <div className="pours_imgs">
                <div className="home_page_pours">
                    <img src={milk_pours} alt="" />
                </div>
                <div className="wave4">
                    <img src={wave4} alt="" />
                </div>
            </div>
        </div>
        <div className="reapeat_order">
            <div className="repeat_head">
                <h1>REPEAT ORDERING IS FLEXIBLE</h1>
            </div>
            <div className="repeat_para">
                <p>Find out if we deliver to your neighbourhood.</p>
            </div>
        </div>
        <div className="start_btn">
            <Link to={'/register'}><CustomButton  className={'join_our_btn'} title={'Get Started'} backcolor={'info'} size={'lg'}/></Link>
        </div>

        </>
    )
}
export default Home

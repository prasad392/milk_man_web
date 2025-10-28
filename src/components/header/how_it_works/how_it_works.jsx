import React from 'react'
import './how_it_works.css'
import  Weekly_essentials from '../../../assets/Weekly_essentials.avif'
import Delivery_van from '../../../assets/Delivery_van.avif'
import Return_and_reuse from '../../../assets/Return_and_reuse.avif'
function How_it_works() {
    return (
        <>
        <div className="how_it_works_page">
            <div className="work_heading">
                <h1>HOW IT WORKS</h1>
            </div>
            <div className="works_container">
                <div className="farm_fresh">
                    <img src={Weekly_essentials} alt="" />
                    <h4>Order farm-fresh essentials, until 8pm</h4>
                    <p>Add essentials as repeat weekly orders and use one-time orders to grab extras. Make changes until 8pm before delivery days.</p>
                </div>
                <div className="delivery_dates">
                    <img src={Delivery_van} alt="" />
                    <h4>Select up to three delivery days</h4>
                    <p>We deliver by 7.30am up to three times a week. Heading off on hols? Pause deliveries anytime.</p>
                </div>
                <div className="return_reuse">
                    <img src={Return_and_reuse} alt="" />
                    <h4>Return your empties, reduce waste</h4>
                    <p>Rinse your empty glass bottles and leave them on your doorstep for us to clean and reuse.</p>
                </div>
            </div>
        </div>
        </>
    )
}

export default How_it_works

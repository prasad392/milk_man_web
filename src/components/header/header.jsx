import React from 'react'
import logo from '../../assets/milk_bottle.png'

import '../../components/header/header.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faMagnifyingGlass,faCartShopping,faUser} from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
function Header() {
    return (
        <>
        <div className="header_cont fixed-top">
            <div className="logo">
                <Link to={'/'}><img src={logo} alt="" /></Link>
            </div>
            <div className="input_search">
                <div className="search_icon">
                    <FontAwesomeIcon icon={faMagnifyingGlass} />
                </div>
                <input type="search" placeholder='Search Item'/>
            </div>
            <div className="cart_sign">
                <div className="cart_page" ><FontAwesomeIcon icon={faCartShopping} size='lg'/></div>
                <div className="sign_page"><FontAwesomeIcon icon={faUser} size='lg'/></div>
            </div>
        </div>
        </>
    )
}

export default Header

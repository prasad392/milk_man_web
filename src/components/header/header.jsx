import React, { useState } from 'react'
import logo from '../../assets/milk_bottle.png'

import '../../components/header/header.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faMagnifyingGlass,faCartShopping,faUser} from '@fortawesome/free-solid-svg-icons'
import { Link, useNavigate } from 'react-router-dom'
import { main_products_items } from '../../data/productsdata'

function Header() {
    const navigation = useNavigate()
    const [searchTerm, setSearchTerm] = useState('');
    const [filterData,setFilterData] = useState([]);
    const handleChange =(e)=>{
        setSearchTerm(e)
        const res = main_products_items.filter((item)=>(item.label.toLowerCase().includes(e.toLowerCase())))
        setFilterData(res);
    }
    const handleItemclick=(label)=>{
        setSearchTerm('');
        setFilterData([]);
        navigation(`/products/${label}`)
    }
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
                <input type="search" placeholder='Search Item' 
                value={searchTerm}
                onChange={(e)=>handleChange(e.target.value)}
                />
                {
                    filterData.length>0 && (
                        <div className="search_dropdown">
                            {
                                filterData.map((item,index)=>(
                                    <div to={`/products/${item.label}`} key={index}  className='dropdown_item' onClick={()=>handleItemclick(item.label)}>
                                        <img src={item.img} alt="" />
                                        <div>
                                            <p>{item.label}</p>
                                            <span>{item.cost}</span>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    )
                }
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

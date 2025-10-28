
import React from 'react'
import { Nav } from 'react-bootstrap'
import { menuItems } from '../../data/mockData'
import { NavLink } from 'react-router-dom'
import './dynamicnav.css'
function Dynamicnav() {
    // console.log('navbat');
    return (
        <Nav className='flex-row custom-menu fixed-top'>
            {
                menuItems.map((item,index)=>(
                    <Nav.Link
                    as={NavLink}
                    to={item.href}
                    key={index}
                    className={({isActive})=>
                        `${isActive ? 'active' : ''}`
                    }
                    style={{padding:'0.5rem 1rem'}}
                    >
                    <span>{item.label}</span>
                    </Nav.Link>
                ))
            }
        </Nav>
    )
}

export default Dynamicnav

import React from 'react'
import { Nav } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'
import './only_navbar.css'
function Only_navbar({href,label}) {
    return (
        <>
            <Nav className='foooter_menu'>
                <Nav.Link
                as={NavLink}
                to={href}>
                    <span>{label}</span>
                </Nav.Link>
            </Nav>
        </>
    )
}

export default Only_navbar

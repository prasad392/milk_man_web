import React from 'react'
import { Button } from 'react-bootstrap'

function CustomButton({title,backcolor,size,className}) {
    return (
        <>
        <Button 
        className={className} 
        title={title} 
        variant={backcolor} 
        size={size}
        >  
        {title}
        </Button>
        </>
    )
}

export default CustomButton

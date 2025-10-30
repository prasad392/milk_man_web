import React, { useEffect } from 'react';
import './products.css';

import { Link, useNavigate, useParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faGreaterThan} from '@fortawesome/free-solid-svg-icons';

import { categories_Data, main_products_items, products_categories } from '../../data/productsdata';
import Productcard from '../../customCards/productcard';

function Products() {
    const navigate = useNavigate()
    const handleClick =(item)=>{
        window.scrollTo({ top: 0, behavior: 'smooth' });
        navigate(`/products/${item.label}`)
    }
    
    const { catLabel } = useParams();
    const selectedCategory = products_categories.find(c => c.label === catLabel);
    const catData = selectedCategory && categories_Data.find(c => (c.className === selectedCategory.label))
    
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [catLabel]);

    return (
        <>
            <div className="products_all">
                <div className="products_header">
                   <div className="pro_header">
                            <div className='main_home_pro'>
                                <Link to="/" style={{ color: '#3e3e3e', textDecoration: 'none', fontWeight: 600 }}>Home</Link>
                                <FontAwesomeIcon icon={faGreaterThan} size="sm" />
                                <Link to="/products" style={{ color: '#3e3e3e', textDecoration: 'none', fontWeight: 600 }}>Products</Link>
                                {selectedCategory && (
                                <>
                                    <FontAwesomeIcon icon={faGreaterThan} size="sm" />
                                    <span style={{ color: '#3e3e3e', textDecoration: 'none', fontWeight: 600 }}>{selectedCategory.label}</span>
                                </>
                                )}
                            </div>
                    </div>
                </div>
                <div className="products_page">
                    <div className="category_theme">
                        <div className="category">
                            <h4>Category</h4>
                            <div className="pro_menu">
                                {
                                    products_categories.map((item,index)=>(
                                        <div className="pro_menu_item" key={index}>
                                            <img src={item.img} alt="" onClick={()=>handleClick(item)}/> 
                                            <p>{item.label}</p>
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                    <div className="main_products">
                        <div className="header_con">
                            {
                                selectedCategory && catData
                                    ? <>
                                        <h3>{catData.header}</h3>
                                        <p>{catData.para}</p>
                                    </>
                                    : <>
                                        <h3>Our Products</h3>
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur rerum provident iure quos, accusamus quo ea minima. Omnis iusto natus quasi distinctio veritatis, voluptatum praesentium debitis, vero nulla nisi impedit!</p>
                                    </>
                            }
                        </div>
                        <div className="fil_recom">
                            <div className="filter">
                                <p>Filter</p>
                            </div>
                            <div className="recommend">
                                <p>Recommended</p>
                            </div>
                        </div>
                        <div className="pro_items">
                            {
                                selectedCategory && catData
                                    ? catData.images.map((item, index) => (
                                        <div key={index}>
                                            <Productcard proImg={item.img} proName={item.label} proCost={item.cost} />
                                        </div>
                                    ))
                                    : main_products_items.map((item, index) => (
                                        <div key={index}>
                                            <Productcard proImg={item.img} proName={item.label} proCost={item.cost} />
                                        </div>
                                    ))
                            }
                        </div>
                                            <div className="final_pro">
                            <h3>You've viewed 203 products</h3>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Products

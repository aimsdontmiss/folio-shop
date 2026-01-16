import React, { useContext, useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ListProduct from '../components/product/ListProduct';
import '../static/css/pages.css'; 
import StoreContext from '../context/StoreContext';
import CartContext from '../context/CartContext';
import { useNavigate } from 'react-router';

  

const CatPage = () => {
        
    let {productCat} = useContext(StoreContext);

    return (
        <>
            <div className='main'>
                <Container>
                    <Row>
                    {productCat.map((product) => (
                        <Col lg={1} className='col-lg-4'>
                            <ListProduct key={product.id} product={product} />
                        </Col>
                    ))}
                    </Row>
                </Container>
            </div>
        </>
    )
}

export default CatPage; 



import React, { useContext } from 'react';
import PagesHeader from '../../components/header/pagesHeader';
import { ProductsContext } from '../../context/productContext';
import ShopCart from './shopCart';

import './ShopPage.scss';

const ShopPage = () => {
    const { products } = useContext(ProductsContext);

    return (
        <div className='ShopPage'>
            <div className='container'>
                <PagesHeader
                    PagesWrapperHeading="Shop"
                    PagesWrapperCurrentPageLink="/shop"
                    PagesWrapperCurrentPageText="Shop"
                />
                <div className='row_custom'>
                    {products.map((product) => {
                        return (
                            <ShopCart
                                key={product.id}
                                product={product}
                            />
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default ShopPage

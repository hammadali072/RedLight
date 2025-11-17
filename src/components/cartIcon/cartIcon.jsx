import React, { useContext } from 'react';
import ShoppingBagLineIcon from 'remixicon-react/ShoppingBagLineIcon';

import { CartContext } from '../../context/cartContext';

import './cartIcon.scss';

const CartIcon = () => {
    const { cartCount } = useContext(CartContext);

    return (
        <div className='cart_icon_container'>
            <ShoppingBagLineIcon className="shopping_icon" />
            <span className='item_count'>{cartCount}</span>
        </div>
    );
}

export default CartIcon;

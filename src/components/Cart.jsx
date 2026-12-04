import React, { useContext } from 'react'
import Modal from './Modal'
import { CartContext } from '../store/CartContext'
import { currencyFormatter } from '../util/formatting';
import Button from './Button';
import { UserProgressContext } from '../store/UserProgressContext';

export default function Cart() {
    const { items } = useContext(CartContext);
    const { progress } = useContext(UserProgressContext);
    const cartTotal = items.reduce((totalPrice, item) => {
        return totalPrice + item.quantity * item.price;

    }, 0)
    return (
        <Modal className='cart' open={progress === 'cart'}>
            <h2>Your Cart</h2>
            <ul>
                {
                    items.map((item) => (
                        <li key={item.id}>{item.name} - {item.quantity} </li>
                    ))
                }
            </ul>
            <p className='cart-total'>{currencyFormatter.format(cartTotal)}</p>
            <p className='modal-actions'>
                <Button textOnly={true}>Close</Button>
                <Button textOnly={false}>Go to Checkout</Button>
            </p>
        </Modal>
    )
}

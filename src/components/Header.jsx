import React, { useContext } from 'react'
import logo from '../assets/logo.jpg'
import Button from './Button'
import { CartContext } from '../store/CartContext'
import { UserProgressContext } from '../store/UserProgressContext';

export default function Header() {
    const { items } = useContext(CartContext);
    const { showCart } = useContext(UserProgressContext);

    const totalCartItems = items.reduce((totalItem, item) => {
        return totalItem + item.quantity;
    }, 0);

    function handleShowCart() {
        showCart();
    }
    return (
        <header id='main-header'>
            <div id='title'>
                <img src={logo} alt="logo" />
                <h1>Mealio</h1>
            </div>
            <nav>
                <Button textOnly={true} onClick={handleShowCart}>
                    Cart ({totalCartItems})
                </Button>
            </nav>
        </header>
    )
}

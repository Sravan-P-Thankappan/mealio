import React from 'react'
import logo from '../assets/logo.jpg'
import Button from './Button'

export default function Header() {
    return (
        <header id='main-header'>
            <div id='title'>
                <img src={logo} alt="logo" />
                <h1>Melio</h1>
            </div>
            <nav>
                <Button textOnly={true}>
                    Cart (0)
                </Button>
            </nav>
        </header>
    )
}

import React, { useState } from 'react';
import Styles from './Header.module.css';
import { NavLink } from 'react-router-dom';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => (setIsOpen(!isOpen))

    return (
        <header className={Styles.Header}>
            <div className={Styles.headerContainer}>
                <h2 className={Styles.logo}>Logo</h2>

                <nav className={Styles.links}>
                    <ul>
                        <li><NavLink to="/">Home</NavLink></li>
                        <li><NavLink to="/AboutMe">About Me</NavLink></li>
                        <li><NavLink to="/Contact">Contact</NavLink></li>
                    </ul>

                    <div className={`${Styles.burger} ${isOpen ? Styles.active : ''}`} onClick={toggleMenu}>
                        <div className={Styles.item}></div>
                        <div className={Styles.item}></div>
                        <div className={Styles.item}></div>
                    </div>
                </nav>
            </div>

            <nav className={`${Styles.navBar} ${isOpen ? Styles.active : ''}`}>
                <ul>
                    <li><NavLink onClick={toggleMenu} to="/">Home</NavLink></li>
                    <li><NavLink onClick={toggleMenu} to="/AboutMe">About Me</NavLink></li>
                    <li><NavLink onClick={toggleMenu} to="/Contact">Contact</NavLink></li>
                </ul>
            </nav>
        </header>
    )
}

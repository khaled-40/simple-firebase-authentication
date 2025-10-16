import React from 'react';
import { NavLink } from 'react-router';

const Header = () => {
    return (
        <div>
            {/* <h2>This is header section</h2> */}
            <nav>
                <NavLink to={'/home'}>Home</NavLink>
                <NavLink to={'/login'}>Sign In</NavLink>
            </nav>
        </div>
    );
};

export default Header;
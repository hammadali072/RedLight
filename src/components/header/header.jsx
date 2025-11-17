import React, { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import { ResponsiveNavigationData, NavigationItems, SocialIcons } from '../../Data';
import Menu4FillIcon from 'remixicon-react/Menu4FillIcon';
import ArrowDownSLineIcon from 'remixicon-react/ArrowDownSLineIcon';
import CloseFillIcon from 'remixicon-react/CloseFillIcon';

import Offcanvas from 'react-bootstrap/Offcanvas';
import Accordion from 'react-bootstrap/Accordion';
import ThemeBtn from '../themeBtn/themeBtn';
import CartIcon from '../cartIcon/cartIcon';

import brandLogo from '../../assets/brand logo.webp'

import './header.scss';

const Header = () => {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <Fragment>
            <header className='header'>
                <div className='container'>
                    <div className='header_wrapper'>
                        <div className='logo_main'>
                            <Link className='logo_otr' to='/'>
                                <img className='logo' src={brandLogo} alt='Brand LOGO' />
                            </Link>
                        </div>
                        <nav className='nav_otr'>
                            <ul className='menu_ul'>
                                {NavigationItems.map((item) => (
                                    <li className='menu_li' key={item.id}>
                                        <Link className='menu_linkk heading-m' to={item.link}>
                                            <span>{item.name}</span>
                                            {item.id > 4 && <item.icon className="icon" />}
                                        </Link>
                                        {item.PagesInnerLinks && item.PagesInnerLinks.length > 0 && (
                                            <div className="dropdown_otr">
                                                <ul className="dropdown_ul">
                                                    {item.PagesInnerLinks.map((innerItem) => (
                                                        <li className="dropdown_li" key={innerItem.id}>
                                                            <Link className='dropdown_linkk heading-s' to={innerItem.link}>
                                                                <span>{innerItem.name}</span>
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>
                        <div className='action_main'>
                            <Link className='cart_main' to='/checkout'>
                                <CartIcon />
                            </Link>
                            <Link className='action_otr' to='/contact-us'>
                                <ThemeBtn
                                    ButtonClass='header_btn'
                                    ButtonText='Contact Us'
                                />
                            </Link>
                            <div className='menu_icon_otr' onClick={handleShow}>
                                <Menu4FillIcon className="icon" />
                            </div>
                        </div>
                    </div>
                </div>
            </header>
            <Offcanvas show={show} onHide={handleClose}>
                <Offcanvas.Header>
                    <Link className='logo_otr'>
                        <img className='logo' src={brandLogo} alt='Brand Logo' />
                    </Link>
                    <div className='close_icon_otr' onClick={handleClose}>
                        <CloseFillIcon className="icon" />
                    </div>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    <nav className='nav_otr'>
                        <ul className='menu_ul'>
                            {ResponsiveNavigationData.map((item) => (
                                <li className='menu_li' key={item.id}>
                                    {!item.isDropdown ? (
                                        <Link className='menu_linkk heading-m' to={item.link}>
                                            <span>{item.name}</span>
                                        </Link>
                                    ) : (
                                        <Accordion>
                                            <Accordion.Item eventKey={item.id.toString()}>
                                                <Accordion.Header>
                                                    <span className='text heading-m'>{item.name}</span>
                                                    <ArrowDownSLineIcon className="arrow" />
                                                </Accordion.Header>
                                                <Accordion.Body>
                                                    <ul className='dropdown_ul'>
                                                        {item.dropdownItems.map((dropdownItem) => (
                                                            <li className='dropdown_li' key={dropdownItem.id}>
                                                                <Link className='dropdown_linkk heading-s' to={dropdownItem.link}>
                                                                    <span>{dropdownItem.name}</span>
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </Accordion.Body>
                                            </Accordion.Item>
                                        </Accordion>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className='social_otr'>
                        <ul className='social_ul'>
                            {SocialIcons.map((icon) => (
                                <li className='social_li' key={icon.id}>
                                    <Link className='social_a' to='/'>
                                        <icon.icon className='social_icon' />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className='action_otr'>
                        <Link className='action_inr'>
                            <ThemeBtn
                                ButtonClass='contact_btn header_btn'
                                ButtonText='Contact Us'
                            />
                        </Link>
                    </div>
                </Offcanvas.Body>
            </Offcanvas>
        </Fragment>
    )
}

export default Header

import React from 'react'
import { CaretDownIcon } from '@phosphor-icons/react';
import Accordion from 'react-bootstrap/Accordion';

import './faqSec.scss';

function FaqCart(props) {
    return (
        <div className='Faq_accordion_otr'>
            <Accordion.Item className='Accordion_item' eventKey={props.KeyNum}>
                <div className='Accordion_header_body'>
                    <Accordion.Header>{props.FaqCartHeading} <CaretDownIcon size={24} weight='bold' /></Accordion.Header>
                    <Accordion.Body>
                        {props.FAQCartDesc}
                    </Accordion.Body>
                </div>
            </Accordion.Item>
        </div>
    )
}

export default FaqCart

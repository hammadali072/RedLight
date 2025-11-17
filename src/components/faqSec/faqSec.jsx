import React from 'react';

import { FaqSectionData } from '../../Data';
import Accordion from 'react-bootstrap/Accordion';
import FaqCart from './faqCart';

import faqImage from '../../assets/faq-section-img.webp';

import './faqSec.scss';

const FaqSec = () => {
    return (
        <section className='FaqSection'>
            <div className='container'>
                <div className='row row_custom'>
                    <div className='col-lg-6 col_img_otr'>
                        <div className='col_img_inr'>
                            <img className='img' src={faqImage} alt='img' />
                        </div>
                    </div>
                    <div className='col-lg-6 col_faq_otr'>
                        <div className='col_faq_inr'>
                            <h2 className='heading heading-h2'>General Questions Frequently Asked Questions?</h2>
                            {FaqSectionData.map((data) => (
                                <Accordion key={data.id} defaultActiveKey="0">
                                    <FaqCart
                                        KeyNum={data.KeyNum}
                                        FaqCartNumber={data.FaqCartNumber}
                                        FaqCartHeading={data.FaqCartHeading}
                                        FAQCartDesc={data.FAQCartDesc}
                                    />
                                </Accordion>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FaqSec;

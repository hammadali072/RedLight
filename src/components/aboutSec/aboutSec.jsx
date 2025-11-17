import React from 'react';

import { AboutListData } from '../../Data';
import ThemeBtn from '../themeBtn/themeBtn';
import ShieldStarFillIcon from 'remixicon-react/ShieldStarFillIcon';

import img from '../../assets/about-section-img.webp'

import './aboutSec.scss';

const AboutSec = () => {
    return (
        <div className='About'>
            <div className='container'>
                <div className='row_custom_otr'>
                    <div className='row row_custom'>
                        <div className='col-lg-6 col_content_otr'>
                            <div className='col_content_inr'>
                                <h2 className='heading heading-h2'>24/7 Cyber Security Operation Center</h2>
                                <p className='desc heading-m'>
                                    Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commodoligula egetmassa.
                                </p>
                                <ul className='list_ul'>
                                    {AboutListData.map(item => (
                                        <li key={item.id} className='list_li'>
                                            <div className='icon_otr'>
                                                {item.iconClass === 'ri-shield-star-fill' && <ShieldStarFillIcon className="icon" />}
                                            </div>
                                            <p className='list_text heading-xs'>{item.text}</p>
                                        </li>
                                    ))}
                                </ul>
                                <div className='action_main'>
                                    <div className='action_otr'>
                                        <ThemeBtn
                                            ButtonClass='primary_btn'
                                            ButtonText='Order Sercices'
                                        />
                                    </div>
                                    <div className='action_otr'>
                                        <ThemeBtn
                                            ButtonClass='border_btn'
                                            ButtonText='Free Quote'
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='col-lg-6 col_img_otr'>
                            <div className='col_img_inr'>
                                <img className='img' src={img} alt='img' />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AboutSec
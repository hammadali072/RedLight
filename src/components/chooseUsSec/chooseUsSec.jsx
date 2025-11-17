import React from 'react';

import HeaderInner from '../header/headerInner';
import { ChooseUsSectionData } from '../../Data';
import ChooseUsSecCart from './chooseUsSecCart';

import positionImage from '../../assets/chooseUs-position-img.webp'

import './chooseUsSec.scss';

const ChooseUsSec = () => {
    return (
        <section className='ChooseUsSection'>
            <div className='container'>
                <HeaderInner
                    HeaderWrapperHeading="Why Choose Us"
                    HeaderWrapperDescription="Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commodo ligula eget dolorenean massa."
                />
                <div className='row row_custom'>
                    {ChooseUsSectionData.map((data) => {
                        return (
                            <ChooseUsSecCart
                                key={data.id}
                                ChooseUsCartClass='col-lg-4 col-md-6'
                                ChooseUsCartIcon={data.ChooseUsCartIcon}
                                ChooseUsCartHeading={data.ChooseUsCartHeading}
                                ChooseUsCartDescription={data.ChooseUsCartDescription}
                            />
                        )
                    })}
                </div>
            </div>
            <img className='pos_img' src={positionImage} alt='Postion img' />
        </section>
    )
}

export default ChooseUsSec

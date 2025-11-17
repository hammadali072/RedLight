import React from 'react';
import { WhatWeOfferSectionData } from '../../Data';

import CompanySec from '../../components/companySec/companySec';
import AboutSec from '../../components/aboutSec/aboutSec';
import ChooseUsSecCart from '../../components/chooseUsSec/chooseUsSecCart';
import PagesHeader from '../../components/header/pagesHeader';

import './servicesPage.scss';

const ServicesPage = () => {
    return (
        <>
            <section className='ServicePage'>
                <div className='container'>
                    <PagesHeader
                        PagesWrapperHeading="Our Services"
                        PagesWrapperDescription="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusm tempor incididunt ut labore et dolore magna aliqua."
                        PagesWrapperCurrentPageLink='/services'
                        PagesWrapperCurrentPageText="Our Services"
                    />
                    <div className='row row_custom'>
                        {WhatWeOfferSectionData.map((data) => {
                            return (
                                <ChooseUsSecCart
                                    key={data.id}
                                    ChooseUsCartClass='col-lg-6 col-md-6'
                                    ChooseUsCartIcon={data.ChooseUsCartIcon}
                                    ChooseUsCartHeading={data.ChooseUsCartHeading}
                                    ChooseUsCartDescription={data.ChooseUsCartDescription}
                                />
                            )
                        })}
                    </div>
                </div>
            </section>
            <CompanySec />
            <AboutSec />
        </>
    )
}

export default ServicesPage

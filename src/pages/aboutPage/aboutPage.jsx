import React from 'react';
import ChooseUsSec from '../../components/chooseUsSec/chooseUsSec';
import CyberSecurityProviderSec from '../../components/cyberSecurityProviderSec/cyberSecurityProviderSec';
import TeamSec from '../../components/teamSec/teamSec';
import AboutSec from '../../components/aboutSec/aboutSec';
import PagesHeader from '../../components/header/pagesHeader';
import TestimonialSec from '../../components/testimonialSec/testimonialSec';

import './aboutPage.scss';

const AboutPage = () => {
    return (
        <>
            <section className='AboutPage'>
                <div className='container'>
                    <PagesHeader
                        PagesWrapperHeading="About Us"
                        PagesWrapperDescription="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusm tempor incididunt ut labore et dolore magna aliqua."
                        PagesWrapperCurrentPageLink='/about'
                        PagesWrapperCurrentPageText="About Us"
                    />
                    <AboutSec />
                </div>
            </section>
            <ChooseUsSec />
            <CyberSecurityProviderSec />
            <TestimonialSec />
            <TeamSec />
        </>
    )
}

export default AboutPage;

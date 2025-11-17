import React from 'react';
import ChooseUsSec from '../../components/chooseUsSec/chooseUsSec';
import CompanySec from '../../components/companySec/companySec';
import CyberSecurityProviderSec from '../../components/cyberSecurityProviderSec/cyberSecurityProviderSec';
import CyberSecuritySolutionSec from '../../components/cyberSecuritySolutionSec/cyberSecuritySolutionSec';
import WhatWeOfferSec from '../../components/whatWeOfferSec/whatWeOfferSec';
import BlogSec from '../../components/blogSec/blogSec';
import TeamSec from '../../components/teamSec/teamSec';
import HeroSec from '../../components/heroSec/heroSec';
import PricingSec from '../../components/pricingSec/pricingSec';
import FaqSec from '../../components/faqSec/faqSec';


const LandingPage = () => {
    return (
        <>
            <HeroSec />
            <CompanySec />
            <ChooseUsSec />
            <CyberSecurityProviderSec />
            <CyberSecuritySolutionSec />
            <WhatWeOfferSec />
            <FaqSec />
            <PricingSec />
            <TeamSec />
            <BlogSec />
        </>
    )
}

export default LandingPage

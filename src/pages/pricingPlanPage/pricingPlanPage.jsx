import React from 'react';
import { PricingSectionData } from '../../Data';

import FaqSec from '../../components/faqSec/faqSec';
import CompanySec from '../../components/companySec/companySec';
import PagesHeader from '../../components/header/pagesHeader';
import PricingCart from '../../components/pricingSec/pricingCart';

import './pricingPlanPage.scss';

const PricingPlanPage = () => {
    return (
        <>
            <section className='PricingPage'>
                <div className='container'>
                    <PagesHeader
                        PagesWrapperHeading="Plan and Pricing"
                        PagesWrapperDescription="Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusm tempor incididunt ut labore et dolore magna aliqua."
                        PagesWrapperCurrentPageLink='/pricing'
                        PagesWrapperCurrentPageText="Plan and Pricing"
                    />
                    <div className='row row_custom'>
                        {PricingSectionData.map((data) => {
                            return (
                                <PricingCart
                                    key={data.id}
                                    PricingCartClass='col-lg-4 col-md-6'
                                    PricingCartIcon={data.PricingCartIcon}
                                    PricingCartPricingLevel={data.PricingCartPricingLevel}
                                    PricingCartPricingRate={data.PricingCartPricingRate}
                                    PricingCartPricingRateMonth={data.PricingCartPricingRateMonth}
                                    PricingCartText1={data.PricingCartText1}
                                    PricingCartText2={data.PricingCartText2}
                                    PricingCartText3={data.PricingCartText3}
                                    PricingCartText4={data.PricingCartText4}
                                    PricingCartText5={data.PricingCartText5}
                                    PricingCartText6={data.PricingCartText6}
                                />
                            )
                        })}
                    </div>
                </div>
            </section>
            <CompanySec />
            <FaqSec />
        </>
    )
}

export default PricingPlanPage

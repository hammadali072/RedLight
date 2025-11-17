import React from 'react';

import HeaderInner from '../header/headerInner';
import { BlogSectionData } from '../../Data';
import BlogSecCart from './BlogSecCart';

import './blogSec.scss';

const BlogSec = () => {
    return (
        <section className='BlogSection'>
            <div className='container'>
                <HeaderInner
                    HeaderWrapperHeading="Latest News & Blog"
                    HeaderWrapperDescription="Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commodo ligula eget dolorenean massa."
                />
                <div className='row row_custom'>
                    {BlogSectionData.map((data) => {
                        return (
                            <BlogSecCart
                                key={data.id}
                                BlogSectionCartClass='col-lg-4 col-md-6'
                                BlogSectionCartImage={data.BlogSectionCartImage}
                                BlogSectionCartHeading={data.BlogSectionCartHeading}
                                BlogSectionCartDescription={data.BlogSectionCartDescription}
                            />
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default BlogSec

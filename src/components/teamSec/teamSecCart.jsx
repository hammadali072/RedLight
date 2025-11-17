import React from 'react';
import { Link } from 'react-router-dom';
import InstagramLineIcon from 'remixicon-react/InstagramLineIcon';
import FacebookFillIcon from 'remixicon-react/FacebookFillIcon';
import TwitterFillIcon from 'remixicon-react/TwitterFillIcon';
import './teamSec.scss';

function TeamSectionCart(props) {
    return (
        <div className={`col_teamCart_otr ${props.TeamSectionCartCLass}`}>
            <div className='col_teamCart_inr'>
                <Link className='img_otr'>
                    <img className='img' src={props.TeamSectionCartImage} alt='Creator' />
                </Link>
                <div className='content_otr'>
                    <Link className='heading heading-h4'>{props.TeamSectionCartCreatorName}</Link>
                    <p className='text heading-s'>{props.TeamSectionCartProfession}</p>
                    <p className='desc heading-s'>{props.TeamSectionCartDescription}</p>
                    <ul className="social_ul">
                        {props.TeamCart_Instagram && (
                            <li className="social_li">
                                <Link className="social_linkk" to={props.TeamCart_Instagram}>
                                    <InstagramLineIcon className="social_icon" />
                                </Link>
                            </li>
                        )}
                        {props.TeamCart_Facebook && (
                            <li className="social_li">
                                <Link className="social_linkk" to={props.TeamCart_Facebook}>
                                    <FacebookFillIcon className="social_icon" />
                                </Link>
                            </li>
                        )}
                        {props.TeamCart_Twitter && (
                            <li className="social_li">
                                <Link className="social_linkk" to={props.TeamCart_Twitter}>
                                    <TwitterFillIcon className="social_icon" />
                                </Link>
                            </li>
                        )}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default TeamSectionCart

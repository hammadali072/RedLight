import companiesLogo1 from './assets/companies-logo1.webp';
import companiesLogo2 from './assets/companies-logo2.webp';
import companiesLogo3 from './assets/companies-logo3.webp';
import companiesLogo4 from './assets/companies-logo4.webp';
import companiesLogo5 from './assets/companies-logo5.webp';
import companiesLogo6 from './assets/companies-logo6.webp';
import chooseUsIcon1 from './assets/chooseUs-icon1.webp';
import chooseUsIcon2 from './assets/chooseUs-icon2.webp';
import chooseUsIcon3 from './assets/chooseUs-icon3.webp';
import cyberSectionIcon1 from './assets/cyber-section-icon1.webp';
import cyberSectionIcon2 from './assets/cyber-section-icon2.webp';
import cyberSectionIcon3 from './assets/cyber-section-icon3.webp';
import cyberSectionIcon4 from './assets/cyber-section-icon4.webp';
import whatWeOfferIcon1 from './assets/what-we-offer-section-icon1.webp';
import whatWeOfferIcon2 from './assets/what-we-offer-section-icon2.webp';
import whatWeOfferIcon3 from './assets/what-we-offer-section-icon3.webp';
import whatWeOfferIcon4 from './assets/what-we-offer-section-icon4.webp';
import whatWeOfferIcon5 from './assets/what-we-offer-section-icon5.webp';
import pricingPlanIcon1 from './assets/pricing-plan-icon1.webp';
import pricingPlanIcon2 from './assets/pricing-plan-icon2.webp';
import pricingPlanIcon3 from './assets/pricing-plan-icon3.webp';
import teamImg1 from './assets/team-img1.webp';
import teamImg2 from './assets/team-img2.webp';
import teamImg3 from './assets/team-img3.webp';
import teamImg4 from './assets/team-img4.webp';
import teamImg5 from './assets/team-img5.webp';
import teamImg6 from './assets/team-img6.webp';
import blogImg1 from './assets/blog-img1.webp';
import blogImg2 from './assets/blog-img2.webp';
import blogImg3 from './assets/blog-img3.webp';
import shopImg1 from './assets/shop-img1.webp';
import shopImg2 from './assets/shop-img2.webp';
import shopImg3 from './assets/shop-img3.webp';
import shopImg4 from './assets/shop-img4.webp';
import shopImg5 from './assets/shop-img5.webp';
import shopImg6 from './assets/shop-img6.webp';
import shopImg7 from './assets/shop-img7.webp';
import shopImg8 from './assets/shop-img8.webp';
import testimonialImg1 from './assets/testimonial-img1.webp';
import ArrowDownSFillIcon from 'remixicon-react/ArrowDownSFillIcon';
import ArrowRightSFillIcon from 'remixicon-react/ArrowRightSFillIcon';
import FacebookFillIcon from 'remixicon-react/FacebookFillIcon';
import InstagramLineIcon from 'remixicon-react/InstagramLineIcon';
import TwitterFillIcon from 'remixicon-react/TwitterFillIcon';
import LinkedinFillIcon from 'remixicon-react/LinkedinFillIcon';
import MapPinFillIcon from 'remixicon-react/MapPinFillIcon';
import PhoneFillIcon from 'remixicon-react/PhoneFillIcon';
import MailFillIcon from 'remixicon-react/MailFillIcon';

export const ResponsiveNavigationData = [
    { id: 1, name: 'Home', link: '/', },
    { id: 2, name: 'About', link: '/about', },
    { id: 3, name: 'Services', link: '/services', },
    { id: 4, name: 'Pricing', link: '/pricing', },
    {
        id: 5,
        name: 'Pages',
        isDropdown: true,
        dropdownItems: [
            { id: 1, name: 'Team', link: '/team' },
            { id: 2, name: 'Faq', link: '/faq' },
            { id: 3, name: 'Testimonials', link: '/testimonials' },
            { id: 4, name: 'Shop', link: '/shop' },
            { id: 5, name: 'Blog', link: '/blog' },
        ],
    },
];


export const NavigationItems = [
    { id: 1, name: 'Home', link: '/' },
    { id: 2, name: 'About', link: '/about' },
    { id: 3, name: 'Services', link: '/services' },
    { id: 4, name: 'Pricing', link: '/pricing' },
    {
        id: 5,
        name: 'Pages',
        icon: ArrowDownSFillIcon,
        PagesInnerLinks: [
            { id: 5.1, name: 'Team', link: '/team' },
            { id: 5.2, name: 'Faq', link: '/faq' },
            { id: 5.3, name: 'Testimonials', link: '/testimonials' },
            { id: 5.4, name: 'Shop', link: '/shop' },
            { id: 5.5, name: 'Blog', link: '/blog' },
        ]
    },
];

export const HeroSectionCartData = [
    {
        id: 1,
        HeroSectionCartTitle: "VIRTUAL EVENTS",
        HeroSectionCartDescription: "Cum sociis natoque penatibus et magnisd is parturient montes nasc.",
        HeroSectionCartDate: "December 18, 2023",
    },
    {
        id: 2,
        HeroSectionCartTitle: "NEW REPORT",
        HeroSectionCartDescription: "Cum sociis natoque penatibus et magnisd is parturient montes nasc.",
        HeroSectionCartDate: "December 18, 2023",
    },
    {
        id: 3,
        HeroSectionCartTitle: "EXPERT PANEL",
        HeroSectionCartDescription: "Cum sociis natoque penatibus et magnisd is parturient montes nasc.",
        HeroSectionCartDate: "December 18, 2023",
    },
];

export const CompanySectionData = [
    {
        id: 1,
        logoImage: companiesLogo1,
        companyTitle: 'Craft Company LOGO',
    },
    {
        id: 2,
        logoImage: companiesLogo2,
        companyTitle: 'Minimum Company LOGO',
    },
    {
        id: 3,
        logoImage: companiesLogo3,
        companyTitle: 'Hype Company LOGO',
    },
    {
        id: 4,
        logoImage: companiesLogo4,
        companyTitle: 'Power XR2 Modules Company LOGO',
    },
    {
        id: 5,
        logoImage: companiesLogo5,
        companyTitle: 'Company LOGO',
    },
    {
        id: 6,
        logoImage: companiesLogo6,
        companyTitle: 'Hyper Best Company LOGO',
    },
];

export const ChooseUsSectionData = [
    {
        id: 1,
        ChooseUsCartIcon: chooseUsIcon1,
        ChooseUsCartHeading: "Security Services",
        ChooseUsCartDescription: "Integer tincidunt Cras dapibus bivamus ele mentum semper nisienean vulputate eleife nd tellusenean",
    },
    {
        id: 2,
        ChooseUsCartIcon: chooseUsIcon2,
        ChooseUsCartHeading: "Data Privacy",
        ChooseUsCartDescription: "Lorem ipsum dolor sit ametconsectetuer dipiscing elitaenean commodo ligula eget dolor aenean massa",
    },
    {
        id: 3,
        ChooseUsCartIcon: chooseUsIcon3,
        ChooseUsCartHeading: "Industry Certified",
        ChooseUsCartDescription: "Integer tincidunt Cras dapibus bivamus ele mentum semper nisienean vulputate eleife nd tellusenean",
    },
];

export const CyberSecurityProviderSectionStateCartData = [
    {
        id: 1,
        CyberSecuritySectionStateCartIcon: cyberSectionIcon1,
        CyberSecuritySectionStateCartHeading: "3,325+",
        CyberSecuritySectionStateCartText: "Global Projects",
    },
    {
        id: 2,
        CyberSecuritySectionStateCartIcon: cyberSectionIcon2,
        CyberSecuritySectionStateCartHeading: "4,579+",
        CyberSecuritySectionStateCartText: "Clients Protect",
    },
    {
        id: 3,
        CyberSecuritySectionStateCartIcon: cyberSectionIcon3,
        CyberSecuritySectionStateCartHeading: "100%",
        CyberSecuritySectionStateCartText: "Service Guarantee",
    },
    {
        id: 4,
        CyberSecuritySectionStateCartIcon: cyberSectionIcon4,
        CyberSecuritySectionStateCartHeading: "7845+",
        CyberSecuritySectionStateCartText: "Experts Team",
    },
];

export const WhatWeOfferSectionData = [
    {
        id: 1,
        ChooseUsCartIcon: whatWeOfferIcon1,
        ChooseUsCartHeading: "Threat Intelligence",
        ChooseUsCartDescription: "Integer tincidunt Cras dapibus bivamus ele mentum semper nisienean vulputate eleife nd tellusenean",
    },
    {
        id: 2,
        ChooseUsCartIcon: whatWeOfferIcon2,
        ChooseUsCartHeading: "Security Assessment",
        ChooseUsCartDescription: "Integer tincidunt Cras dapibus bivamus ele mentum semper nisienean vulputate eleife nd tellusenean",
    },
    {
        id: 3,
        ChooseUsCartIcon: whatWeOfferIcon3,
        ChooseUsCartHeading: "Compromise Assessment",
        ChooseUsCartDescription: "Integer tincidunt Cras dapibus bivamus ele mentum semper nisienean vulputate eleife nd tellusenean",
    },
    {
        id: 4,
        ChooseUsCartIcon: whatWeOfferIcon4,
        ChooseUsCartHeading: "Incident Response",
        ChooseUsCartDescription: "Integer tincidunt Cras dapibus bivamus ele mentum semper nisienean vulputate eleife nd tellusenean",
    },
    {
        id: 5,
        ChooseUsCartIcon: whatWeOfferIcon5,
        ChooseUsCartHeading: "CLoud Security",
        ChooseUsCartDescription: "Integer tincidunt Cras dapibus bivamus ele mentum semper nisienean vulputate eleife nd tellusenean",
    },
    {
        id: 6,
        ChooseUsCartIcon: chooseUsIcon1,
        ChooseUsCartHeading: "Security Training",
        ChooseUsCartDescription: "Integer tincidunt Cras dapibus bivamus ele mentum semper nisienean vulputate eleife nd tellusenean",
    },
];

export const FaqSectionData = [
    {
        id: 1,
        KeyNum: "0",
        FaqCartHeading: "How Can I Safely Browse The Internet?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
    {
        id: 2,
        KeyNum: "1",
        FaqCartHeading: "How Does Secuvant's Co-managed Security  Model Work?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
    {
        id: 3,
        KeyNum: "2",
        FaqCartHeading: "What Type Frequency Of Alerts And Notifications  Will Receive?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
    {
        id: 4,
        KeyNum: "3",
        FaqCartHeading: "How Is Our Data Stored And Protected And For  How Long?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
];

export const PricingSectionData = [
    {
        id: 1,
        PricingCartIcon: pricingPlanIcon1,
        PricingCartPricingLevel: "Beginner",
        PricingCartPricingRate: "Free",
        PricingCartPricingRateMonth: "/Month",
        PricingCartText1: "30 Days Product Testing",
        PricingCartText2: "Upgrade Anytime Protection",
        PricingCartText3: "500 Malware Removal",
        PricingCartText4: "24/7 Live Assistance",
        PricingCartText5: "Scan Every 12 Hrs",
        PricingCartText6: "Configure Software One-time",
    },
    {
        id: 2,
        PricingCartIcon: pricingPlanIcon2,
        PricingCartPricingLevel: "Business",
        PricingCartPricingRate: "$39.99",
        PricingCartPricingRateMonth: "/Month",
        PricingCartText1: "40 Days Product Testing",
        PricingCartText2: "Upgrade Anytime Protection",
        PricingCartText3: "1000 Malware Removal",
        PricingCartText4: "24/7 Live Assistance",
        PricingCartText5: "Scan Every 13 Hrs",
        PricingCartText6: "Configure Software One-time",
    },
    {
        id: 3,
        PricingCartIcon: pricingPlanIcon3,
        PricingCartPricingLevel: "Exclusive",
        PricingCartPricingRate: "$47.85",
        PricingCartPricingRateMonth: "/Month",
        PricingCartText1: "50 Days Product Testing",
        PricingCartText2: "Upgrade Anytime Protection",
        PricingCartText3: "Unlimited Malware Removal",
        PricingCartText4: "24/7 Live Assistance",
        PricingCartText5: "Scan Every 14 Hrs",
        PricingCartText6: "Configure Software One-time",
    },
];

export const TeamSectionData = [
    {
        id: 1,
        TeamSectionCartImage: teamImg1,
        TeamSectionCartCreatorName: "Eric T. Parker",
        TeamSectionCartProfession: "Network Security",
        TeamSectionCartDescription: "Lonec pede justo, fringilla vel, aliquet nec vulputate eget arcu.",
        TeamCart_Instagram: "/",
        TeamCart_Facebook: "/",
        TeamCart_Twitter: "/",
    },
    {
        id: 2,
        TeamSectionCartImage: teamImg2,
        TeamSectionCartCreatorName: "Shira Rubinoff",
        TeamSectionCartProfession: "Security Executive",
        TeamSectionCartDescription: "Lonec pede justo, fringilla vel, aliquet nec vulputate eget arcu.",
        TeamCart_Instagram: "/",
        TeamCart_Facebook: "/",
        TeamCart_Twitter: "/",
    },
    {
        id: 3,
        TeamSectionCartImage: teamImg3,
        TeamSectionCartCreatorName: "Steve Morgan",
        TeamSectionCartProfession: "Security Technologist",
        TeamSectionCartDescription: "Lonec pede justo, fringilla vel, aliquet nec vulputate eget arcu.",
        TeamCart_Instagram: "/",
        TeamCart_Facebook: "/",
        TeamCart_Twitter: "/",
    },
];

export const BlogSectionData = [
    {
        id: 1,
        BlogSectionCartImage: blogImg1,
        BlogSectionCartHeading: "Protect Your Workplace From Cyber Attacks",
        BlogSectionCartDescription: "In an era where technology plays a central role in business operations, the threat of cyber attacks ",
    },
    {
        id: 2,
        BlogSectionCartImage: blogImg2,
        BlogSectionCartHeading: "The Security Risks Of  Changing Package Owners",
        BlogSectionCartDescription: "In the dynamic landscape of software development, collaboration and code-sharing are common practice",
    },
    {
        id: 3,
        BlogSectionCartImage: blogImg3,
        BlogSectionCartHeading: "Avoid Mistakes In Social  Media Posts",
        BlogSectionCartDescription: "Social media has become an integral part of our daily lives, providing a platform for individuals an",
    },
];

export const SocialIcons = [
    {
        id: 1,
        icon: FacebookFillIcon,
    },
    {
        id: 2,
        icon: InstagramLineIcon,
    },
    {
        id: 3,
        icon: TwitterFillIcon,
    },
    {
        id: 4,
        icon: LinkedinFillIcon,
    },
];

export const FooterNavigationData = [
    {
        id: 1,
        className: 'col-lg-3 col-md-6 col-sm-6',
        heading: 'Services',
        NavigationItems: [
            { id: 1.1, icon: ArrowRightSFillIcon, name: 'Security Training', link: '/services' },
            { id: 1.2, icon: ArrowRightSFillIcon, name: 'Cloud Security', link: '/services' },
            { id: 1.3, icon: ArrowRightSFillIcon, name: 'Secure Managed IT', link: '/services' },
            { id: 1.4, icon: ArrowRightSFillIcon, name: 'Data Privacy', link: '/services' },
            { id: 1.5, icon: ArrowRightSFillIcon, name: 'Industry Certified', link: '/services' },
            { id: 1.6, icon: ArrowRightSFillIcon, name: 'Threat Intelligence', link: '/services' },
        ]
    },
    {
        id: 2,
        className: 'col-lg-2 col-md-6 col-sm-6',
        heading: 'Support',
        NavigationItems: [
            { id: 2.1, icon: ArrowRightSFillIcon, name: 'Support', link: '/' },
            { id: 2.2, icon: ArrowRightSFillIcon, name: 'Contact Us', link: '/contact-us' },
            { id: 2.3, icon: ArrowRightSFillIcon, name: 'Knowledge Base', link: '/' },
            { id: 2.4, icon: ArrowRightSFillIcon, name: 'About Us', link: '/about' },
            { id: 2.5, icon: ArrowRightSFillIcon, name: 'FAQ', link: '/faq' },
            { id: 2.6, icon: ArrowRightSFillIcon, name: 'Partnerships', link: '/pricing' },
        ]
    },
];

export const FooterContactData = [
    {
        id: 1,
        heading: 'Email:',
        text: 'hammadali.cse123@gmail.com',
        link: 'mailto:hammadali.cse123@gmail.com',
    },
    {
        id: 2,
        heading: 'Phone:',
        text: '0317-4030299',
        link: 'tel:03174030299',
    },
    {
        id: 3,
        heading: 'Address:',
        text: 'King Street Melbourne, 3000, Australia',
        link: null,
    },
];

export const ShopPageData = [
    {
        id: "1",
        ShopCartImage: shopImg1,
        ShopCartHeading: "Data Center Rack Space",
        // ShopCartPrice: "",
        ShopCartDiscountPrice: 25.25,
    },
    {
        id: "2",
        ShopCartImage: shopImg2,
        ShopCartHeading: "Hardware Firewall Appliance",
        // ShopCartPrice: "",
        ShopCartDiscountPrice: 235.25,
    },
    {
        id: "3",
        ShopCartImage: shopImg3,
        ShopCartHeading: "KVM Over IP Console",
        // ShopCartPrice: "",
        ShopCartDiscountPrice: 45.25,
    },
    {
        id: "4",
        ShopCartImage: shopImg4,
        ShopCartHeading: "Managed Backup Appliance",
        // ShopCartPrice: "",
        ShopCartDiscountPrice: 11.25,
    },
    {
        id: "5",
        ShopCartImage: shopImg5,
        ShopCartHeading: "Managed Hosting Service Package",
        ShopCartPrice: 3.25,
        ShopCartDiscountPrice: 2.25,
    },
    {
        id: "6",
        ShopCartImage: shopImg6,
        ShopCartHeading: "Network Switch",
        ShopCartPrice: 20.50,
        ShopCartDiscountPrice: 18.50,
    },
    {
        id: "7",
        ShopCartImage: shopImg7,
        ShopCartHeading: "Rack-Mounted Server",
        // ShopCartPrice: "",
        ShopCartDiscountPrice: 18.25,
    },
    {
        id: "8",
        ShopCartImage: shopImg8,
        ShopCartHeading: "Uninterruptible Power Supply",
        // ShopCartPrice: "",
        ShopCartDiscountPrice: 15.25,
    },
];

export const BlogPageData = [
    {
        id: 'Avoid-Mistakes-In-Social-Media-Posts',
        BlogPageCartImage: blogImg3,
        BlogPageCartHeading: "Avoid Mistakes In Social Media Posts",
        BlogPageCartAuthorName: "Hammad Ali",
        BlogPageCartBlogDate: "December 12, 2023",
        BlogPageCartDescription: "Social media has become an integral part of our daily lives, providing a platform for individuals and businesses to connect, share content, and engage with their audience. However, the fast-paced nature of social media can sometimes lead to mistakes that can impact reputation, credibility, and engagement. In this article, we'll explore common mistakes in social […]",
    },
    {
        id: 'The-Security-Risks-Of-Changing-Package-Owners',
        BlogPageCartImage: blogImg2,
        BlogPageCartHeading: "The Security Risks Of Changing Package Owners",
        BlogPageCartAuthorName: "Hammad Ali",
        BlogPageCartBlogDate: "December 16, 2023",
        BlogPageCartDescription: "In the dynamic landscape of software development, collaboration and code-sharing are common practices. As projects evolve, it's not uncommon for package ownership to change hands. While such transitions can be necessary for the growth and sustainability of open-source projects, they come with inherent security risks. This article explores the potential security challenges associated with changing […]",
    },
    {
        id: 'Protect-Your-Workplace-From-Cyber-Attacks',
        BlogPageCartImage: blogImg1,
        BlogPageCartHeading: "Protect Your Workplace From Cyber Attacks",
        BlogPageCartAuthorName: "Hammad Ali",
        BlogPageCartBlogDate: "December 24, 2023",
        BlogPageCartDescription: "In an era where technology plays a central role in business operations, the threat of cyber attacks looms large. Protecting your workplace from these attacks has become a paramount concern for organizations of all sizes. As businesses increasingly rely on digital tools and interconnected networks, the need for robust cybersecurity measures has never been more […]",
    },
];

export const FaqPageData = [
    {
        id: 1,
        KeyNum: "0",
        FaqCartHeading: "How Can I Safely Browse The Internet?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
    {
        id: 2,
        KeyNum: "1",
        FaqCartHeading: "How Does Secuvant's Co-managed Security  Model Work?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
    {
        id: 3,
        KeyNum: "2",
        FaqCartHeading: "What Type Frequency Of Alerts And Notifications  Will Receive?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
    {
        id: 4,
        KeyNum: "3",
        FaqCartHeading: "How Is Our Data Stored And Protected And For  How Long?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
    {
        id: 5,
        KeyNum: "4",
        FaqCartHeading: "How Can I Safely Browse The Internet?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
];

export const FaqPageSecondData = [
    {
        id: 1,
        KeyNum: "0",
        FaqCartHeading: "How Can I Safely Browse The Internet?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
    {
        id: 2,
        KeyNum: "1",
        FaqCartHeading: "How Does Secuvant's Co-managed Security  Model Work?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
    {
        id: 3,
        KeyNum: "2",
        FaqCartHeading: "What Type Frequency Of Alerts And Notifications  Will Receive?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
    {
        id: 4,
        KeyNum: "3",
        FaqCartHeading: "How Is Our Data Stored And Protected And For  How Long?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
];

export const FaqPageThirdData = [
    {
        id: 1,
        KeyNum: "9",
        FaqCartHeading: "How Is Our Data Stored And Protected And For  How Long?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
    {
        id: 2,
        KeyNum: "8",
        FaqCartHeading: "What Type Frequency Of Alerts And Notifications  Will Receive?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
    {
        id: 3,
        KeyNum: "7",
        FaqCartHeading: "How Does Secuvant's Co-managed Security  Model Work?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
    {
        id: 4,
        KeyNum: "6",
        FaqCartHeading: "How Can I Safely Browse The Internet?",
        FAQCartDesc: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenean commo doligula eget dolorenean massaIn enim justo, rhoncus ut, imperdiet avene natis vitae justo nullam dictum felis eu.",
    },
];

export const TeamPageData = [
    {
        id: 1,
        TeamSectionCartImage: teamImg1,
        TeamSectionCartCreatorName: "Eric T. Parker",
        TeamSectionCartProfession: "Network Security",
        TeamSectionCartDescription: "Lonec pede justo, fringilla vel, aliquet nec vulputate eget arcu.",
        TeamCart_Instagram: "/",
        TeamCart_Facebook: "/",
        TeamCart_Twitter: "/",
    },
    {
        id: 2,
        TeamSectionCartImage: teamImg2,
        TeamSectionCartCreatorName: "Shira Rubinoff",
        TeamSectionCartProfession: "Security Executive",
        TeamSectionCartDescription: "Lonec pede justo, fringilla vel, aliquet nec vulputate eget arcu.",
        TeamCart_Instagram: "/",
        TeamCart_Facebook: "/",
        TeamCart_Twitter: "/",
    },
    {
        id: 3,
        TeamSectionCartImage: teamImg3,
        TeamSectionCartCreatorName: "Steve Morgan",
        TeamSectionCartProfession: "Security Technologist",
        TeamSectionCartDescription: "Lonec pede justo, fringilla vel, aliquet nec vulputate eget arcu.",
        TeamCart_Instagram: "/",
        TeamCart_Facebook: "/",
        TeamCart_Twitter: "/",
    },
    {
        id: 4,
        TeamSectionCartImage: teamImg4,
        TeamSectionCartCreatorName: "Joannie Lebsack",
        TeamSectionCartProfession: "Cyber Security",
        TeamSectionCartDescription: "Lonec pede justo, fringilla vel, aliquet nec vulputate eget arcu.",
        TeamCart_Instagram: "/",
        TeamCart_Facebook: "/",
        TeamCart_Twitter: "/",
    },
    {
        id: 5,
        TeamSectionCartImage: teamImg5,
        TeamSectionCartCreatorName: "Marty Schaefer",
        TeamSectionCartProfession: "Cloud Security",
        TeamSectionCartDescription: "Lonec pede justo, fringilla vel, aliquet nec vulputate eget arcu.",
        TeamCart_Instagram: "/",
        TeamCart_Facebook: "/",
        TeamCart_Twitter: "/",
    },
    {
        id: 6,
        TeamSectionCartImage: teamImg6,
        TeamSectionCartCreatorName: "Rebeka Gaylord",
        TeamSectionCartProfession: "Web Security",
        TeamSectionCartDescription: "Lonec pede justo, fringilla vel, aliquet nec vulputate eget arcu.",
        TeamCart_Instagram: "/",
        TeamCart_Facebook: "/",
        TeamCart_Twitter: "/",
    },
];

export const TestimonialPageData = [
    {
        id: 1,
        TestimonialCartCreatorProfileImage: testimonialImg1,
        TestimonialCartHeading: "Spencer Simpson",
        TestimonialCartProfession: "CEO - Company",
        TestimonialCartDescription: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenea ncom modo ligula eget dolor aenean massa cum sociis nato que penatibus etmagnis dis parturient montes",
    },
    {
        id: 2,
        TestimonialCartCreatorProfileImage: testimonialImg1,
        TestimonialCartHeading: "Spencer Simpson",
        TestimonialCartProfession: "CEO - Company",
        TestimonialCartDescription: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenea ncom modo ligula eget dolor aenean massa cum sociis nato que penatibus etmagnis dis parturient montes",
    },
    {
        id: 3,
        TestimonialCartCreatorProfileImage: testimonialImg1,
        TestimonialCartHeading: "Spencer Simpson",
        TestimonialCartProfession: "CEO - Company",
        TestimonialCartDescription: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenea ncom modo ligula eget dolor aenean massa cum sociis nato que penatibus etmagnis dis parturient montes",
    },
    {
        id: 4,
        TestimonialCartCreatorProfileImage: testimonialImg1,
        TestimonialCartHeading: "Spencer Simpson",
        TestimonialCartProfession: "CEO - Company",
        TestimonialCartDescription: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenea ncom modo ligula eget dolor aenean massa cum sociis nato que penatibus etmagnis dis parturient montes",
    },
    {
        id: 5,
        TestimonialCartCreatorProfileImage: testimonialImg1,
        TestimonialCartHeading: "Spencer Simpson",
        TestimonialCartProfession: "CEO - Company",
        TestimonialCartDescription: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenea ncom modo ligula eget dolor aenean massa cum sociis nato que penatibus etmagnis dis parturient montes",
    },
    {
        id: 6,
        TestimonialCartCreatorProfileImage: testimonialImg1,
        TestimonialCartHeading: "Spencer Simpson",
        TestimonialCartProfession: "CEO - Company",
        TestimonialCartDescription: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenea ncom modo ligula eget dolor aenean massa cum sociis nato que penatibus etmagnis dis parturient montes",
    },
];

export const AboutListData = [
    {
        id: 1,
        iconClass: "ri-shield-star-fill",
        text: "Website Security Services",
    },
    {
        id: 2,
        iconClass: "ri-shield-star-fill",
        text: "SIEM Threat Detection",
    },
    {
        id: 3,
        iconClass: "ri-shield-star-fill",
        text: "Content Delivery Network",
    },
    {
        id: 4,
        iconClass: "ri-shield-star-fill",
        text: "24/7 Hours services",
    },
    {
        id: 5,
        iconClass: "ri-shield-star-fill",
        text: "Security Management",
    },
    {
        id: 6,
        iconClass: "ri-shield-star-fill",
        text: "Instant Malware Removal",
    },
    {
        id: 7,
        iconClass: "ri-shield-star-fill",
        text: "Website Hack Repair",
    },
    {
        id: 8,
        iconClass: "ri-shield-star-fill",
        text: "Instant Malware Removal",
    },
];

export const TestimonialData = [
    {
        id: 1,
        profileImage: testimonialImg1,
        heading: "Spencer Simpson",
        profession: "CEO - Company",
        description: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenea ncom modo ligula eget dolor aenean massa cum sociis nato que penatibus etmagnis dis parturient montes",
    },
    {
        id: 2,
        profileImage: testimonialImg1,
        heading: "Spencer Simpson",
        profession: "CEO - Company",
        description: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenea ncom modo ligula eget dolor aenean massa cum sociis nato que penatibus etmagnis dis parturient montes",
    },
    {
        id: 3,
        profileImage: testimonialImg1,
        heading: "Spencer Simpson",
        profession: "CEO - Company",
        description: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenea ncom modo ligula eget dolor aenean massa cum sociis nato que penatibus etmagnis dis parturient montes",
    },
    {
        id: 4,
        profileImage: testimonialImg1,
        heading: "Spencer Simpson",
        profession: "CEO - Company",
        description: "Lorem ipsum dolor sit amet consectetuer adipiscing elitenea ncom modo ligula eget dolor aenean massa cum sociis nato que penatibus etmagnis dis parturient montes",
    },
];

export const BlogPostData = [
    {
        id: 1,
        text: "Avoid Mistakes In Social Media Posts",
    },
    {
        id: 2,
        text: "The Security Risks Of Changing Package Owners",
    },
    {
        id: 3,
        text: "Protect Your Workplace From Cyber Attacks",
    },
];

export const BlogArchiveData = [
    { id: 1, month: "November 2022" },
    { id: 2, month: "February 2023" },
    { id: 3, month: "April 2023" },
    { id: 4, month: "September 2023" },
    { id: 5, month: "December 2023" },
];

export const BlogCategoryData = [
    { id: 1, category: "Social Media" },
    { id: 2, category: "Ethical Hacking" },
    { id: 3, category: "Cyber Attack" },
    { id: 4, category: "Security" },
    { id: 5, category: "Recover Hacked Accounts" },
    { id: 6, category: "Youtube Monetization" },
    { id: 7, category: "Facebook Monetization" },
    { id: 8, category: "Instagram Monetization" },
];

export const BlogArticleData = {
    title: "Avoid Mistakes In Social Media Posts",
    introduction: "Social media has become an integral part of our daily lives, providing a platform for individuals and businesses to connect, share content, and engage with their audience. However, the fast-paced nature of social media can sometimes lead to mistakes that can impact reputation, credibility, and engagement. In this article, we’ll explore common mistakes in social media posts and provide tips on how to avoid them.",
    sections: [
        {
            id: 1,
            subHeading: "1. Spelling and Grammar Errors:",
            description: "Mistakes in spelling and grammar can quickly diminish the credibility of your social media posts. They create the impression of carelessness and lack of professionalism. It’s essential to proofread your content before publishing to ensure accuracy.",
            tips: [
                "Use tools like Grammarly or built-in spell checkers to catch errors.",
                "Have a colleague review important posts before publishing."
            ]
        },
        {
            id: 2,
            subHeading: "2. Ignoring Brand Voice Consistency:",
            description: "Maintaining a consistent brand voice helps establish a strong and recognizable identity on social media. Inconsistencies in tone, style, or messaging can confuse your audience and dilute your brand.",
            tips: [
                "Create a brand style guide that outlines your voice, tone, and preferred language.",
                "Regularly review and update your guide to reflect any changes in brand strategy."
            ]
        },
        {
            id: 3,
            subHeading: "3. Overlooking Visual Quality:",
            description: "Visual content is a powerful tool on social media, but poor-quality images or graphics can detract from your message. Blurry or pixelated visuals may convey unprofessionalism and hinder engagement.",
            tips: [
                "Use high-resolution images and graphics.",
                "Leverage design tools or hire a professional graphic designer for polished visuals."
            ]
        },
        {
            id: 4,
            subHeading: "4. Neglecting Audience Engagement:",
            description: "Ignoring comments, messages, or mentions from your audience can be detrimental to your social media strategy. It shows a lack of engagement and may result in a decline in follower interaction.",
            tips: [
                "Set aside time each day to respond to comments and messages.",
                "Encourage conversations by asking questions or seeking opinions."
            ]
        },
        {
            id: 5,
            subHeading: "5. Excessive Self-Promotion:",
            description: "While promoting your products or services is essential, excessive self-promotion can turn off your audience. Social media is about building relationships and providing value, not just broadcasting sales messages.",
            tips: [
                "Follow the 80/20 rule - 80% of content should be informative, entertaining, or educational, and 20% can be promotional.",
                "Showcase customer testimonials or user-generated content to add authenticity."
            ]
        },
        {
            id: 6,
            subHeading: "6. Neglecting Hashtag Strategy:",
            description: "Using hashtags without a strategy can diminish the reach and effectiveness of your posts. Overloading with irrelevant or excessive hashtags can be counterproductive.",
            tips: [
                "Research and use relevant, trending, and industry-specific hashtags.",
                "Keep the number of hashtags moderate - quality over quantity."
            ]
        },
        {
            id: 7,
            subHeading: "7. Ignoring Analytics and Insights:",
            description: "Failing to analyze the performance of your social media posts means missing valuable insights. Metrics such as engagement, reach, and click-through rates help refine your strategy for better results.",
            tips: [
                "Regularly review analytics provided by social media platforms.",
                "Use insights to refine content, posting times, and engagement strategies."
            ]
        },
    ],
    conclusion: "Avoiding mistakes in social media posts requires a combination of careful planning, consistent execution, and ongoing evaluation. By paying attention to details, maintaining brand consistency, engaging with your audience, and leveraging analytics, you can enhance the effectiveness of your social media presence. Remember, social media is a dynamic environment, and adapting to changes while staying true to your brand identity is key to long-term success."
};


export const ContactPageData = [
    {
        id: 1,
        icon: MapPinFillIcon,
        heading: "Where We Are:",
        text: "121 King Street Melbourne, 3000, Australia"
    },
    {
        id: 2,
        icon: PhoneFillIcon,
        heading: "Phone:",
        text: { text: "03174030299", path: "tel:03174030299" }

    },
    {
        id: 3,
        icon: MailFillIcon,
        heading: "Email:",
        text: { text: "hammadali.cse123@gmail.com", path: "mailto:hammadali.cse123@gmail.com" }
    }
];

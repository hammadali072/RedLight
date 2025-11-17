import { Route, Routes } from 'react-router-dom';

import Header from './components/header/header';
import LandingPage from './pages/landingPage/landingPage';
import AboutPage from './pages/aboutPage/aboutPage';
import ServicePage from './pages/servicesPage/servicesPage';
import PricingPlanPage from './pages/pricingPlanPage/pricingPlanPage';
import TeamPage from './pages/teamPage/teamPage';
import FaqPage from './pages/faqPage/faqPage';
import ShopPage from './pages/shopPage/shopPage';
import ProductDetailPage from './pages/productDetail/productDetail';
import BlogPage from './pages/blogPage/blogPage';
import BlogDetail from './pages/blogDetail/blogDetail';
import ContactPage from './pages/contactPage/contactPage';
import TestimonialsPage from './pages/testimonialsPage/testimonialsPage';
import Checkout from './pages/checkout/checkout';
import Footer from './components/footer/footer';

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/services' element={<ServicePage />} />
        <Route path='/pricing' element={<PricingPlanPage />} />
        <Route path='/team' element={<TeamPage />} />
        <Route path='/faq' element={<FaqPage />} />
        <Route path='/testimonials' element={<TestimonialsPage />} />
        <Route path='/shop' element={<ShopPage />} />
        <Route path='/product-detail/:id' element={<ProductDetailPage />} />
        <Route path='/blog' element={<BlogPage />} />
        <Route path='/blog-detail/:id' element={<BlogDetail />} />
        <Route path='/contact-us' element={<ContactPage />} />
        <Route path='/checkout' element={<Checkout />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;

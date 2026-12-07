import './App.css';
import { usePreloader } from "./hooks";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Preloader from "./components/Preloader/Preloader";
import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import PageNotFound from "./pages/PageNotFound/PageNotFound";
import TermsService from "./pages/TermsService/TermsService";
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy';
import PurchaseGuide from './pages/PurchaseGuide/PurchaseGuide';
import Login from './pages/Login/Login';
import CreateAccount from './pages/CreateAccount/CreateAccount';
import ForgotPassword from './pages/ForgotPassword/ForgotPassword';
import ResetPassword from './pages/ResetPassword/ResetPassword';
import MyAccount from './pages/MyAccount/MyAccount';
import ProductsCompare from './pages/Shop/ProductsCompare';
import Wishlist from './pages/Shop/Wishlist';
import Cart from './pages/Shop/Cart';
import Checkout from './pages/Shop/Checkout';
import Blogs from './pages/Blog/Blogs';
import BlogPost from './pages/Blog/BlogPost';
import Vendors from './pages/Vendor/Vendors';
import VendorDetails from './pages/Vendor/VendorDetails';
import ProductDetails from './pages/Shop/ProductDetails';
import ProductShow from './pages/Shop/ProductShow';


function App() {

  const isLoading = usePreloader(450);

  return (
    <>

      {isLoading && <Preloader />}

      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/page-about" element={<About />} />
            <Route path="/page-contact" element={<Contact />} />

            <Route path="/blog-grid" element={<Blogs />} />
            <Route path="/blog-post" element={<BlogPost />} />

            <Route path="/vendors-grid" element={<Vendors />} />
            <Route path="/vendor-details" element={<VendorDetails />} />

            <Route path="/page-account" element={<MyAccount />} />
            <Route path="/page-login" element={<Login />} />
            <Route path="/page-register" element={<CreateAccount />} />
            <Route path="/page-forgot-password" element={<ForgotPassword />} />
            <Route path="/page-reset-password" element={<ResetPassword />} />
            <Route path="/page-purchase-guide" element={<PurchaseGuide />} />
            <Route path="/page-privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/page-terms" element={<TermsService />} />

            <Route path="/shop-grid" element={<ProductShow />} />
            <Route path="/shop-product" element={<ProductDetails />} />
            <Route path="/shop-compare" element={<ProductsCompare />} />
            <Route path="/shop-wishlist" element={<Wishlist />} />
            <Route path="/shop-cart" element={<Cart />} />
            <Route path="/shop-checkout" element={<Checkout />} />

            {/* Catch-all: any unmatched URL renders the 404 page */}
            <Route path="*" element={<PageNotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
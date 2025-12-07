import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Dishes from './pages/Dishes'
import AIPicks from './pages/AIPicks'
import Reservation from './pages/Reservation'
import Contact from './pages/Contact'
import RestaurantDetail from './pages/RestaurantDetail'
import DishDetail from './pages/DishDetail'
import FAQs from './pages/FAQs'
import Checkout from './pages/Checkout'
import NewCheckout from './pages/NewCheckout'
import SignIn from './pages/SignIn'
import Login from './pages/Login'
import JoinNow from './pages/JoinNow'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import ChangePassword from './pages/ChangePassword'
import Pricing from './pages/Pricing'
import AboutUs from './pages/AboutUs'
import PrivacyPolicy from './pages/PrivacyPolicy'
import PaymentSetup from './pages/PaymentSetup'
import RecipeDetails from './pages/RecipeDetails'
import NotFound from './pages/NotFound'
import UserProfile from './components/UserProfile/UserProfile'
import SurveyCompletion from './pages/SurveyCompletion'
import './App.css'

function AppContent() {
  const location = useLocation();
  const isSignInPage = location.pathname === '/signin';
  const isLoginPage = location.pathname === '/login';
  const isJoinNowPage = location.pathname === '/join-now';
  const isPaymentSetupPage = location.pathname === '/payment-setup';
  const isForgotPasswordPage = location.pathname === '/forgot-password';
  const isResetPasswordPage = location.pathname === '/reset-password';
  const isChangePasswordPage = location.pathname === '/change-password';
  const isSurveyCompletionPage = location.pathname === '/survey-completion';
  
  return (
    <div className="App">
      {!isSignInPage && !isLoginPage && !isJoinNowPage && !isPaymentSetupPage && !isForgotPasswordPage && !isResetPasswordPage && !isChangePasswordPage && !isSurveyCompletionPage && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/dishes" element={<Dishes />} />
        <Route path="/ai-picks" element={<AIPicks />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/restaurant/:id" element={<RestaurantDetail />} />
        <Route path="/dish/:id" element={<DishDetail />} />
        <Route path="/recipe" element={<RecipeDetails />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/new-checkout" element={<NewCheckout />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/login" element={<Login />} />
        <Route path="/join-now" element={<JoinNow />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/payment-setup" element={<PaymentSetup />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/survey-completion" element={<SurveyCompletion />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isSignInPage && !isLoginPage && !isJoinNowPage && !isPaymentSetupPage && !isForgotPasswordPage && !isResetPasswordPage && !isChangePasswordPage && !isSurveyCompletionPage && <Footer />}
    </div>
  );
}

function App() {
  console.log('App component rendered');
  
  try {
    return (
      <Router>
        <ScrollToTop />
        <AppContent />
      </Router>
    )
  } catch (error) {
    console.error('App error:', error);
    return (
      <div style={{padding: '2rem', textAlign: 'center', backgroundColor: '#f0f0f0', minHeight: '100vh'}}>
        <h1 style={{color: '#dc2626'}}>Error Loading App</h1>
        <p style={{color: '#666'}}>There was an error loading the application.</p>
        <p style={{color: '#999', fontSize: '0.9rem'}}>Error: {error.message}</p>
      </div>
    )
  }
}

export default App

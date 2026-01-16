import './App.css';
import { BrowserRouter as Router } from 'react-router-dom';
import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { StoreProvider } from './context/StoreContext';
import RegisterPage from './pages/RegisterPage';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import CatPage from './pages/CatPage';
import ProductPage from './pages/ProductPage';
import OrderPage from './pages/OrderPage';
import CheckoutPage from './pages/CheckoutPage';
import SuccesPage from './pages/SuccesPage';
import PrivateRoute from './utils/PrivateRoute';



function App() {


  return (
    <>
      <Router>
        <AuthProvider>
          <CartProvider>
            <StoreProvider>
              <Header/>
              <Routes> 
                <Route path='/' element={<HomePage/>}/>
                <Route path='/login' element={<LoginPage/>}/>
                <Route path='/register' element={<RegisterPage/>}/>
                <Route element={<PrivateRoute/>}>
                  <Route path='/store' element={<CatPage/>}/>
                  <Route path='/store/:id' element={<ProductPage/>}/>
                  <Route path='/my-order' element={<OrderPage/>}/>
                  <Route path='/my-order/checkout' element={<CheckoutPage/>}/>
                  <Route path='/my-order/success' element={<SuccesPage/>}/>
                </Route>
              </Routes>
              <Footer/>
            </StoreProvider> 
          </CartProvider>
        </AuthProvider>
      </Router>
    </>
  )
}

export default App;

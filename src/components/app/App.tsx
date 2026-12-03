import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute.tsx";
import { lazy, Suspense } from "react";

import Header from "../Header/Header.tsx";
import Footer from "../Footer/Footer.tsx";
import NotFound404 from "../../pages/not-found-404/notFound404.tsx";
import MainPage from "../../pages/main/mainPage.tsx";
import Body from "../Body/Body.tsx";
import Goods from "../../pages/goods/Goods.tsx";
import Favorites from "../../pages/favorites/Favorites.tsx";
import Login from "../../pages/login/Login.tsx";
import Cart from "../../pages/cart/Cart.tsx";
import Good from "../../pages/good/Good.tsx";
import Register from "../../pages/register/Register.tsx";
import Search from "../../pages/search/Search.tsx";
import Loading from "../Loading/Loading.tsx";
const Profile = lazy(() => import("../../pages/profile/Profile.tsx"));
const ProfileOrders = lazy( () =>  import("../../pages/profileOrders/ProfileOrders.tsx"));
const About = lazy(() => import("../../pages/about/About.tsx"));
const Privacy = lazy(() => import("../../pages/privacy/Privacy.tsx"));
const Contact = lazy(() => import("../../pages/contact/Contact.tsx"));


function App() {
  function Layout() {
    return (
      <>
        <Header />
        <Body />
        <Footer />
      </>
    );
  }

  return (<>
    <Suspense fallback={<Loading/>}>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<MainPage />} />
          <Route path='goods' element={<Goods />} />
          <Route path='favorites' element={<Favorites />} />
          <Route path='good/:id' element={<Good />} />
          <Route path='cart' element={<Cart />} />
          <Route
            path='login'
            element={<ProtectedRoute onlyUnAuth element={<Login />} />}
          />
          <Route path='search' element={<Search />} />
          <Route
            path='register'
            element={<ProtectedRoute onlyUnAuth element={<Register />} />}
          />
          <Route
            path='profile'
            element={<ProtectedRoute element={<Profile />} />}
          />
          <Route
            path='profile/orders'
            element={<ProtectedRoute element={<ProfileOrders />} />}
          />
          <Route path='/about' element={<About/>} />
          <Route path='/privacy' element={<Privacy/>} />
          <Route path='/contact' element={<Contact/>} />
          <Route path='*' element={<NotFound404 />} />
        </Route>
      </Routes>
    </Suspense>
  </> )
}

export default App

import { Outlet } from 'react-router-dom';

import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import { ScrollUpButton } from '../hooks';


const MainLayout = () => {

  return (
    <>
      <Header />

      <main className="main">
        <Outlet />
      </main>

      <Footer />

      <ScrollUpButton />
    </>
  )
}

export default MainLayout
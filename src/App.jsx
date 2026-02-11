import { useState } from 'react';
import Navbar from './components/navbar/Navbar';
import Home from './components/home/Home';
import RegisterPage from './components/navbar/RegisterPage';
import LoginPage from './components/navbar/LoginPage';
import Footer from './components/footer/Footer';
import './App.css';

const App = () => {
  const [page, setPage] = useState('home');

  return (
    <div className="App">
      <Navbar setPage={setPage} />
      {page === 'home' && <Home />}
      {page === 'register' && <RegisterPage />}
      {page === 'login' && <LoginPage />}
      <Footer />
    </div>
  );
};

export default App;

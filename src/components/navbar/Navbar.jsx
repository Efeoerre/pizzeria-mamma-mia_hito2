import { formatNumber } from '../utils/formatNumber';

const Navbar = ({ setPage }) => {
  const total = 25000;
  const token = false;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <span className="navbar-brand mb-0 h1">Pizzería Mamma Mia!</span>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="navbar-nav me-auto">
            <button className="btn btn-outline-light me-2" onClick={() => setPage('home')}>
              Home
            </button>
            {token ? (
              <>
                <button className="btn btn-outline-light me-2" onClick={() => setPage('profile')}>
                  Profile
                </button>
                <button className="btn btn-outline-light me-2">
                   Logout
                </button>
              </>
            ) : (
              <>
                <button className="btn btn-outline-light me-2" onClick={() => setPage('login')}>
                   Login
                </button>
                <button className="btn btn-outline-light me-2" onClick={() => setPage('register')}>
                   Register
                </button>
              </>
            )}
          </div>
          <div className="navbar-nav">
            <button className="btn btn-outline-info">
              Total: ${formatNumber(total)}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

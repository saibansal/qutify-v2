import React from 'react'
import './header.css'
function Header() {
  return (
    <>
      {/* navbar section starts */}
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container">
          <a className="navbar-brand" href="#">Navbar</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Link</a>
              </li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Dropdown
                </a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Action</a></li>
                  <li><a className="dropdown-item" href="#">Another action</a></li>
                  <li><a className="dropdown-item" href="#">Something else here</a></li>
                </ul>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled" aria-disabled="true">Disabled</a>
              </li>
            </ul>
            <form className="d-flex" role="search">
              <button className="btn btn-outline-success" type="submit">Search</button>
            </form>
          </div>
        </div>

      </nav>
      {/* navbar section finish */}

      {/* banner section starts */}
      <div className="p-5 mb-4 bg-body-tertiary rounded-3">
        <div className="container py-5">
          <h1 className="display-5 fw-bold">100 Thousand Songs, ad-free</h1>
          <p className="col-md-8 fs-4">Over thousands podcast episodes</p>
          <button className="btn btn-primary btn-lg" type="button">Example button</button>
        </div>
      </div>
      {/* banner section finish */}

      {/* top album section starts */}
      <main>
        <div className="container">
          <div className="w-100 d-flex gap-3 justify-content-center">
            <a href="https://mayoralven.com" target="_blank"><p className="fs-4 fw-bold text-center m-0 p-0">made by mayoralven.com</p></a><br></br> <br></br>      <a href="https://www.figma.com/community/file/1183459964378315864" target="_blank"><p className="text-warning fs-4 fw-bold text-center m-0 p-0">Click here to see the figma file </p> </a>
          </div> 

          <div className="row row-cols-1 row-cols-md-3 g-4 product-grid">
            <div className="col">
              <div className="card h-100 p-0">
                <img src="https://cdn.pixabay.com/photo/2025/07/31/20/00/woman-9747618_960_720.jpg" className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                </div>
              </div>
            </div>

            <div className="col">
              <div className="card h-100 p-0">
                <img src="https://cdn.pixabay.com/photo/2025/07/31/20/00/woman-9747618_960_720.jpg" className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">This is a short card.</p>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card h-100 p-0">
                <img src="https://cdn.pixabay.com/photo/2025/07/31/20/00/woman-9747618_960_720.jpg" className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">This is a longer card with supporting text below as a natural lead-in to additional content.</p>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card h-100 p-0">
                <img src="https://cdn.pixabay.com/photo/2025/07/31/20/00/woman-9747618_960_720.jpg" className="card-img-top" alt="..." />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                </div>
              </div>
            </div>
          </div>



        </div>
      </main>
      {/* top album section finish */}
    </>
  )
}

export default Header
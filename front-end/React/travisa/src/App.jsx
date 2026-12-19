
import React from 'react';

function App() {
  return (
    <>
      {/* Navbar Start */}
      <div className="container-fluid nav-bar p-0">
        <nav className="navbar navbar-expand-lg navbar-light bg-white px-4 px-lg-5 py-3 py-lg-0">

          <a href="/" className="navbar-brand p-0">
            <h1 className="display-5 text-secondary m-0">
              <img
                src="/img/brand-logo.png"
                className="img-fluid"
                alt="Travisa Logo"
              />
              Travisa
            </h1>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"   1
          data-bs-target="#navbarCollapse"
          >
          <span className="fa fa-bars"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarCollapse">

          <div className="navbar-nav ms-auto py-0">
            <a href="/" className="nav-item nav-link active">Home</a>

            <a href="/about" className="nav-item nav-link">About</a>

            <a href="/service" className="nav-item nav-link">Service</a>

            <div className="nav-item dropdown">
              <a
                href="#"
                className="nav-link dropdown-toggle"
                data-bs-toggle="dropdown"
              >
                Pages
              </a>

              <div className="dropdown-menu m-0">
                <a href="/feature" className="dropdown-item">Feature</a>
                <a href="/countries" className="dropdown-item">Countries</a>
                <a href="/testimonial" className="dropdown-item">Testimonial</a>
                <a href="/training" className="dropdown-item">Training</a>
                <a href="/404" className="dropdown-item">404 Page</a>
              </div>
            </div>

            <a href="/contact" className="nav-item nav-link">Contact</a>
          </div>

          <button
            className="btn btn-primary btn-md-square border-secondary mb-3 mb-md-3 mb-lg-0 me-3"
            data-bs-toggle="modal"
            data-bs-target="#searchModal"
          >
            <i className="fas fa-search"></i>
          </button>

          <a
            href="/quote"
            className="btn btn-primary border-secondary rounded-pill py-2 px-4 px-lg-3 mb-3 mb-md-3 mb-lg-0"
          >
            Get A Quote
          </a>

        </div>
      </nav>
    </div >
    {/* Navbar End */ }


  {/* Modal Search Start */ }
  <div
    className="modal fade"
    id="searchModal"
    tabIndex={-1}
    aria-labelledby="exampleModalLabel"
    aria-hidden="true"
  >
    <div className="modal-dialog modal-fullscreen">
      <div className="modal-content rounded-0">

        <div className="modal-header">
          <h4
            className="modal-title text-secondary mb-0"
            id="exampleModalLabel"
          >
            Search by keyword
          </h4>

          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
        </div>

        <div className="modal-body d-flex align-items-center">
          <div className="input-group w-75 mx-auto d-flex">

            <input
              type="search"
              className="form-control p-3"
              placeholder="keywords"
              aria-describedby="search-icon-1"
            />

            <span
              id="search-icon-1"
              className="input-group-text p-3"
            >
              <i className="fa fa-search"></i>
            </span>

          </div>
        </div>

      </div>
    </div>
  </div>
  {/* Modal Search End */ }

  {/* Header Start */ }
  <div className="container-fluid bg-breadcrumb">
    <div className="container text-center py-5" style={{ maxWidth: "900px" }}>
      <h3 className="text-white display-3 mb-4 wow fadeInDown" data-wow-delay="0.1s">
        About Us
      </h3>

      <ol className="breadcrumb justify-content-center text-white mb-0 wow fadeInDown" data-wow-delay="0.3s">
        <li className="breadcrumb-item">
          <a href="/" className="text-white">Home</a>
        </li>

        <li className="breadcrumb-item">
          <a href="#" className="text-white">Pages</a>
        </li>

        <li className="breadcrumb-item active text-secondary">
          About
        </li>
      </ol>
    </div>
  </div>
  {/* Header End */ }


  {/* About Start */ }
  <div className="container-fluid overflow-hidden py-5">
    <div className="container py-5">
      <div className="row g-5">

        <div className="col-xl-5 wow fadeInLeft" data-wow-delay="0.1s">
          <div className="bg-light rounded">

            <img
              src="/img/about-2.png"
              className="img-fluid w-100"
              style={{ marginBottom: "-7px" }}
              alt="About"
            />

            <img
              src="/img/about-3.jpg"
              className="img-fluid w-100 border-bottom border-5 border-primary"
              style={{
                borderTopRightRadius: "300px",
                borderTopLeftRadius: "300px"
              }}
              alt="About"
            />

          </div>
        </div>


        <div className="col-xl-7 wow fadeInRight" data-wow-delay="0.3s">

          <h5 className="sub-title pe-3">
            About the company
          </h5>

          <h1 className="display-5 mb-4">
            We’re Trusted Immigration Consultant Agency.
          </h1>

          <p className="mb-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Sunt architecto consectetur iusto perferendis blanditiis
            assumenda dignissimos, commodi fuga culpa earum explicabo
            libero sint est mollitia saepe! Sequi asperiores rerum nemo!
          </p>


          <div className="row gy-4 align-items-center">

            <div className="col-12 col-sm-6 d-flex align-items-center">
              <i className="fas fa-map-marked-alt fa-3x text-secondary"></i>

              <h5 className="ms-4">
                Best Immigration Resources
              </h5>
            </div>


            <div className="col-12 col-sm-6 d-flex align-items-center">
              <i className="fas fa-passport fa-3x text-secondary"></i>

              <h5 className="ms-4">
                Return Visas Available
              </h5>
            </div>


            <div className="col-4 col-md-3">
              <div className="bg-light text-center rounded p-3">

                <div className="mb-2">
                  <i className="fas fa-ticket-alt fa-4x text-primary"></i>
                </div>

                <h1 className="display-5 fw-bold mb-2">
                  34
                </h1>

                <p className="text-muted mb-0">
                  Years of Experience
                </p>

              </div>
            </div>


            <div className="col-8 col-md-9">

              <div className="mb-5">

                <p className="text-primary h6 mb-3">
                  <i className="fa fa-check-circle text-secondary me-2"></i>
                  Offer 100 % Genuine Assistance
                </p>

                <p className="text-primary h6 mb-3">
                  <i className="fa fa-check-circle text-secondary me-2"></i>
                  It’s Faster & Reliable Execution
                </p>

                <p className="text-primary h6 mb-3">
                  <i className="fa fa-check-circle text-secondary me-2"></i>
                  Accurate & Expert Advice
                </p>

              </div>


              <div className="d-flex flex-wrap">

                <div
                  id="phone-tada"
                  className="d-flex align-items-center justify-content-center me-4"
                >

                  <a
                    href="tel:+01234567890"
                    className="position-relative wow tada"
                    data-wow-delay=".9s"
                  >

                    <i className="fa fa-phone-alt text-primary fa-3x"></i>

                    <div
                      className="position-absolute"
                      style={{ top: "0", left: "25px" }}
                    >
                      <span>
                        <i className="fa fa-comment-dots text-secondary"></i>
                      </span>
                    </div>

                  </a>
                </div>


                <div className="d-flex flex-column justify-content-center">

                  <span className="text-primary">
                    Have any questions?
                  </span>

                  <span
                    className="text-secondary fw-bold fs-5"
                    style={{ letterSpacing: "2px" }}
                  >
                    Free: +0123 456 7890
                  </span>

                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  </div>
  {/* About End */ }

  {/* Counter Facts Start */ }
  <div className="container-fluid counter-facts py-5">
    <div className="container py-5">
      <div className="row g-4">

        {/* Counter 1 */}
        <div
          className="col-12 col-sm-6 col-md-6 col-xl-3 wow fadeInUp"
          data-wow-delay="0.1s"
        >
          <div className="counter">
            <div className="counter-icon">
              <i className="fas fa-passport"></i>
            </div>

            <div className="counter-content">
              <h3>Visa Categories</h3>

              <div className="d-flex align-items-center justify-content-center">
                <span className="counter-value" data-toggle="counter-up">
                  31
                </span>

                <h4
                  className="text-secondary mb-0"
                  style={{ fontWeight: 600, fontSize: "25px" }}
                >
                  +
                </h4>
              </div>
            </div>
          </div>
        </div>


        {/* Counter 2 */}
        <div
          className="col-12 col-sm-6 col-md-6 col-xl-3 wow fadeInUp"
          data-wow-delay="0.3s"
        >
          <div className="counter">
            <div className="counter-icon">
              <i className="fas fa-users"></i>
            </div>

            <div className="counter-content">
              <h3>Team Members</h3>

              <div className="d-flex align-items-center justify-content-center">
                <span className="counter-value" data-toggle="counter-up">
                  377
                </span>

                <h4
                  className="text-secondary mb-0"
                  style={{ fontWeight: 600, fontSize: "25px" }}
                >
                  +
                </h4>
              </div>
            </div>
          </div>
        </div>


        {/* Counter 3 */}
        <div
          className="col-12 col-sm-6 col-md-6 col-xl-3 wow fadeInUp"
          data-wow-delay="0.5s"
        >
          <div className="counter">
            <div className="counter-icon">
              <i className="fas fa-user-check"></i>
            </div>

            <div className="counter-content">
              <h3>Visa Process</h3>

              <div className="d-flex align-items-center justify-content-center">
                <span className="counter-value" data-toggle="counter-up">
                  4.9
                </span>

                <h4
                  className="text-secondary mb-0"
                  style={{ fontWeight: 600, fontSize: "25px" }}
                >
                  K
                </h4>
              </div>
            </div>
          </div>
        </div>


        {/* Counter 4 */}
        <div
          className="col-12 col-sm-6 col-md-6 col-xl-3 wow fadeInUp"
          data-wow-delay="0.7s"
        >
          <div className="counter">
            <div className="counter-icon">
              <i className="fas fa-handshake"></i>
            </div>

            <div className="counter-content">
              <h3>Success Rates</h3>

              <div className="d-flex align-items-center justify-content-center">
                <span className="counter-value" data-toggle="counter-up">
                  98
                </span>

                <h4
                  className="text-secondary mb-0"
                  style={{ fontWeight: 600, fontSize: "25px" }}
                >
                  %
                </h4>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
  {/* Counter Facts End */ }


  {/* Countries We Offer Start */ }
  <div className="container-fluid country overflow-hidden py-5">
    <div className="container py-5">

      {/* Section Title */}
      <div
        className="section-title text-center wow fadeInUp"
        data-wow-delay="0.1s"
        style={{ marginBottom: "70px" }}
      >
        <div className="sub-style">
          <h5 className="sub-title text-primary px-3">
            COUNTRIES WE OFFER
          </h5>
        </div>

        <h1 className="display-5 mb-4">
          Immigration & visa services following Countries
        </h1>

        <p className="mb-0">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Quaerat deleniti amet at atque sequi quibusdam cumque itaque
          repudiandae temporibus, eius nam mollitia voluptas maxime
          veniam necessitatibus saepe in ab? Repellat!
        </p>
      </div>


      {/* Countries Cards */}
      <div className="row g-4 text-center">

        {/* Brazil */}
        <div
          className="col-lg-6 col-xl-3 mb-5 mb-xl-0 wow fadeInUp"
          data-wow-delay="0.1s"
        >
          <div className="country-item">

            <div className="rounded overflow-hidden">
              <img
                src="/img/country-1.jpg"
                className="img-fluid w-100 rounded"
                alt="Brazil"
              />
            </div>

            <div className="country-flag">
              <img
                src="/img/brazil.jpg"
                className="img-fluid rounded-circle"
                alt="Brazil Flag"
              />
            </div>

            <div className="country-name">
              <a href="#" className="text-white fs-4">
                Brazil
              </a>
            </div>

          </div>
        </div>


        {/* India */}
        <div
          className="col-lg-6 col-xl-3 mb-5 mb-xl-0 wow fadeInUp"
          data-wow-delay="0.3s"
        >
          <div className="country-item">

            <div className="rounded overflow-hidden">
              <img
                src="/img/country-2.jpg"
                className="img-fluid w-100 rounded"
                alt="India"
              />
            </div>

            <div className="country-flag">
              <img
                src="/img/india.jpg"
                className="img-fluid rounded-circle"
                alt="India Flag"
              />
            </div>

            <div className="country-name">
              <a href="#" className="text-white fs-4">
                India
              </a>
            </div>

          </div>
        </div>


        {/* USA */}
        <div
          className="col-lg-6 col-xl-3 mb-5 mb-xl-0 wow fadeInUp"
          data-wow-delay="0.5s"
        >
          <div className="country-item">

            <div className="rounded overflow-hidden">
              <img
                src="/img/country-3.jpg"
                className="img-fluid w-100 rounded"
                alt="USA"
              />
            </div>

            <div className="country-flag">
              <img
                src="/img/usa.jpg"
                className="img-fluid rounded-circle"
                alt="USA Flag"
              />
            </div>

            <div className="country-name">
              <a href="#" className="text-white fs-4">
                New York
              </a>
            </div>

          </div>
        </div>


        {/* Italy */}
        <div
          className="col-lg-6 col-xl-3 mb-5 mb-xl-0 wow fadeInUp"
          data-wow-delay="0.7s"
        >
          <div className="country-item">

            <div className="rounded overflow-hidden">
              <img
                src="/img/country-4.jpg"
                className="img-fluid w-100 rounded"
                alt="Italy"
              />
            </div>

            <div className="country-flag">
              <img
                src="/img/italy.jpg"
                className="img-fluid rounded-circle"
                alt="Italy Flag"
              />
            </div>

            <div className="country-name">
              <a href="#" className="text-white fs-4">
                Italy
              </a>
            </div>

          </div>
        </div>


        {/* More Countries Button */}
        <div className="col-12">
          <a
            className="btn btn-primary border-secondary rounded-pill py-3 px-5 wow fadeInUp"
            data-wow-delay="0.1s"
            href="#"
          >
            More Countries
          </a>
        </div>

      </div>
    </div>
  </div>
  {/* Countries We Offer End */ }

  {/* Training Start */ }
  <div className="container-fluid training overflow-hidden bg-light py-5">
    <div className="container py-5">

      {/* Section Title */}
      <div
        className="section-title text-center mb-5 wow fadeInUp"
        data-wow-delay="0.1s"
      >
        <div className="sub-style">
          <h5 className="sub-title text-primary px-3">
            CHECK OUR TRAINING
          </h5>
        </div>

        <h1 className="display-5 mb-4">
          Get the Best Coacing Service Training with Our Travisa
        </h1>

        <p className="mb-0">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Quaerat deleniti amet at atque sequi quibusdam cumque itaque
          repudiandae temporibus, eius nam mollitia voluptas maxime
          veniam necessitatibus saepe in ab? Repellat!
        </p>
      </div>


      {/* Training Cards */}
      <div className="row g-4">

        {/* IELTS Coaching */}
        <div
          className="col-lg-6 col-xl-3 wow fadeInUp"
          data-wow-delay="0.1s"
        >
          <div className="training-item">

            <div className="training-inner">
              <img
                src="/img/training-1.jpg"
                className="img-fluid w-100 rounded"
                alt="IELTS Training"
              />

              <div className="training-title-name">
                <a href="#" className="h4 text-white mb-0">
                  IELTS
                </a>

                <a href="#" className="h4 text-white mb-0">
                  Coaching
                </a>
              </div>
            </div>

            <div className="training-content bg-secondary rounded-bottom p-4">
              <a href="#">
                <h4 className="text-white">IELTS Coaching</h4>
              </a>

              <p className="text-white-50">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Autem, veritatis.
              </p>

              <a
                className="btn btn-secondary rounded-pill text-white p-0"
                href="#"
              >
                Read More <i className="fa fa-arrow-right"></i>
              </a>
            </div>

          </div>
        </div>


        {/* TOEFL Coaching */}
        <div
          className="col-lg-6 col-xl-3 wow fadeInUp"
          data-wow-delay="0.3s"
        >
          <div className="training-item">

            <div className="training-inner">
              <img
                src="/img/training-2.jpg"
                className="img-fluid w-100 rounded"
                alt="TOEFL Training"
              />

              <div className="training-title-name">
                <a href="#" className="h4 text-white mb-0">
                  TOEFL
                </a>

                <a href="#" className="h4 text-white mb-0">
                  Coaching
                </a>
              </div>
            </div>

            <div className="training-content bg-secondary rounded-bottom p-4">
              <a href="#">
                <h4 className="text-white">TOEFL Coaching</h4>
              </a>

              <p className="text-white-50">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Autem, veritatis.
              </p>

              <a
                className="btn btn-secondary rounded-pill text-white p-0"
                href="#"
              >
                Read More <i className="fa fa-arrow-right"></i>
              </a>
            </div>

          </div>
        </div>


        {/* PTE Coaching */}
        <div
          className="col-lg-6 col-xl-3 wow fadeInUp"
          data-wow-delay="0.5s"
        >
          <div className="training-item">

            <div className="training-inner">
              <img
                src="/img/training-3.jpg"
                className="img-fluid w-100 rounded"
                alt="PTE Training"
              />

              <div className="training-title-name">
                <a href="#" className="h4 text-white mb-0">
                  PTE
                </a>

                <a href="#" className="h4 text-white mb-0">
                  Coaching
                </a>
              </div>
            </div>

            <div className="training-content bg-secondary rounded-bottom p-4">
              <a href="#">
                <h4 className="text-white">PTE Coaching</h4>
              </a>

              <p className="text-white-50">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Autem, veritatis.
              </p>

              <a
                className="btn btn-secondary rounded-pill text-white p-0"
                href="#"
              >
                Read More <i className="fa fa-arrow-right"></i>
              </a>
            </div>

          </div>
        </div>


        {/* OET Coaching */}
        <div
          className="col-lg-6 col-xl-3 wow fadeInUp"
          data-wow-delay="0.7s"
        >
          <div className="training-item">

            <div className="training-inner">
              <img
                src="/img/training-4.jpg"
                className="img-fluid w-100 rounded"
                alt="OET Training"
              />

              <div className="training-title-name">
                <a href="#" className="h4 text-white mb-0">
                  OET
                </a>

                <a href="#" className="h4 text-white mb-0">
                  Coaching
                </a>
              </div>
            </div>

            <div className="training-content bg-secondary rounded-bottom p-4">
              <a href="#">
                <h4 className="text-white">OET Coaching</h4>
              </a>

              <p className="text-white-50">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Autem, veritatis.
              </p>

              <a
                className="btn btn-secondary rounded-pill text-white p-0"
                href="#"
              >
                Read More <i className="fa fa-arrow-right"></i>
              </a>
            </div>

          </div>
        </div>



        {/* View More Button */}
        <div className="col-12 text-center">
          <a
            className="btn btn-primary border-secondary rounded-pill py-3 px-5 wow fadeInUp"
            data-wow-delay="0.1s"
            href="#"
          >
            View More
          </a>
        </div>

      </div>
    </div>
  </div>
  {/* Training End */ }

  {/* Footer Start */ }
  <div
    className="container-fluid footer py-5 wow fadeIn"
    data-wow-delay="0.2s"
  >
    <div className="container py-5">
      <div className="row g-5">

        {/* Contact Info */}
        <div className="col-md-6 col-lg-6 col-xl-3">
          <div className="footer-item d-flex flex-column">

            <h4 className="text-secondary mb-4">
              Contact Info
            </h4>

            <a href="#">
              <i className="fa fa-map-marker-alt me-2"></i>
              123 Street, New York, USA
            </a>

            <a href="mailto:info@example.com">
              <i className="fas fa-envelope me-2"></i>
              info@example.com
            </a>

            <a href="tel:+01234567890">
              <i className="fas fa-phone me-2"></i>
              +012 345 67890
            </a>

            <a href="tel:+01234567890" className="mb-3">
              <i className="fas fa-print me-2"></i>
              +012 345 67890
            </a>

            <div className="d-flex align-items-center">

              <i className="fas fa-share fa-2x text-secondary me-2"></i>

              <a className="btn mx-1" href="#">
                <i className="fab fa-facebook-f"></i>
              </a>

              <a className="btn mx-1" href="#">
                <i className="fab fa-twitter"></i>
              </a>

              <a className="btn mx-1" href="#">
                <i className="fab fa-instagram"></i>
              </a>

              <a className="btn mx-1" href="#">
                <i className="fab fa-linkedin-in"></i>
              </a>

            </div>
          </div>
        </div>


        {/* Opening Time */}
        <div className="col-md-6 col-lg-6 col-xl-3">
          <div className="footer-item d-flex flex-column">

            <h4 className="text-secondary mb-4">
              Opening Time
            </h4>

            <div className="mb-3">
              <h6 className="text-muted mb-0">
                Mon - Friday:
              </h6>
              <p className="text-white mb-0">
                09.00 am to 07.00 pm
              </p>
            </div>

            <div className="mb-3">
              <h6 className="text-muted mb-0">
                Saturday:
              </h6>
              <p className="text-white mb-0">
                10.00 am to 05.00 pm
              </p>
            </div>

            <div className="mb-3">
              <h6 className="text-muted mb-0">
                Vacation:
              </h6>
              <p className="text-white mb-0">
                All Sunday is our vac ation
              </p>
            </div>
                      
          </div>
        </div>


        {/* Our Services */}
        <div className="col-md-6 col-lg-6 col-xl-3"> 
          <div className="footer-item d-flex flex-column">

            <h4 className="text-secondary mb-4">
              Our Services
            </h4>

            <a href="#">
              <i className="fas fa-angle-right me-2"></i>
              Business
            </a>

            <a href="#">
              <i className="fas fa-angle-right me-2"></i>
              Evaluation
            </a>

            <a href="#">
              <i className="fas fa-angle-right me-2"></i>
              Migrate
            </a>

            <a href="#">
              <i className="fas fa-angle-right me-2"></i>
              Study
            </a>

            <a href="#">
              <i className="fas fa-angle-right me-2"></i>
              Counselling
            </a>

            <a href="#">
              <i className="fas fa-angle-right me-2"></i>
              Work / Career
            </a>

          </div>
        </div>


        {/* Newsletter */}
        <div className="col-md-6 col-lg-6 col-xl-3">
          <div className="footer-item">

            <h4 className="text-secondary mb-4">
              Newsletter
            </h4>

            <p className="text-white mb-3">
              Dolor amet sit justo amet elitr clita ipsum elitr est.
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>

            <div className="position-relative mx-auto rounded-pill">

              <input
                className="form-control border-0 rounded-pill w-100 py-3 ps-4 pe-5"
                type="text"
                placeholder="Enter your email"
              />

              <button
                type="button"
                className="btn btn-primary rounded-pill position-absolute top-0 end-0 py-2 mt-2 me-2"
              >
                SignUp
              </button>

            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
  {/* Footer End */ }

  {/* Back to Top Start */ }
  <a
    href="#"
    className="btn btn-primary btn-lg-square back-to-top"
    aria-label="Back to top"
  >
    <i className="fa fa-arrow-up"></i>
  </a>
  {/* Back to Top End */ }


    </>
  );
}

export default App;


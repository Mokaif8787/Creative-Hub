var MyClass = React.createClass({
    render: function() {
      return (
        <div>
          <meta charSet="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>Modern Website</title>
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" />
          <link rel="stylesheet" href="style.css" />
          <link rel="stylesheet" href="signup-styles.css" />
          <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
          {/* Navigation */}
          <nav className="navbar navbar-expand-lg fixed-top">
            <div className="container">
              <a className="navbar-brand" href="#">
                <span className="brand-text">Creative</span>
                <span className="brand-highlight">Hub</span>
              </a>
              <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <i className="fas fa-bars" />
              </button>
              <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ms-auto">
                  <li className="nav-item">
                    <a className="nav-link" href="#services">Services</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#about">About</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#contact">Contact</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#loginModal" data-bs-toggle="modal" data-bs-target="#loginModal">Login</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#signupModal" data-bs-toggle="modal" data-bs-target="#signupModal">Sign Up</a>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
          {/* Hero Section */}
          <header id="home" className="hero">
            <div className="hero-overlay" />
            <div className="hero-background">
              <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1" alt="Graduation celebration" className="hero-image" />
            </div>
            <div className="container hero-content">
              <div className="row align-items-center min-vh-100">
                <div className="col-lg-8 mx-auto text-center">
                  <div className="hero-text-wrapper">
                    <h1 className="hero-title">Welcome to Creative Hub</h1>
                    <div className="hero-subtitle">
                      <span className="typed-text">Your Gateway to</span>
                      <span className="typing-words">
                        <span>Success</span>
                        <span>Knowledge</span>
                        <span>Excellence</span>
                        <span>Growth</span>
                      </span>
                    </div>
                    <p className="hero-description">Empowering students with quality education, career opportunities, and comprehensive resources all in one place.</p>
                    <div className="hero-buttons">
                      <a href="#services" className="hero-btn primary-btn">
                        <span className="btn-content">
                          <i className="fas fa-compass" />
                          Explore Services
                        </span>
                      </a>
                      <a href="#about" className="hero-btn secondary-btn">
                        <span className="btn-content">
                          <i className="fas fa-info-circle" />
                          Learn More
                        </span>
                      </a>
                    </div>
                    <div className="hero-stats">
                      <div className="stat-item">
                        <span className="stat-icon"><i className="fas fa-users" /></span>
                        <span className="stat-number">5000+</span>
                        <span className="stat-label">Active Users</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-icon"><i className="fas fa-book-reader" /></span>
                        <span className="stat-number">1000+</span>
                        <span className="stat-label">Resources</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-icon"><i className="fas fa-certificate" /></span>
                        <span className="stat-number">100+</span>
                        <span className="stat-label">Courses</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-scroll-indicator">
              <a href="#about" className="scroll-down">
                <i className="fas fa-chevron-down" />
              </a>
            </div>
          </header>
          {/* Services Section */}
          <section id="services" className="section">
            <div className="container text-center">
              <h2 className="section-title">OUR SERVICES</h2>
              <div className="row g-4">
                <div className="col-md-4">
                  <div className="service-card">
                    <div className="card-body">
                      <div className="service-icon">
                        <i className="fas fa-book-reader" />
                      </div>
                      <h3 className="service-title">Contents</h3>
                      <p className="service-description">Access our extensive library of books and study materials.</p>
                      <div className="service-stats">
                        <div className="stat-item">
                          <span className="stat-number">1000+</span>
                          <span className="stat-label">Books</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-number">8</span>
                          <span className="stat-label">Categories</span>
                        </div>
                      </div>
                      <a href="contents.html" className="service-button contents-btn">
                        <span className="button-content">
                          <i className="fas fa-book" />
                          Find Books
                        </span>
                        <span className="button-icon">
                          <i className="fas fa-arrow-right" />
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="service-card">
                    <div className="card-body">
                      <div className="service-icon">
                        <i className="fas fa-briefcase" />
                      </div>
                      <h3 className="service-title">Jobs</h3>
                      <p className="service-description">Discover career opportunities and job listings.</p>
                      <div className="service-stats">
                        <div className="stat-item">
                          <span className="stat-number">500+</span>
                          <span className="stat-label">Openings</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-number">50+</span>
                          <span className="stat-label">Companies</span>
                        </div>
                      </div>
                      <a href="Jobs.html" target="_blank" className="service-button jobs-btn">
                        <span className="button-content">
                          <i className="fas fa-search" />
                          Find Jobs
                        </span>
                        <span className="button-icon">
                          <i className="fas fa-arrow-right" />
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="service-card">
                    <div className="card-body">
                      <div className="service-icon">
                        <i className />
                      </div>
                      <h3 className="service-title">Course</h3>
                      <p className="service-description">Browse and enroll in our educational courses.</p>
                      <div className="service-stats">
                        <div className="stat-item">
                          <span className="stat-number">100+</span>
                          <span className="stat-label">Courses</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-number">20+</span>
                          <span className="stat-label">Categories</span>
                        </div>
                      </div>
                      <a href="select_course.html" className="service-button course-btn">
                        <span className="button-content">
                          <i className="fas fa-laptop" />
                          Select Course
                        </span>
                        <span className="button-icon">
                          <i className="fas fa-arrow-right" />
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* About Section */}
          <section id="about" className="section about-section">
            <div className="container">
              <h2 className="section-title text-center">About Creative Hub</h2>
              <div className="row align-items-center g-5">
                <div className="col-lg-6">
                  <div className="about-content">
                    <div className="about-card">
                      <h3 className="about-subtitle">Who We Are</h3>
                      <p className="about-text">Creative Hub is a comprehensive platform dedicated to empowering students and young professionals. We believe in providing quality education, career opportunities, and resources all in one place.</p>
                      <div className="achievement-stats">
                        <div className="achievement-item">
                          <span className="achievement-number">5000+</span>
                          <span className="achievement-label">Active Users</span>
                        </div>
                        <div className="achievement-item">
                          <span className="achievement-number">100+</span>
                          <span className="achievement-label">Expert Mentors</span>
                        </div>
                        <div className="achievement-item">
                          <span className="achievement-number">95%</span>
                          <span className="achievement-label">Success Rate</span>
                        </div>
                      </div>
                    </div>
                    <div className="features-grid">
                      <div className="feature-item">
                        <div className="feature-icon">
                          <i className="fas fa-graduation-cap" />
                        </div>
                        <h4>Quality Education</h4>
                        <p>Access to premium study materials and expert-led courses</p>
                      </div>
                      <div className="feature-item">
                        <div className="feature-icon">
                          <i className="fas fa-users" />
                        </div>
                        <h4>Community Support</h4>
                        <p>Connect with peers and mentors for guidance</p>
                      </div>
                      <div className="feature-item">
                        <div className="feature-icon">
                          <i className="fas fa-briefcase" />
                        </div>
                        <h4>Career Growth</h4>
                        <p>Direct access to job opportunities and career counseling</p>
                      </div>
                      <div className="feature-item">
                        <div className="feature-icon">
                          <i className="fas fa-certificate" />
                        </div>
                        <h4>Certifications</h4>
                        <p>Industry-recognized certificates upon course completion</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="about-image-container">
                    <div className="about-image-card">
                      <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f" alt="Students collaborating" className="img-fluid main-image" />
                      <div className="experience-badge">
                        <span className="years">5+</span>
                        <span className="text">Years of Excellence</span>
                      </div>
                    </div>
                    <div className="about-cards-wrapper">
                      <div className="floating-card card-1">
                        <i className="fas fa-book-reader" />
                        <span>1000+ Books</span>
                      </div>
                      <div className="floating-card card-2">
                        <i className="fas fa-laptop-code" />
                        <span>100+ Courses</span>
                      </div>
                      <div className="floating-card card-3">
                        <i className="fas fa-user-graduate" />
                        <span>10000+ Graduates</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Contact Section */}
          <section id="contact" className="section contact-section">
            <div className="container">
              <h2 className="section-title text-center">GET IN TOUCH</h2>
              <div className="row justify-content-center g-4">
                <div className="col-md-6">
                  <div className="contact-info-card">
                    <div className="contact-info-item">
                      <div className="contact-icon">
                        <i className="fas fa-envelope" />
                      </div>
                      <div className="contact-details">
                        <h3>Email Us</h3>
                        <p>mokaifsiddiue175@gmail.com</p>
                        <a href="mailto:mokaifsiddiue175@gmail.com" className="contact-link">Send Email</a>
                      </div>
                    </div>
                    <div className="contact-info-item">
                      <div className="contact-icon">
                        <i className="fas fa-phone" />
                      </div>
                      <div className="contact-details">
                        <h3>Call Us</h3>
                        <p>+91 8787038719</p>
                        <a href="tel:+918787038719" className="contact-link">Make Call</a>
                      </div>
                    </div>
                    <div className="contact-info-item">
                      <div className="contact-icon">
                        <i className="fas fa-map-marker-alt" />
                      </div>
                      <div className="contact-details">
                        <h3>Visit Us</h3>
                        <p>Creative Hub Office, Tech Park</p>
                        <a href="#" className="contact-link">Get Directions</a>
                      </div>
                    </div>
                    <div className="social-links">
                      <a href="#" className="social-link facebook"><i className="fab fa-facebook-f" /></a>
                      <a href="#" className="social-link twitter"><i className="fab fa-twitter" /></a>
                      <a href="#" className="social-link linkedin"><i className="fab fa-linkedin-in" /></a>
                      <a href="#" className="social-link instagram"><i className="fab fa-instagram" /></a>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="contact-form-card">
                    <h3>Send Message</h3>
                    <form id="contactForm">
                      <div className="form-floating mb-3">
                        <input type="text" className="form-control" id="name" placeholder="Your Name" required />
                        <label htmlFor="name">Your Name</label>
                      </div>
                      <div className="form-floating mb-3">
                        <input type="email" className="form-control" id="contactEmail" placeholder="Your Email" required />
                        <label htmlFor="contactEmail">Your Email</label>
                      </div>
                      <div className="form-floating mb-3">
                        <input type="text" className="form-control" id="subject" placeholder="Subject" required />
                        <label htmlFor="subject">Subject</label>
                      </div>
                      <div className="form-floating mb-3">
                        <textarea className="form-control" id="message" placeholder="Your Message" style={{height: '120px'}} required defaultValue={""} />
                        <label htmlFor="message">Your Message</label>
                      </div>
                      <button type="submit" className="btn-send-message">
                        <span className="button-content">
                          Send Message
                          <i className="fas fa-paper-plane" />
                        </span>
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Footer */}
          <footer className="bg-dark text-white text-center py-3">
            <p>© 2025 Creative Hub. All Rights Reserved.</p>
          </footer>
          {/* Login Modal */}
          <div className="modal fade" id="loginModal" tabIndex={-1} aria-labelledby="loginModalLabel" aria-hidden="true">
            <div className="modal-dialog">
              <div className="modal-content bg-dark text-white">
                <div className="modal-header">
                  <h5 className="modal-title" id="loginModalLabel">Login</h5>
                  <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close" />
                </div>
                <div className="modal-body">
                  <form>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">Email address</label>
                      <input type="email" className="form-control" id="email" placeholder="Enter your email" />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="password" className="form-label">Password</label>
                      <input type="password" className="form-control" id="password" placeholder="Enter your password" />
                    </div>
                    <button type="submit" className="btn btn-primary w-100">Login</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
          {/* Signup Modal */}
          <div className="modal fade" id="signupModal" tabIndex={-1} aria-labelledby="signupModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title" id="signupModalLabel">Create Your Account</h5>
                  <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                </div>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6 border-end border-light">
                      <div className="signup-benefits">
                        <h6>Why Join Creative Hub?</h6>
                        <ul>
                          <li><i className="fas fa-check-circle" /> Access to premium educational content</li>
                          <li><i className="fas fa-check-circle" /> Personalized learning experience</li>
                          <li><i className="fas fa-check-circle" /> Connect with industry experts</li>
                          <li><i className="fas fa-check-circle" /> Regular updates on new courses</li>
                          <li><i className="fas fa-check-circle" /> Community support and networking</li>
                        </ul>
                      </div>
                      <div className="signup-testimonial">
                        <div className="testimonial-content">
                          <i className="fas fa-quote-left" />
                          <p>"Creative Hub has been instrumental in my career growth. The resources and community support are invaluable!"</p>
                          <div className="testimonial-author">
                            <div className="author-info">
                              <h6>Sarah Johnson</h6>
                              <small>Software Developer</small>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <form className="signup-form">
                        <div className="mb-3">
                          <label className="form-label">Full Name</label>
                          <div className="input-group">
                            <span className="input-group-text"><i className="fas fa-user" /></span>
                            <input type="text" className="form-control" placeholder="Enter your full name" required />
                          </div>
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Email Address</label>
                          <div className="input-group">
                            <span className="input-group-text"><i className="fas fa-envelope" /></span>
                            <input type="email" className="form-control" placeholder="Enter your email" required />
                          </div>
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Password</label>
                          <div className="input-group">
                            <span className="input-group-text"><i className="fas fa-lock" /></span>
                            <input type="password" className="form-control" id="signupPassword" placeholder="Create a password" required />
                          </div>
                          <div className="password-strength">
                            <small>Password strength:</small>
                            <div className="progress">
                              <div className="progress-bar bg-success" style={{width: '0%'}} />
                            </div>
                          </div>
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Confirm Password</label>
                          <div className="input-group">
                            <span className="input-group-text"><i className="fas fa-lock" /></span>
                            <input type="password" className="form-control" id="confirmPassword" placeholder="Confirm your password" required />
                          </div>
                        </div>
                        <div className="mb-3">
                          <label className="form-label">Field of Interest</label>
                          <div className="input-group">
                            <span className="input-group-text"><i className="fas fa-graduation-cap" /></span>
                            <select className="form-select" required>
                              <option value selected disabled>Choose your field</option>
                              <option value="computer-science">Computer Science</option>
                              <option value="engineering">Engineering</option>
                              <option value="mathematics">Mathematics</option>
                              <option value="physics">Physics</option>
                              <option value="chemistry">Chemistry</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                        </div>
                        <div className="form-check">
                          <input type="checkbox" className="form-check-input" id="termsCheck" required />
                          <label className="form-check-label" htmlFor="termsCheck">
                            I agree to the <a href="#" className="text-primary">Terms of Service</a> and <a href="#" className="text-primary">Privacy Policy</a>
                          </label>
                        </div>
                        <button type="submit" className="signup-submit-btn">
                          <i className="fas fa-user-plus me-2" />Create Account
                        </button>
                        <div className="text-center mt-3">
                          <small className="text-muted">Already have an account? <a href="#" data-bs-toggle="modal" data-bs-target="#loginModal" className="text-primary">Login here</a></small>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Navigation Script */}
        </div>
      );
    }
  });
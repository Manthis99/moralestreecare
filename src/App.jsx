import {
  BadgeCheck,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  TreePine,
  Truck
} from 'lucide-react';
import './index.css';

const phone = '224-856-5569';
const cleanPhone = phone.replaceAll('-', '');
const email = 'moralestreeservice08@gmail.com';
const address = '1025 Abbeywood Ct, Elgin, IL 60120';
const facebook = 'https://www.facebook.com/MoralesTreeService/';
const instagram = 'https://www.instagram.com/moralestreeservice08/?hl=en';
const yelp = 'https://www.yelp.com/biz/morales-tree-service-elgin';

const services = [
  {
    title: 'Tree Removal',
    image: '/images/green-lift-tree.jpg',
    desc: 'Remove hazardous, dead, storm-damaged, or poorly placed trees with the right crew, equipment, and cleanup plan.'
  },
  {
    title: 'Tree Trimming',
    image: '/images/climbing-tree-cut.jpg',
    desc: 'Clear rooflines, raise low limbs, thin heavy canopies, and reduce branch risk before small issues become expensive.'
  },
  {
    title: 'Stump Grinding',
    image: '/images/tree-log.jpg',
    desc: 'Grind stumps below grade so the yard is safer, cleaner, and ready for grass, mulch, planting, or a new project.'
  },
  {
    title: 'Land Clearing',
    image: '/images/uprooted-tree.jpg',
    desc: 'Clear brush, overgrowth, tree debris, and unwanted vegetation so the property becomes usable again.'
  },
  {
    title: 'Tree Planting',
    image: '/images/unsplash-tree.jpg',
    desc: 'Add the right trees in the right places with practical guidance for shade, curb appeal, and long-term growth.'
  },
  {
    title: 'Firewood',
    image: '/images/process-chip.webp',
    desc: 'Ask about available firewood when you call for tree work, removal, or seasonal cleanup.'
  }
];

const gallery = [
  ['/images/green-lift-tree.jpg', 'Tree removal with lift equipment'],
  ['/images/climbing-tree-cut.jpg', 'Arborist cutting branches'],
  ['/images/cutting-small-tree.jpg', 'Trimming smaller tree limbs'],
  ['/images/tree-removal.jpg', 'Tree removal work'],
  ['/images/uprooted-tree.jpg', 'Large tree removal project'],
  ['/images/tree-log.jpg', 'Cut tree logs after removal']
];

function Stars() {
  return (
    <div className="stars" aria-label="Five star rating">
      {[1, 2, 3, 4, 5].map((item) => (
        <Star key={item} fill="currentColor" size={20} />
      ))}
    </div>
  );
}

function App() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="container nav-container">
          <a className="logo" href="#top" aria-label="Morales Tree Service home">
            <TreePine className="logo-icon" size={32} />
            <span>Morales Tree Service</span>
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#about">Why Morales</a>
            <a href="#testimonials">Reviews</a>
            <a href="#contact">Contact</a>
          </div>
          <a href={`tel:${cleanPhone}`} className="btn btn-primary nav-phone">
            <Phone size={18} /> {phone}
          </a>
        </div>
      </nav>

      <section className="hero" id="top">
        <img
          src="/images/green-lift-tree.jpg"
          alt="Morales-style tree service crew working from a green lift"
          className="hero-bg"
        />
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <p className="hero-kicker">Elgin, Illinois tree service since 2008</p>
          <h1 className="hero-title">Tree problems handled before they become property problems.</h1>
          <p className="hero-subtitle">
            Morales Tree Service removes hazardous trees, trims unsafe limbs, grinds stumps, clears land, plants trees, and provides firewood with free estimates from a fully equipped, insured crew.
          </p>
          <div className="hero-actions">
            <a href={`tel:${cleanPhone}`} className="btn btn-primary">
              Call for a Free Estimate <ChevronRight size={20} />
            </a>
            <a href="#services" className="btn btn-outline">
              View Services
            </a>
          </div>
          <span className="response-note">Call now: {phone}</span>
        </div>
      </section>

      <div className="trust-bar section-bg">
        <div className="container trust-items">
          <div><CheckCircle2 size={18} color="var(--primary)" /> Fully equipped & insured</div>
          <div><BadgeCheck size={18} color="var(--primary)" /> Serving since 2008</div>
          <div><MapPin size={18} color="var(--primary)" /> Based in Elgin, IL</div>
          <div><CheckCircle2 size={18} color="var(--primary)" /> Free estimates</div>
        </div>
      </div>

      <section id="services" className="section section-bg">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Tree Services Built Around Safety and Cleanup</h2>
            <p className="section-subtitle">
              From hazardous removals to clean stump grinding, Morales Tree Service handles the heavy work with care for your property.
            </p>
          </div>

          <div className="grid grid-3">
            {services.map((service) => (
              <div className="service-card" key={service.title}>
                <img src={service.image} alt={service.title} className="service-image" />
                <div className="service-content">
                  <div className="service-icon">
                    <TreePine size={24} />
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.desc}</p>
                  <a href={`tel:${cleanPhone}`} className="service-link">
                    Quote this service <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container grid grid-2" style={{ alignItems: 'center' }}>
          <div>
            <h2 className="section-title">Why Choose Morales?</h2>
            <p className="section-subtitle left-subtitle">
              Tree work feels risky because it is. The new page puts trust signals next to the action: experience, insurance, clear estimates, and cleanup.
            </p>

            <div className="feature-list">
              <div className="feature-item">
                <ShieldCheck className="feature-icon" size={24} />
                <div>
                  <h4 className="feature-item-title">Fully Equipped & Insured</h4>
                  <p className="feature-item-desc">A prepared crew and insured service help protect your property from start to finish.</p>
                </div>
              </div>
              <div className="feature-item">
                <Clock className="feature-icon" size={24} />
                <div>
                  <h4 className="feature-item-title">Clear Next Step</h4>
                  <p className="feature-item-desc">Every high-intent section points to calling for a free estimate.</p>
                </div>
              </div>
              <div className="feature-item">
                <Truck className="feature-icon" size={24} />
                <div>
                  <h4 className="feature-item-title">Cleanup-Oriented Crew</h4>
                  <p className="feature-item-desc">Removal, trimming, stump grinding, land clearing, and debris handling are framed as one finished job.</p>
                </div>
              </div>
            </div>

            <a href={`tel:${cleanPhone}`} className="btn btn-primary about-cta">
              Call {phone}
            </a>
          </div>

          <div className="trust-image-wrapper">
            <img src="/images/cutting-small-tree.jpg" alt="Tree cutting and trimming work" className="trust-image" />
            <div className="trust-badge">
              <div className="trust-badge-number">18+</div>
              <div className="trust-badge-copy">
                Years of <br />Experience
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="section section-bg">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">A Simple Estimate Process</h2>
            <p className="section-subtitle">
              Get a clear plan before work begins, then let the crew handle the cutting, grinding, chipping, and cleanup.
            </p>
          </div>
          <div className="grid grid-4 process-grid">
            <div className="process-card text-center">
              <img src="/images/process-climb.webp" alt="Call Morales Tree Service" />
              <h3 className="service-title">1. Call</h3>
              <p className="service-desc">Describe the tree, stump, or clearing project and share the property location.</p>
            </div>
            <div className="process-card text-center">
              <img src="/images/process-cut.webp" alt="Tree cutting work" />
              <h3 className="service-title">2. Review</h3>
              <p className="service-desc">Morales reviews risk, access, equipment needs, timing, and cleanup.</p>
            </div>
            <div className="process-card text-center">
              <img src="/images/process-chip.webp" alt="Chipping branches" />
              <h3 className="service-title">3. Estimate</h3>
              <p className="service-desc">You get a clear estimate before the crew starts work.</p>
            </div>
            <div className="process-card text-center">
              <img src="/images/process-grind.webp" alt="Stump grinding" />
              <h3 className="service-title">4. Cleanup</h3>
              <p className="service-desc">The job finishes with grinding, chipping, hauling, or cleanup as scoped.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="section section-bg">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Work Gallery</h2>
            <p className="section-subtitle">
              See the kind of tree removal, trimming, cutting, and cleanup work Morales Tree Service can help with.
            </p>
          </div>
          <div className="grid grid-3 gallery-grid">
            {gallery.map(([src, alt]) => (
              <img key={src} src={src} alt={alt} />
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Reviews and Customer Confidence</h2>
            <p className="section-subtitle">
              Homeowners call Morales when they want fair pricing, a dependable crew, and tree work cleaned up the right way.
            </p>
          </div>

          <div className="grid grid-3">
            <div className="testimonial-card">
              <Stars />
              <p className="quote">
                "I highly recommend Morales Tree Service. They showed up as promised and did a great job! And they were fairly priced also."
              </p>
              <div className="author">
                <div className="author-avatar">Y</div>
                <div>
                  <div className="author-name">Yvonne S.</div>
                  <div className="author-meta">St. Charles</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card proof-card">
              <div className="stars">
                <ShieldCheck size={20} />
                <CheckCircle2 size={20} />
                <Truck size={20} />
              </div>
              <p className="quote">
                Fully equipped and insured tree service for removals, trimming, stump grinding, land clearing, planting, and firewood.
              </p>
              <div className="author">
                <div className="author-avatar">M</div>
                <div>
                  <div className="author-name">Morales Tree Service</div>
                  <div className="author-meta">Since 2008</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card proof-card">
              <div className="stars">
                <Phone size={20} />
                <Clock size={20} />
                <BadgeCheck size={20} />
              </div>
              <p className="quote">
                Call for a free estimate and get a clear next step for hazardous trees, overgrown branches, stumps, and clearing projects.
              </p>
              <div className="author">
                <div className="author-avatar">$</div>
                <div>
                  <div className="author-name">Free Estimates</div>
                  <div className="author-meta">Call {phone}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-banner-content">
          <h2 className="cta-banner-title">Do not wait for a risky tree to get worse.</h2>
          <p className="cta-banner-desc">
            Call Morales Tree Service for a free estimate on removal, trimming, land clearing, stump grinding, planting, or firewood.
          </p>
          <a href={`tel:${cleanPhone}`} className="btn btn-white">
            Call {phone}
          </a>
        </div>
      </section>

      <section id="estimate" className="section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Request a Free Estimate</h2>
            <p className="section-subtitle">
              Tell Morales what needs to be removed, trimmed, ground, planted, or cleared. For the fastest response, call directly.
            </p>
          </div>

          <div className="estimate-panel">
            <form className="quote-form" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-2 form-grid">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Name *</label>
                  <input type="text" id="name" required className="form-control" />
                </div>
                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Phone Number *</label>
                  <input type="tel" id="phone" required className="form-control" />
                </div>
              </div>

              <div className="grid grid-2 form-grid">
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input type="email" id="email" className="form-control" />
                </div>
                <div className="form-group">
                  <label htmlFor="service" className="form-label">Service Needed</label>
                  <select id="service" className="form-control">
                    {services.map((service) => (
                      <option key={service.title}>{service.title}</option>
                    ))}
                    <option>Emergency / storm damage</option>
                  </select>
                </div>
              </div>

              <div className="form-group form-spacing">
                <label htmlFor="description" className="form-label">Project Description</label>
                <textarea id="description" rows="4" className="form-control" placeholder="Tell us what needs to be removed, trimmed, ground, planted, or cleared."></textarea>
              </div>

              <a href={`tel:${cleanPhone}`} className="btn btn-primary form-call-button">
                Call Instead: {phone}
              </a>
            </form>
          </div>
        </div>
      </section>

      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">
                <TreePine size={28} color="var(--primary)" />
                <span>Morales Tree Service</span>
              </div>
              <p className="footer-desc">
                Tree removal, trimming, land clearing, stump grinding, tree planting, firewood, and free estimates for Elgin and surrounding communities.
              </p>
              <div className="social-links">
                <a href={facebook} target="_blank" rel="noreferrer" aria-label="Morales Tree Service on Facebook">FB</a>
                <a href={yelp} target="_blank" rel="noreferrer" aria-label="Morales Tree Service on Yelp">YP</a>
                <a href={instagram} target="_blank" rel="noreferrer" aria-label="Morales Tree Service on Instagram"><Camera size={16} /></a>
              </div>
            </div>

            <div>
              <h4 className="footer-title">Quick Links</h4>
              <div className="footer-links">
                <a href="#services">Services</a>
                <a href="#about">Why Morales</a>
                <a href="#gallery">Work Gallery</a>
                <a href="#estimate">Free Estimate</a>
              </div>
            </div>

            <div>
              <h4 className="footer-title">Contact Us</h4>
              <div className="footer-contact">
                <a className="contact-item" href={`tel:${cleanPhone}`}>
                  <Phone size={20} />
                  <span>{phone}</span>
                </a>
                <a className="contact-item" href={`mailto:${email}`}>
                  <Mail size={20} />
                  <span>{email}</span>
                </a>
                <div className="contact-item">
                  <MapPin size={20} />
                  <span>{address}</span>
                </div>
                <div className="contact-item">
                  <Clock size={20} />
                  <span>Call for current scheduling and emergency availability.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Morales Tree Service. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

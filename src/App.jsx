import { useEffect, useState } from 'react';
import './App.css';

function useScrollReveal(selector, dependency = null) {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px 100px 0px"
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [selector, dependency]);
}

const foodItems = [
  {
    id: 1,
    name: "Truffle Mushroom Soup",
    category: "Starters",
    price: 249,
    description: "Creamy wild mushroom soup with aromatic truffle oil.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
    tag: "CHEF'S SPECIAL"
  },
  {
    id: 2,
    name: "Classic Bruschetta",
    category: "Starters",
    price: 199,
    description: "Toasted bread topped with fresh tomatoes and basil.",
    image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=700",
    tag: "POPULAR"
  },
  {
    id: 3,
    name: "Creamy Alfredo Pasta",
    category: "Main Course",
    price: 399,
    description: "Italian pasta tossed in a rich and creamy sauce.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700",
    tag: "BESTSELLER"
  },
  {
    id: 4,
    name: "Grilled Gourmet Steak",
    category: "Main Course",
    price: 699,
    description: "Perfectly grilled steak served with seasonal vegetables.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700",
    tag: "CHEF'S SPECIAL"
  },
  {
    id: 5,
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: 249,
    description: "Warm chocolate cake with a rich molten centre.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
    tag: "POPULAR"
  },
  {
    id: 6,
    name: "Classic Tiramisu",
    category: "Desserts",
    price: 279,
    description: "Italian coffee-flavoured dessert with mascarpone.",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=700",
    tag: "SIGNATURE"
  },
  {
    id: 7,
    name: "Fresh Berry Mocktail",
    category: "Drinks",
    price: 179,
    description: "Refreshing berry blend with mint and citrus.",
    image: "https://quickpreprecipes.com/wp-content/uploads/2025/08/berry-mocktail_9547-1024x768.jpg",
    tag: "REFRESHING"
  },
  {
    id: 8,
    name: "Iced Caramel Coffee",
    category: "Drinks",
    price: 159,
    description: "Chilled coffee with smooth caramel sweetness.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700",
    tag: "POPULAR"
  }
];

const categories = [
  "All",
  "Starters",
  "Main Course",
  "Desserts",
  "Drinks"
];

function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");
    useScrollReveal(".food-card, .food-card .food-image", activeCategory);

  const filteredItems =
    activeCategory === "All"
      ? foodItems
      : foodItems.filter(
          (item) => item.category === activeCategory
        );

  return (
    <section className="menu-section" id="menu">

      {/* Menu Heading */}
      <div className="menu-heading">
        <p className="eyebrow">A WORLD OF FLAVOURS</p>

        <h2>
          Explore Our <span>Menu.</span>
        </h2>

        <p className="menu-subtitle">
          Discover thoughtfully crafted dishes made with
          passion, fresh ingredients and a touch of creativity.
        </p>
      </div>

      {/* Category Filters */}
      <div className="menu-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? "filter-button active"
                : "filter-button"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Food Cards */}
      <div className="food-grid">

        {filteredItems.map((item) => (
          <article className="food-card" key={item.id}>

            <div className="food-image-wrapper">
              <img
                src={item.image}
                alt={item.name}
                className="food-image"
                loading="lazy"
              />

              <span className="food-tag">
                {item.tag}
              </span>
            </div>

            <div className="food-details">

              <div className="food-title-row">
                <h3>{item.name}</h3>
                <span className="food-price">
                  ₹{item.price}
                </span>
              </div>

              <p>{item.description}</p>

              <div className="food-card-bottom">
                <span className="food-category">
                  {item.category}
                </span>

                <a href="#reservation">
                  BOOK TABLE ↗
                </a>
              </div>

            </div>

          </article>
        ))}

      </div>

      {/* Menu Footer */}
      <div className="menu-bottom">
        <p>
          Showing {filteredItems.length} delicious dishes
        </p>

        <a href="#reservation" className="primary-button">
          Reserve Your Table ↗
        </a>
      </div>

    </section>
  );
}


const galleryItems = [
  {
    id: 1,
    title: "Signature Cuisine",
    category: "Food",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200"
  },
  {
    id: 2,
    title: "Elegant Dining",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200"
  },
  {
    id: 3,
    title: "Culinary Art",
    category: "Food",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200"
  },
  {
    id: 4,
    title: "Our Restaurant",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200"
  },
  {
    id: 5,
    title: "Chef's Creation",
    category: "Experience",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1200"
  },
  {
    id: 6,
    title: "Sweet Moments",
    category: "Food",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200"
  },
  {
    id: 7,
    title: "Fine Dining",
    category: "Interior",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200"
  },
  {
    id: 8,
    title: "The Dining Experience",
    category: "Experience",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1200"
  }
];

const galleryCategories = [
  "All",
  "Food",
  "Interior",
  "Experience"
];

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

   useScrollReveal(".gallery-card", activeCategory);
  const filteredImages =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );

  function showNextImage() {
    const currentIndex = filteredImages.findIndex(
      (item) => item.id === selectedImage.id
    );

    const nextIndex = (currentIndex + 1) % filteredImages.length;

    setSelectedImage(filteredImages[nextIndex]);
  }

  function showPreviousImage() {
    const currentIndex = filteredImages.findIndex(
      (item) => item.id === selectedImage.id
    );

    const previousIndex =
      (currentIndex - 1 + filteredImages.length) %
      filteredImages.length;

    setSelectedImage(filteredImages[previousIndex]);
  }

  return (
    <section className="gallery-section" id="gallery">

      {/* Gallery Heading */}
      <div className="gallery-heading">
        <p className="eyebrow">A GLIMPSE INTO ASTRIX</p>

        <h2>
          Moments Worth <span>Remembering.</span>
        </h2>

        <p>
          Explore the flavours, atmosphere and experiences
          that make every visit to ASTRIX special.
        </p>
      </div>

      {/* Gallery Filters */}
      <div className="gallery-filters">
        {galleryCategories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? "gallery-filter active"
                : "gallery-filter"
            }
            onClick={() => {
              setActiveCategory(category);
              setSelectedImage(null);
            }}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="gallery-grid">

        {filteredImages.map((item) => (
          <button
            type="button"
            className="gallery-card"
            key={item.id}
            onClick={() => setSelectedImage(item)}
            aria-label={`View ${item.title}`}
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
            />

            <div className="gallery-overlay">
              <span className="gallery-category">
                {item.category}
              </span>

              <div className="gallery-card-bottom">
                <h3>{item.title}</h3>
                <span className="gallery-zoom">↗</span>
              </div>
            </div>
          </button>
        ))}

      </div>

      <div className="gallery-footer">
        <p>
          CAPTURING THE ART OF EXTRAORDINARY DINING
        </p>
      </div>

      {/* Lightbox Popup */}
      {selectedImage && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image viewer"
          >
            ×
          </button>

          <button
            type="button"
            className="lightbox-arrow previous"
            onClick={(event) => {
              event.stopPropagation();
              showPreviousImage();
            }}
            aria-label="Previous image"
          >
            ‹
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
            />

            <div className="lightbox-caption">
              <div>
                <span>{selectedImage.category}</span>
                <h3>{selectedImage.title}</h3>
              </div>

              <p>
                {filteredImages.findIndex(
                  (item) => item.id === selectedImage.id
                ) + 1} / {filteredImages.length}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="lightbox-arrow next"
            onClick={(event) => {
              event.stopPropagation();
              showNextImage();
            }}
            aria-label="Next image"
          >
            ›
          </button>

        </div>
      )}

    </section>
  );
}


function Reservation() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    occasion: "",
    requests: ""
  });

  const [reservations, setReservations] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("lumiereReservations")
      ) || [];
    } catch {
      return [];
    }
  });

  const [confirmation, setConfirmation] = useState(null);

  // Get today's local date
  function getToday() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  // Update form fields
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  // Submit reservation
  function handleSubmit(event) {
    event.preventDefault();

    if (formData.date < getToday()) {
      alert("Please select today or a future date.");
      return;
    }

    const booking = {
      ...formData,
      id: `LUM-${Date.now()}`,
      bookedAt: new Date().toISOString(),
      status: "Saved locally"
    };

    const updatedReservations = [
      ...reservations,
      booking
    ];

    try {
      localStorage.setItem(
        "lumiereReservations",
        JSON.stringify(updatedReservations)
      );

      setReservations(updatedReservations);
      setConfirmation(booking);

      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: "2",
        occasion: "",
        requests: ""
      });

    } catch {
      alert("Unable to save your reservation. Please check your browser storage.");
    }
  }

  return (
    <section className="reservation-section" id="reservation">

      <div className="reservation-container">

        {/* Left Information */}
        <div className="reservation-info">

          <p className="eyebrow">
            YOUR TABLE AWAITS
          </p>

          <h2>
            Make Every Moment
            <br />
            <span>Special.</span>
          </h2>

          <p className="reservation-description">
            Whether it's a romantic dinner, a family gathering
            or a special celebration, we're here to make your
            dining experience unforgettable.
          </p>

          <div className="reservation-details">

            <div className="reservation-detail-item">
              <span className="detail-icon">✦</span>
              <div>
                <h3>Opening Hours</h3>
                <p>Monday – Sunday</p>
                <p>12:00 PM – 11:00 PM</p>
              </div>
            </div>

            <div className="reservation-detail-item">
              <span className="detail-icon">✦</span>
              <div>
                <h3>Location</h3>
                <p>Chennai, Tamil Nadu</p>
                <p>India</p>
              </div>
            </div>

            <div className="reservation-detail-item">
              <span className="detail-icon">✦</span>
              <div>
                <h3>Dining Experience</h3>
                <p>Elegant atmosphere</p>
                <p>Exceptional hospitality</p>
              </div>
            </div>

          </div>

          <div className="reservation-note">
            <span>✧</span>
            <p>
              Great food deserves great company.
              Reserve your experience today.
            </p>
          </div>

        </div>

        {/* Reservation Form */}
        <div className="reservation-form-wrapper">

          {confirmation ? (

            <div className="booking-success">

              <div className="success-icon">✓</div>

              <p className="eyebrow">
                RESERVATION SAVED
              </p>

              <h2>
                Thank You,
                <br />
                <span>{confirmation.name}!</span>
              </h2>

              <p className="success-description">
                Your reservation details have been
                successfully saved in this browser.
              </p>

              <div className="booking-reference">
                <span>BOOKING REFERENCE</span>
                <strong>{confirmation.id}</strong>
              </div>

              <div className="booking-summary">
                <div>
                  <span>Date</span>
                  <strong>{confirmation.date}</strong>
                </div>

                <div>
                  <span>Time</span>
                  <strong>{confirmation.time}</strong>
                </div>

                <div>
                  <span>Guests</span>
                  <strong>{confirmation.guests}</strong>
                </div>

                <div>
                  <span>Email</span>
                  <strong>{confirmation.email}</strong>
                </div>
              </div>

              <button
                type="button"
                className="primary-button another-booking"
                onClick={() => setConfirmation(null)}
              >
                Make Another Reservation ↗
              </button>

            </div>

          ) : (

            <>
              <div className="form-heading">
                <p className="eyebrow">
                  RESERVE YOUR EXPERIENCE
                </p>

                <h2>Book a Table</h2>

                <p>
                  Fill in your details to save your reservation.
                </p>
              </div>

              <form
                className="reservation-form"
                onSubmit={handleSubmit}
              >

                <div className="form-row">

                  <div className="form-group">
                    <label htmlFor="customer-name">
                      Full Name *
                    </label>

                    <input
                      id="customer-name"
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      minLength={2}
                      maxLength={60}
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="customer-email">
                      Email Address *
                    </label>

                    <input
                      id="customer-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />
                  </div>

                </div>

                <div className="form-row">

                  <div className="form-group">
                    <label htmlFor="customer-phone">
                      Phone Number *
                    </label>

                    <input
                      id="customer-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      pattern="[0-9]{10}"
                      title="Enter a 10-digit phone number"
                      maxLength={10}
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="guest-count">
                      Number of Guests *
                    </label>

                    <select
                      id="guest-count"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(
                        (number) => (
                          <option
                            key={number}
                            value={number}
                          >
                            {number} {number === 1 ? "Guest" : "Guests"}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                </div>

                <div className="form-row">

                  <div className="form-group">
                    <label htmlFor="booking-date">
                      Reservation Date *
                    </label>

                    <input
                      id="booking-date"
                      type="date"
                      name="date"
                      min={getToday()}
                      value={formData.date}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="booking-time">
                      Reservation Time *
                    </label>

                    <select
                      id="booking-time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a time</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="01:00 PM">01:00 PM</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="04:00 PM">04:00 PM</option>
                      <option value="05:00 PM">05:00 PM</option>
                      <option value="06:00 PM">06:00 PM</option>
                      <option value="07:00 PM">07:00 PM</option>
                      <option value="08:00 PM">08:00 PM</option>
                      <option value="09:00 PM">09:00 PM</option>
                      <option value="10:00 PM">10:00 PM</option>
                    </select>
                  </div>

                </div>

                <div className="form-group">
                  <label htmlFor="booking-occasion">
                    Special Occasion
                  </label>

                  <select
                    id="booking-occasion"
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                  >
                    <option value="">Select an occasion (optional)</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Business Dinner">Business Dinner</option>
                    <option value="Family Gathering">Family Gathering</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="special-requests">
                    Special Requests
                  </label>

                  <textarea
                    id="special-requests"
                    name="requests"
                    rows="3"
                    placeholder="Any special requirements? (Optional)"
                    value={formData.requests}
                    onChange={handleChange}
                    maxLength={500}
                  />
                </div>

                <button
                  type="submit"
                  className="reservation-submit"
                >
                  Confirm Reservation <span>↗</span>
                </button>

                <p className="form-disclaimer">
                  * Required fields. This demo saves reservations
                  locally in your browser.
                </p>

              </form>
            </>

          )}

        </div>

      </div>

    </section>
  );
}


function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [success, setSuccess] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newMessage = {
      ...formData,
      id: `MSG-${Date.now()}`,
      submittedAt: new Date().toISOString()
    };

    try {
      const existingMessages = JSON.parse(
        localStorage.getItem("lumiereMessages") || "[]"
      );

      localStorage.setItem(
        "lumiereMessages",
        JSON.stringify([...existingMessages, newMessage])
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

      setSuccess(true);
    } catch {
      alert("Unable to save your message. Please check browser storage.");
    }
  }

  return (
    <section className="contact-section" id="contact">

      {/* Heading */}
      <div className="contact-heading">
        <p className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</p>

        <h2>
          Let's Start a <span>Conversation.</span>
        </h2>

        <p>
          Have a question, a special request or simply want to
          say hello? Get in touch with our team.
        </p>
      </div>

      <div className="contact-container">

        {/* Contact Information */}
        <div className="contact-info">

          <h3>Get In Touch</h3>

          <p className="contact-info-description">
            We're always happy to connect with our guests.
            Reach out to us using the details below.
          </p>

          <div className="contact-info-item">
            <span className="contact-icon">⌖</span>
            <div>
              <h4>Our Location</h4>
              <p>Chennai, Tamil Nadu, India</p>
            </div>
          </div>

          <div className="contact-info-item">
            <span className="contact-icon">☎</span>
            <div>
              <h4>Phone Number</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-info-item">
            <span className="contact-icon">✉</span>
            <div>
              <h4>Email Address</h4>
              <p>hello@astrix-demo.com</p>
            </div>
          </div>

          <div className="contact-info-item">
            <span className="contact-icon">◷</span>
            <div>
              <h4>Opening Hours</h4>
              <p>Monday – Sunday</p>
              <p>12:00 PM – 11:00 PM</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="contact-socials">
            <h4>Follow Our Journey</h4>

            <div className="social-links">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram ↗
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
              >
                Facebook ↗
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
              >
                YouTube ↗
              </a>
            </div>
          </div>

        </div>

        {/* Contact Form */}
        <div className="contact-form-wrapper">

          <div className="contact-form-heading">
            <p className="eyebrow">SEND US A MESSAGE</p>
            <h3>How Can We Help?</h3>
          </div>

          {success && (
            <div className="contact-success">
              <span>✓</span>
              Your message has been saved successfully!
            </div>
          )}

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <div className="form-group">
              <label htmlFor="contact-name">Your Name *</label>

              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                minLength={2}
                maxLength={60}
                autoComplete="name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email Address *</label>

              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject *</label>

              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="What is this regarding?"
                value={formData.subject}
                onChange={handleChange}
                maxLength={100}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Your Message *</label>

              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                minLength={10}
                maxLength={1000}
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit"
            >
              Send Message <span>↗</span>
            </button>

            <p className="contact-disclaimer">
              Your message is stored locally in this demo.
            </p>

          </form>

        </div>

      </div>

      {/* Google Maps */}
      <div className="contact-map-heading">
        <p className="eyebrow">FIND US HERE</p>
        <h3>Visit <span>ASTRIX.</span></h3>
      </div>

      <div className="contact-map">
        <iframe
          title="Map showing Chennai, Tamil Nadu"
          src="https://maps.google.com/maps?q=Chennai%2C%20Tamil%20Nadu%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

    </section>
  );
}


function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <a href="#" className="footer-logo">ASTRIX<span>.</span></a>
          <p>
            Experience exceptional dining where passion,
            creativity, and unforgettable flavours come together.
          </p>

          <div className="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer">YouTube</a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">Our Story</a>
          <a href="#menu">Our Menu</a>
          <a href="#reservation">Reservations</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-hours">
          <h3>Opening Hours</h3>
          <p>Monday – Sunday</p>
          <p>12:00 PM – 11:00 PM</p>
          <p className="footer-note">Open every day</p>
        </div>

        <div className="footer-contact">
          <h3>Get In Touch</h3>
          <p>Chennai, Tamil Nadu, India</p>
          <p>+91 98765 43210</p>
          <p>hello@astrix-demo.com</p>
          <a href="#contact">Send us a message →</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ASTRIX Restaurant. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}



function App() {

 useScrollReveal(
  ".hero, .about-image-wrapper, .about-main-image, .chef-image"
);
  return (
    <div className="website">

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo">
          ASTRIX<span>.</span>
          <small>MODERN DINING</small>
        </a>

        <nav className="nav-links">
  <a href="#home">Home</a>
  <a href="#about">Our Story</a>
  <a href="#menu">Menu</a>
  <a href="#reservation">Reservation</a>
  <a href="#gallery">Gallery</a>
  <a href="#contact">Contact</a>
</nav>
        <a href="#reservation" className="nav-button">
          Book a Table ↗
        </a>
      </header>

      {/* Hero Section */}
      <main>
        <section className="hero" id="home">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <p className="eyebrow">
              ✦ &nbsp; AN EXPERIENCE BEYOND TASTE &nbsp; ✦
            </p>

            <h1>
              A Taste of
              <br />
              <span>Elegance.</span>
            </h1>

            <p className="hero-description">
              Discover exceptional flavours, thoughtful ingredients
              and unforgettable moments at ASTRIX.
            </p>

            <div className="hero-buttons">
              <a href="#menu" className="primary-button">
                Explore Our Menu <span>↗</span>
              </a>

              <a href="#about" className="secondary-button">
                Discover Our Story
              </a>
            </div>
          </div>

          <div className="hero-bottom">
            <span>EST. 2026 — CHENNAI, INDIA</span>
            <span>SCROLL TO DISCOVER ↓</span>
          </div>
        </section>

        
{/* ABOUT US SECTION */}
<section className="about-section" id="about">

  <div className="about-container">

    {/* Left Image */}
    <div className="about-image-wrapper">
      <img
        src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1000"
        alt="Elegant restaurant dining experience"
        className="about-main-image"
      />

      <div className="about-image-label">
        <span>✦</span>
        <p>PASSION IN EVERY DETAIL</p>
      </div>
    </div>

    {/* Right Content */}
    <div className="about-content">

      <p className="eyebrow">OUR STORY & PASSION</p>

      <h2>
        More Than Dining.
        <br />
        <span>A Beautiful Experience.</span>
      </h2>

      <p className="about-description">
        At ASTRIX, we believe that exceptional dining begins
        with a passion for great food and a love for bringing
        people together.
      </p>

      <p className="about-description">
        Founded in 2026 in Chennai, our restaurant was created
        with one simple vision — to transform every meal into
        a memorable experience. From carefully selected
        ingredients to beautifully presented dishes, every
        detail reflects our commitment to excellence.
      </p>

      <div className="about-divider"></div>

      {/* Restaurant Values */}
      <div className="about-values">

        <div className="value-item">
          <span>01</span>
          <div>
            <h3>Fresh Ingredients</h3>
            <p>Quality ingredients, thoughtfully selected.</p>
          </div>
        </div>

        <div className="value-item">
          <span>02</span>
          <div>
            <h3>Creative Cuisine</h3>
            <p>Unique flavours crafted with passion.</p>
          </div>
        </div>

        <div className="value-item">
          <span>03</span>
          <div>
            <h3>Warm Hospitality</h3>
            <p>Making every guest feel special.</p>
          </div>
        </div>

      </div>

      <a href="#menu" className="about-link">
        EXPLORE OUR MENU <span>↗</span>
      </a>

    </div>
  </div>

  {/* Restaurant Statistics */}
  <div className="about-stats">

    <div className="stat-item">
      <h3>100<span>+</span></h3>
      <p>CREATIVE DISHES</p>
    </div>

    <div className="stat-item">
      <h3>20<span>+</span></h3>
      <p>EXPERIENCED TEAM MEMBERS</p>
    </div>

    <div className="stat-item">
      <h3>100<span>%</span></h3>
      <p>PASSION FOR QUALITY</p>
    </div>

    <div className="stat-item">
      <h3>2026</h3>
      <p>OUR BEGINNING</p>
    </div>

  </div>

</section>

{/* OUR CHEF SECTION */}
<section className="chef-section">

  <div className="chef-image">
    <img
      src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1000"
      alt="Professional chef preparing food"
    />
  </div>

  <div className="chef-content">
    <p className="eyebrow">THE ART BEHIND THE FLAVOUR</p>

    <h2>
      Crafted with
      <br />
      <span>Passion & Precision.</span>
    </h2>

    <p>
      Behind every unforgettable dish is a passion for
      creativity, precision and exceptional ingredients.
      Our culinary team brings imagination and dedication
      to every plate we serve.
    </p>

    <div className="chef-signature">
      <span>✦</span>
      <p>THE ASTRIX CULINARY TEAM</p>
    </div>
  </div>

</section>

{/* Interactive Food Menu */}
<Menu />

{/* Table Reservation System */}
<Reservation />

{/* Restaurant Gallery */}
<Gallery />

{/* Contact Information */}
 <Contact />

      </main>

      {/* Footer */}
<Footer />

    </div>
  );
}

export default App;

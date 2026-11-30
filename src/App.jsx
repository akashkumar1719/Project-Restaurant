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
  // TRADITIONAL BREAKFAST
  {
    id: 1,
    name: "Kanchipuram Idli",
    category: "Breakfast",
    price: 149,
    description: "Soft steamed idlis seasoned with pepper, cumin and aromatic spices.",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=700",
    tag: "TRADITIONAL"
  },
  {
    id: 2,
    name: "Ghee Ven Pongal",
    category: "Breakfast",
    price: 169,
    description: "Comforting rice and lentil pongal finished with ghee, pepper and cashews.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700",
    tag: "POPULAR"
  },
  {
    id: 3,
    name: "Kari Dosa",
    category: "Breakfast",
    price: 249,
    description: "Madurai-style dosa topped with flavourful spiced minced meat.",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700",
    tag: "MADURAI SPECIAL"
  },
  {
    id: 4,
    name: "Kuzhi Paniyaram",
    category: "Breakfast",
    price: 159,
    description: "Golden rice and lentil dumplings served with coconut chutney.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=700",
    tag: "CHEF'S SPECIAL"
  },
  {
    id: 5,
    name: "Adai Avial",
    category: "Breakfast",
    price: 199,
    description: "Protein-rich lentil crepes served with traditional vegetable avial.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700",
    tag: "HOMESTYLE"
  },

  // TRADITIONAL VEGETARIAN
  {
    id: 6,
    name: "Vazhai Ilai Virundhu",
    category: "Vegetarian",
    price: 349,
    description: "Traditional banana-leaf feast with rice, sambar, rasam, poriyal and more.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
    tag: "SIGNATURE"
  },
  {
    id: 7,
    name: "Kongunadu Arisi Paruppu Sadam",
    category: "Vegetarian",
    price: 229,
    description: "Authentic Kongunadu-style rice and dal cooked with traditional spices.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700",
    tag: "KONGUNADU SPECIAL"
  },
  {
    id: 8,
    name: "Vatha Kuzhambu Sadam",
    category: "Vegetarian",
    price: 199,
    description: "Tangy tamarind-based curry served with steamed rice and appalam.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700",
    tag: "TRADITIONAL"
  },
  {
    id: 9,
    name: "Sambar Sadam",
    category: "Vegetarian",
    price: 189,
    description: "South Indian rice cooked with lentils, vegetables and fresh spices.",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=700",
    tag: "POPULAR"
  },
  {
    id: 10,
    name: "Kothu Parotta",
    category: "Vegetarian",
    price: 219,
    description: "Flaky parotta chopped and tossed with vegetables and aromatic masala.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=700",
    tag: "STREET FOOD FAVOURITE"
  },

  // NON-VEGETARIAN SPECIALS
  {
    id: 11,
    name: "Chettinad Chicken Curry",
    category: "Non-Vegetarian",
    price: 349,
    description: "Bold chicken curry prepared with freshly ground Chettinad spices.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700",
    tag: "CHEF'S SPECIAL"
  },
  {
    id: 12,
    name: "Kongunadu Mutton Chukka",
    category: "Non-Vegetarian",
    price: 429,
    description: "Tender mutton slow-cooked with pepper, curry leaves and regional spices.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700",
    tag: "SIGNATURE"
  },
  {
    id: 13,
    name: "Madurai Pepper Chicken",
    category: "Non-Vegetarian",
    price: 329,
    description: "Spicy chicken tossed with crushed black pepper and curry leaves.",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=700",
    tag: "POPULAR"
  },
  {
    id: 14,
    name: "Chicken 65",
    category: "Non-Vegetarian",
    price: 279,
    description: "Crispy, spicy chicken bites with curry leaves and green chillies.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=700",
    tag: "BESTSELLER"
  },

  // SEAFOOD
  {
    id: 15,
    name: "Traditional Meen Kuzhambu",
    category: "Seafood",
    price: 329,
    description: "Authentic Tamil-style fish curry simmered in a tangy tamarind gravy.",
    image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=700",
    tag: "COASTAL SPECIAL"
  },
  {
    id: 16,
    name: "Vanjaram Fish Fry",
    category: "Seafood",
    price: 399,
    description: "Fresh seer fish marinated in a traditional homemade masala.",
    image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=700",
    tag: "POPULAR"
  },

  // TRADITIONAL SNACKS
  {
    id: 17,
    name: "Kara Murukku",
    category: "Snacks",
    price: 99,
    description: "Crunchy traditional rice flour snack with a hint of spice.",
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=700",
    tag: "TRADITIONAL"
  },
  {
    id: 18,
    name: "Masala Sundal",
    category: "Snacks",
    price: 119,
    description: "Boiled chickpeas tossed with coconut, mustard and curry leaves.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
    tag: "HEALTHY PICK"
  },

  // TAMIL DESSERTS
  {
    id: 19,
    name: "Sakkarai Pongal",
    category: "Desserts",
    price: 149,
    description: "Traditional sweet rice and lentil delicacy with jaggery and ghee.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
    tag: "FESTIVE SPECIAL"
  },
  {
    id: 20,
    name: "Paal Payasam",
    category: "Desserts",
    price: 139,
    description: "Slow-cooked creamy milk pudding with rice, cardamom and nuts.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700",
    tag: "HOMEMADE"
  },
  {
    id: 21,
    name: "Jigarthanda",
    category: "Drinks",
    price: 149,
    description: "Famous Madurai chilled dessert drink with milk and refreshing flavours.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700",
    tag: "MADURAI SPECIAL"
  },
  {
    id: 22,
    name: "Panagam",
    category: "Drinks",
    price: 89,
    description: "Traditional refreshing jaggery drink with ginger and cardamom.",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700",
    tag: "TRADITIONAL"
  },

  
{
  id: 23,
  name: "Neer Mor",
  category: "Drinks",
  price: 60,
  description: "Traditional South Indian spiced buttermilk with ginger and curry leaves.",
  image: "YOUR_NEER_MOR_IMAGE_URL"
},
{
  id: 24,
  name: "Nannari Sarbath",
  category: "Drinks",
  price: 80,
  description: "Refreshing traditional herbal sarbath with nannari syrup and lemon.",
  image: "YOUR_NANNARI_IMAGE_URL"
},
{
  id: 25,
  name: "Rose Milk",
  category: "Drinks",
  price: 70,
  description: "Chilled creamy milk infused with fragrant rose syrup.",
  image: "YOUR_ROSE_MILK_IMAGE_URL"
},


{
  id: 26,
  name: "Thattai",
  category: "Snacks",
  price: 50,
  description: "Traditional crispy rice-flour crackers seasoned with sesame seeds and spices.",
  image: ""
},
{
  id: 27,
  name: "Medhu Vadai",
  category: "Snacks",
  price: 60,
  description: "Golden South Indian urad dal fritters served with coconut chutney.",
  image: ""
},
{
  id: 28,
  name: "Onion Pakoda",
  category: "Snacks",
  price: 70,
  description: "Crispy onion fritters tossed with gram flour, curry leaves and spices.",
  image: ""
},


{
  id: 29,
  name: "Egg Puffs",
  category: "Snacks",
  price: 35,
  description: "Crispy golden bakery pastry filled with a spiced boiled egg.",
  image: ""
},
{
  id: 30,
  name: "Fresh Lemon Juice",
  category: "Drinks",
  price: 40,
  description: "Refreshing freshly squeezed lemon juice served chilled.",
  image: ""
},


{
  id: 31,
  name: "Eraal Thokku",
  category: "Seafood",
  price: 180,
  description: "Fresh prawns cooked in a rich and spicy traditional onion-tomato masala.",
  image: ""
},
{
  id: 32,
  name: "Nandu Pepper Masala",
  category: "Seafood",
  price: 250,
  description: "Fresh crab cooked with crushed black pepper, curry leaves and aromatic spices.",
  image: ""
},
{
  id: 33,
  name: "Kanava Masala",
  category: "Seafood",
  price: 200,
  description: "Tender squid pieces tossed in a flavourful South Indian spicy masala.",
  image: ""
},
{
  id: 34,
  name: "Nethili Fish Fry",
  category: "Seafood",
  price: 160,
  description: "Crispy anchovies marinated in traditional Tamil spices and fried until golden.",
  image: ""
},


{
  id: 35,
  name: "Mutton Kola Urundai",
  category: "Non-Vegetarian",
  price: 180,
  description: "Traditional spiced minced mutton meatballs, deep-fried until crispy and served with chutney.",
  image: ""
},
{
  id: 36,
  name: "Chintamani Chicken Varuval",
  category: "Non-Vegetarian",
  price: 190,
  description: "Coimbatore-style spicy chicken roast cooked with shallots, red chillies and curry leaves.",
  image: ""
},


{
  id: 37,
  name: "Kathirikai Podi Curry",
  category: "Vegetarian",
  price: 120,
  description: "Traditional Tamil-style brinjal roasted with aromatic spice powder, curry leaves and sesame oil.",
  image: ""
},


{
  id: 38,
  name: "Rava Kichadi",
  category: "Breakfast",
  price: 90,
  description: "Traditional South Indian semolina kichadi cooked with fresh vegetables, cashews, ghee and aromatic spices.",
  image: ""
}


];



const categories = [
  "All",
  "Breakfast",
  "Vegetarian",
  "Non-Vegetarian",
  "Seafood",
  "Snacks",
  "Desserts",
  "Drinks"
];



const foodImageByName = {
  "Kanchipuram Idli":
    "https://www.boldsky.com/img/2014/06/02-kanchipuram-idli.jpg",

  "Ghee Ven Pongal":
    "https://www.srisarankrishna.com/wp-content/uploads/2025/04/ghee-pongal.webp",

  "Kari Dosa":
    "https://static.wixstatic.com/media/a2a211_2aee8f37cff24d548f3c3dbebebac1fd~mv2.jpg/v1/fill/w_1000%2Ch_666%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01/a2a211_2aee8f37cff24d548f3c3dbebebac1fd~mv2.jpg",

  "Kuzhi Paniyaram":
    "https://cdn.shopify.com/s/files/1/0638/6460/2881/files/Kuzhi_Paniyaram_600x600.jpg?v=1713935605",

  "Adai Avial":
    "https://3.bp.blogspot.com/-nDWjtefy0Zo/TwvPh9qyESI/AAAAAAAATFA/GEq4EQ_9t9k/s1600/adai%2Bavial.jpg",

  "Vazhai Ilai Virundhu":
    "https://www.iyengarcaterers.com/images/img3.jpg",

  "Kongunadu Arisi Paruppu Sadam":
  "https://media.assettype.com/kalkionline%2F2023-07%2F2c58aca5-7ff3-4608-ae37-005ad9e863f0%2Fparuppu_sadham.JPG?auto=format%2Ccompress&w=480",
  "Vatha Kuzhambu Sadam":
    "https://images.herzindagi.info/image/2023/Jan/kulambu_tamil.jpg",

  "Sambar Sadam":
    "https://cdn.tarladalal.com/media/sambar%20rice_LkLC91i.webp",

  "Kothu Parotta":
    "https://allwinskitchen.com/kothu_parotta.webp",

  "Chettinad Chicken Curry":
    "https://indiantastes.in/wp-content/uploads/2022/12/Chicken-Chettinad-Recipe-min.png",

  "Kongunadu Mutton Chukka":
    "https://www.hindustantimes.com/ht-img/img/2024/03/17/1000x563/Chennai_Mutton_Sukka_1710686698924_1710686732939.jpg",

  "Madurai Pepper Chicken":
    "https://images.chefpriya.com/south-indian-pepper-chicken-milagu-kozhli-varuval.png",

  "Chicken 65":
    "https://onestophalal.com/cdn/shop/articles/chicken_65_recipe_800x.jpg?v=1728185058",

 "Traditional Meen Kuzhambu":
  "https://i0.wp.com/spiceindiaonline.com/wp-content/uploads/2006/08/Meen-Kuzhambu-18.jpg?fit=600%2C400&ssl=1",
  "Vanjaram Fish Fry":
    "https://kuppanna.com/cdn/shop/articles/vanjaram_fry.jpg?v=1646815432",

  "Kara Murukku":
    "https://i.pinimg.com/originals/10/fd/b6/10fdb60e5afd58d99eec4a8283e63bfa.jpg",

  "Masala Sundal":
    "https://images.boldsky.com/ta/img/2025/09/masala-sundal-big1-1759244903.jpg",

  "Sakkarai Pongal":
  "https://rakskitchen.net/wp-content/uploads/2012/10/sakkarai-pongal-feat.jpg",

 "Paal Payasam":
  "https://i.pinimg.com/originals/2e/fe/91/2efe913dd2b3cefaff31eefce302a3c9.jpg",
  "Jigarthanda":
    "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/FOOD_CATALOG/IMAGES/CMS/2024/10/13/b1b75483-08e6-471c-9eab-1cf09b2d8749_c9cf8a22-3e13-4205-abc6-cbcd29dfa5d5.jpg",

  "Panagam":
    "https://sweetkaramcoffee.in/cdn/shop/files/WhatsApp_Image_2026-04-23_at_9.23.05_PM.jpg?v=1776959908",

"Neer Mor":
  "https://commons.wikimedia.org/wiki/Special:FilePath/Neer_moru_spiced_buttermilk.jpg",


"Nannari Sarbath":
  "https://pothichorucompany.com/assets/nannari%20sarbath%20-DPGDK9bu.png",

"Rose Milk":
  "https://www.clubmahindra.com/blog/images/Rose-Milk-resized.jpg",


"Thattai":
  "https://www.trulytraditionals.com/cdn/shop/files/chips_website_images_40.png?v=1765032684&width=1080",

"Medhu Vadai":
  "https://popmenucloud.com/cdn-cgi/image/width%3D640%2Cheight%3D640%2Cformat%3Dauto%2Cfit%3Dscale-down/zvmbjaxg/b11fd545-9d7f-45b2-a8c6-3bf847c05b49.png",

"Onion Pakoda":
  "https://www.kumarisnacks.com/images/pakoda-nagercoil-hero.webp",

  "Egg Puffs":
  "https://commons.wikimedia.org/wiki/Special:FilePath/Egg_Puff1.jpg",

  "Fresh Lemon Juice":
  "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/medium/nimbu_paani.jpg",


"Eraal Thokku":
  "https://gumlet.assettype.com/malaimurasu/2026-04-20/uxykrnlw/Prawn-Thokku?ar=40%3A21&auto=format%2Ccompress&enlarge=true&mode=crop&ogImage=true&overlay=false&overlay_position=bottom&overlay_width=100&w=1200",

"Nandu Pepper Masala":
  "https://i0.wp.com/atmykitchen.net/wp-content/uploads/2022/07/20220725_204801-014732777703788170770.jpeg?resize=648%2C997&ssl=1",

"Kanava Masala":
  "https://ahwaanam.com/wp-content/uploads/2025/05/original-75.jpeg",

"Nethili Fish Fry":
  "https://cdn.uengage.io/uploads/64316/image-419531-1759505594.jpeg",

  "Mutton Kola Urundai":
  "https://cdn.uengage.io/uploads/7057/image-1554-1769522658.jpg",

  "Chintamani Chicken Varuval":
  "https://i0.wp.com/sinfully-desilicious.com/wp-content/uploads/2021/01/0c-3.jpg?ssl=1&w=525",


"Kathirikai Podi Curry":
  "https://cookingwithpree.com/wp-content/uploads/2015/02/brinjal-podi-idicha-curry.jpg?resize=610%2C404&w=640",


"Rava Kichadi":
  "https://www.sharmispassions.com/wp-content/uploads/2013/03/RavaKichadi6.jpg",

};


function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Selected food item
  const [selectedFood, setSelectedFood] = useState(null);

  // Booking confirmation
  const [bookingConfirmation, setBookingConfirmation] = useState(null);

  // Food booking form details
  const [bookingDetails, setBookingDetails] = useState({
    customerName: "",
    phone: "",
    quantity: 1,
    bookingDate: "",
    pickupTime: "",
  });

  useScrollReveal(".food-card, .food-card .food-image", activeCategory);

  // Filter food items
  const filteredItems =
    activeCategory === "All"
      ? foodItems
      : foodItems.filter(
          (item) => item.category === activeCategory
        );

  // Open booking popup
  function openFoodBooking(item) {
    setSelectedFood(item);
    setBookingConfirmation(null);

    setBookingDetails({
      customerName: "",
      phone: "",
      quantity: 1,
      bookingDate: "",
      pickupTime: "",
    });
  }

  // Close booking popup
  function closeFoodBooking() {
    setSelectedFood(null);
    setBookingConfirmation(null);
  }

  // Close confirmation popup
  function closeBookingConfirmation() {
    setBookingConfirmation(null);
    setSelectedFood(null);
  }

  // Update booking form
  function handleBookingChange(event) {
    const { name, value } = event.target;

    setBookingDetails((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Get today's date
  function getToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  // Save food booking
  function handleFoodBookingSubmit(event) {
    event.preventDefault();

    if (!selectedFood) return;

    const quantity = Number(bookingDetails.quantity);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      alert("Please select a valid quantity between 1 and 20.");
      return;
    }

    if (bookingDetails.bookingDate < getToday()) {
      alert("Please select today or a future booking date.");
      return;
    }

    const newBooking = {
      bookingId: `AST-${Date.now()}`,
      customerName: bookingDetails.customerName.trim(),
      phone: bookingDetails.phone,
      foodName: selectedFood.name,
      price: selectedFood.price,
      quantity: quantity,
      bookingDate: bookingDetails.bookingDate,
      pickupTime: bookingDetails.pickupTime,
      totalAmount: selectedFood.price * quantity,
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    };

    try {
      // Get existing bookings
      const existingBookings = JSON.parse(
        localStorage.getItem("astrixFoodBookings") || "[]"
      );

      if (!Array.isArray(existingBookings)) {
        throw new Error("Invalid booking data");
      }

      // Add new booking
      const updatedBookings = [
        ...existingBookings,
        newBooking,
      ];

      // Save bookings in localStorage
      localStorage.setItem(
        "astrixFoodBookings",
        JSON.stringify(updatedBookings)
      );

      window.dispatchEvent(new Event("astrixBookingsUpdated"));

      // Show confirmation popup
      setBookingConfirmation(newBooking);

    } catch (error) {
      console.error("Booking save failed:", error);

      alert(
        "Unable to save your booking. Please check your browser storage and try again."
      );
    }
  }

  return (
    <section className="menu-section" id="menu">

      {/* MENU HEADING */}
      <div className="menu-heading">

        <p className="eyebrow">
          THE TASTE OF TAMIL TRADITION
        </p>

        <h2>
          A Taste of <span>Tamil Nadu.</span>
        </h2>

        <p className="menu-subtitle">
          Discover the rich culinary heritage of Tamil Nadu,
          from traditional banana-leaf meals to authentic
          Chettinad flavours and beloved regional delicacies.
        </p>

      </div>

      {/* CATEGORY FILTERS */}
      <div className="menu-filters">

        {categories.map((category) => (
          <button
            key={category}
            type="button"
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

      {/* FOOD CARDS */}
      <div className="food-grid">

        {filteredItems.map((item) => (
          <article className="food-card" key={item.id}>

            <div className="food-image-wrapper">

              <img
                src={foodImageByName[item.name] || item.image}
                alt={item.name}
                className="food-image"
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.visibility = "hidden";
                  console.warn(`Image failed to load: ${item.name}`);
                }}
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

                <button
                  type="button"
                  className="book-item-button"
                  onClick={() => openFoodBooking(item)}
                >
                  BOOK THIS ITEM ↗
                </button>

              </div>

            </div>

          </article>
        ))}

      </div>

      {/* MENU FOOTER */}
      <div className="menu-bottom">

        <p>
          Showing {filteredItems.length} delicious dishes
        </p>

        <a href="#reservation" className="primary-button">
          Reserve Your Table ↗
        </a>

      </div>

      {/* FOOD BOOKING FORM POPUP */}
      {selectedFood && !bookingConfirmation && (

        <div
          className="booking-overlay"
          onClick={closeFoodBooking}
        >

          <div
            className="booking-popup"
            onClick={(event) => event.stopPropagation()}
          >

            {/* CLOSE BUTTON */}
            <button
              type="button"
              className="booking-close"
              onClick={closeFoodBooking}
              aria-label="Close booking popup"
            >
              ×
            </button>

            {/* POPUP HEADING */}
            <p className="eyebrow">
              ASTRIX FOOD EXPERIENCE
            </p>

            <h2>
              Book Your <span>Favourite.</span>
            </h2>

            {/* SELECTED FOOD */}
            <div className="booking-food-info">

              <h3>{selectedFood.name}</h3>

              <p>
                ₹{selectedFood.price} per item
              </p>

            </div>

            {/* BOOKING FORM */}
            <form
              className="food-booking-form"
              onSubmit={handleFoodBookingSubmit}
            >

              {/* CUSTOMER NAME */}
              <div className="booking-form-group">

                <label htmlFor="food-customer-name">
                  Customer Name
                </label>

                <input
                  id="food-customer-name"
                  type="text"
                  name="customerName"
                  placeholder="Enter your full name"
                  value={bookingDetails.customerName}
                  onChange={handleBookingChange}
                  minLength={2}
                  maxLength={60}
                  required
                />

              </div>

              {/* PHONE NUMBER */}
              <div className="booking-form-group">

                <label htmlFor="food-customer-phone">
                  Phone Number
                </label>

                <input
                  id="food-customer-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your 10-digit phone number"
                  value={bookingDetails.phone}
                  onChange={handleBookingChange}
                  pattern="[0-9]{10}"
                  maxLength={10}
                  inputMode="numeric"
                  required
                />

              </div>

              {/* QUANTITY AND DATE */}
              <div className="booking-form-row">

                <div className="booking-form-group">

                  <label htmlFor="food-quantity">
                    Quantity
                  </label>

                  <input
                    id="food-quantity"
                    type="number"
                    name="quantity"
                    min="1"
                    max="20"
                    value={bookingDetails.quantity}
                    onChange={(event) => {
                      const value = event.target.value;

                      setBookingDetails((previous) => ({
                        ...previous,
                        quantity:
                          value === ""
                            ? ""
                            : Math.max(
                                1,
                                Math.min(20, Number(value))
                              ),
                      }));
                    }}
                    onBlur={() => {
                      if (!bookingDetails.quantity) {
                        setBookingDetails((previous) => ({
                          ...previous,
                          quantity: 1,
                        }));
                      }
                    }}
                    required
                  />

                </div>

                <div className="booking-form-group">

                  <label htmlFor="food-booking-date">
                    Booking Date
                  </label>

                  <input
                    id="food-booking-date"
                    type="date"
                    name="bookingDate"
                    min={getToday()}
                    value={bookingDetails.bookingDate}
                    onChange={handleBookingChange}
                    required
                  />

                </div>

              </div>

              {/* PICKUP TIME */}
              <div className="booking-form-group">

                <label htmlFor="food-pickup-time">
                  Preferred Pickup Time
                </label>

                <input
                  id="food-pickup-time"
                  type="time"
                  name="pickupTime"
                  value={bookingDetails.pickupTime}
                  onChange={handleBookingChange}
                  required
                />

              </div>

              {/* TOTAL AMOUNT */}
              <div className="booking-total">

                <span>Total Amount</span>

                <strong>
                  ₹{selectedFood.price * (Number(bookingDetails.quantity) || 0)}
                </strong>

              </div>

              {/* CONFIRM BOOKING BUTTON */}
              <button
                type="submit"
                className="confirm-booking-button"
              >
                CONFIRM BOOKING ↗
              </button>

            </form>

          </div>

        </div>

      )}

      {/* BOOKING SUCCESS CONFIRMATION POPUP */}
      {bookingConfirmation && (

        <div className="booking-overlay">

          <div className="booking-popup confirmation-popup">

            {/* EXIT BUTTON */}
            <button
              type="button"
              className="booking-close"
              onClick={closeBookingConfirmation}
              aria-label="Close confirmation"
            >
              ×
            </button>

            {/* SUCCESS ICON */}
            <div className="booking-success-icon">
              ✓
            </div>

            <p className="eyebrow">
              ASTRIX FOOD EXPERIENCE
            </p>

            <h2>
              Booking <span>Confirmed!</span>
            </h2>

            <p className="confirmation-message">
              Thank you, {bookingConfirmation.customerName}!
              Your food booking has been successfully saved.
            </p>

            {/* BOOKING ID */}
            <div className="booking-id-box">

              <span>YOUR BOOKING ID</span>

              <strong>
                {bookingConfirmation.bookingId}
              </strong>

            </div>

            {/* BOOKING DETAILS */}
            <div className="confirmation-details">

              <div>
                <span>Food Item</span>
                <strong>{bookingConfirmation.foodName}</strong>
              </div>

              <div>
                <span>Quantity</span>
                <strong>{bookingConfirmation.quantity}</strong>
              </div>

              <div>
                <span>Price per Item</span>
                <strong>₹{bookingConfirmation.price}</strong>
              </div>

              <div>
                <span>Booking Date</span>
                <strong>{bookingConfirmation.bookingDate}</strong>
              </div>

              <div>
                <span>Pickup Time</span>
                <strong>{bookingConfirmation.pickupTime}</strong>
              </div>

              <div className="confirmation-total">
                <span>Total Amount</span>
                <strong>
                  ₹{bookingConfirmation.totalAmount}
                </strong>
              </div>

            </div>

            <p className="confirmation-note">
              Please keep your booking ID for future reference.
            </p>

            {/* BACK TO MENU */}
            <button
              type="button"
              className="confirm-booking-button"
              onClick={closeBookingConfirmation}
            >
              BACK TO MENU ↗
            </button>

          </div>

        </div>

      )}

    </section>
  );
}



function MyFoodBookings() {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [bookingFilter, setBookingFilter] = useState("All");
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [sortOption, setSortOption] = useState("newest");

  // =================================
  // BOOKING DASHBOARD CALCULATIONS
  // =================================

  const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status !== "Cancelled"
  );

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "Cancelled"
  );

  const totalOrderValue = confirmedBookings.reduce(
    (total, booking) =>
      total + Number(booking.totalAmount || 0),
    0
  );

  // =================================
  // SEARCH AND FILTER BOOKINGS
  // =================================

  const filteredBookings = bookings.filter((booking) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      String(booking.bookingId || "")
        .toLowerCase()
        .includes(search) ||
      String(booking.customerName || "")
        .toLowerCase()
        .includes(search);

    const matchesFilter =
      bookingFilter === "All" ||
      (bookingFilter === "Confirmed" &&
        booking.status !== "Cancelled") ||
      (bookingFilter === "Cancelled" &&
        booking.status === "Cancelled");

    return matchesSearch && matchesFilter;
  });

  // =================================
  // SORT BOOKINGS
  // =================================

  const sortedBookings = [...filteredBookings].sort((a, b) => {
    switch (sortOption) {
      case "oldest":
        return (
          new Date(a.createdAt || 0) -
          new Date(b.createdAt || 0)
        );

      case "upcoming": {
        const dateA = new Date(
          `${a.bookingDate || "9999-12-31"}T${a.pickupTime || "23:59"}`
        ).getTime();

        const dateB = new Date(
          `${b.bookingDate || "9999-12-31"}T${b.pickupTime || "23:59"}`
        ).getTime();

        return dateA - dateB;
      }

      case "highest":
        return (
          Number(b.totalAmount || 0) -
          Number(a.totalAmount || 0)
        );

      case "lowest":
        return (
          Number(a.totalAmount || 0) -
          Number(b.totalAmount || 0)
        );

      case "newest":
      default:
        return (
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
        );
    }
  });

  // =================================
  // LOAD BOOKINGS FROM LOCAL STORAGE
  // =================================

  useEffect(() => {
    const loadBookings = () => {
      try {
        const savedBookings = JSON.parse(
          localStorage.getItem("astrixFoodBookings") || "[]"
        );

        setBookings(
          Array.isArray(savedBookings) ? savedBookings : []
        );
      } catch (error) {
        console.error("Unable to load food bookings:", error);
        setBookings([]);
      }
    };

    loadBookings();

    window.addEventListener("astrixBookingsUpdated", loadBookings);
    window.addEventListener("storage", loadBookings);

    return () => {
      window.removeEventListener(
        "astrixBookingsUpdated",
        loadBookings
      );

      window.removeEventListener("storage", loadBookings);
    };
  }, []);

  // =================================
  // CANCEL BOOKING
  // =================================

  const handleCancelBooking = (bookingId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this food booking?"
    );

    if (!confirmCancel) return;

    try {
      const savedBookings = JSON.parse(
        localStorage.getItem("astrixFoodBookings") || "[]"
      );

      const updatedBookings = savedBookings.map((booking) =>
        booking.bookingId === bookingId
          ? { ...booking, status: "Cancelled" }
          : booking
      );

      localStorage.setItem(
        "astrixFoodBookings",
        JSON.stringify(updatedBookings)
      );

      setBookings(updatedBookings);

      if (
        selectedReceipt &&
        selectedReceipt.bookingId === bookingId
      ) {
        setSelectedReceipt({
          ...selectedReceipt,
          status: "Cancelled",
        });
      }

      window.dispatchEvent(
        new Event("astrixBookingsUpdated")
      );
    } catch (error) {
      console.error("Unable to cancel booking:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  // =================================
  // FORMAT BOOKING DATE
  // =================================

  const formatBookingDate = (date) => {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // =================================
  // FORMAT CURRENCY
  // =================================

  const formatCurrency = (amount) => {
    return `₹${Number(amount || 0).toFixed(2)}`;
  };

  // =================================
  // CLEAR SEARCH AND FILTER
  // =================================

  const clearSearchAndFilter = () => {
    setSearchTerm("");
    setBookingFilter("All");
  };

  // =================================
  // PRINT RECEIPT
  // =================================

  const handlePrintReceipt = () => {
    window.print();
  };

  // =================================
  // MAIN JSX
  // =================================

  return (
    <>
      <section
        className="my-bookings-section"
        id="my-bookings"
      >
        <div className="bookings-container">

          {/* SECTION HEADING */}

          <div className="bookings-heading">
            <span className="bookings-subtitle">
              YOUR ORDERS
            </span>

            <h2>
              My Food <span>Bookings</span>
            </h2>

            <p>
              Keep track of your favourite dishes and upcoming food orders.
            </p>
          </div>

          {/* BOOKING SUMMARY DASHBOARD */}

          <div className="booking-summary-grid">

            <div className="summary-card">
              <span className="summary-icon">📋</span>
              <p>TOTAL BOOKINGS</p>
              <h3>{totalBookings}</h3>
              <small>All food bookings</small>
            </div>

            <div className="summary-card confirmed-summary">
              <span className="summary-icon">✓</span>
              <p>CONFIRMED</p>
              <h3>{confirmedBookings.length}</h3>
              <small>Active bookings</small>
            </div>

            <div className="summary-card cancelled-summary">
              <span className="summary-icon">✕</span>
              <p>CANCELLED</p>
              <h3>{cancelledBookings.length}</h3>
              <small>Cancelled bookings</small>
            </div>

            <div className="summary-card value-summary">
              <span className="summary-icon">₹</span>
              <p>TOTAL ORDER VALUE</p>

              <h3>
                ₹{totalOrderValue.toLocaleString("en-IN", {
                  maximumFractionDigits: 2,
                })}
              </h3>

              <small>Confirmed bookings</small>
            </div>

          </div>

          {/* SEARCH, FILTER AND SORT */}

          <div className="booking-management">

            <div className="booking-management-heading">
              <h3>Manage Your Bookings</h3>
              <p>
                Search, filter, sort and manage your food reservations.
              </p>
            </div>

            {/* SEARCH BAR */}

            <div className="booking-search-box">
              <span>⌕</span>

              <input
                type="text"
                placeholder="Search by booking ID or customer name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            {/* FILTER BUTTONS */}

            <div className="booking-filter-buttons">

              {["All", "Confirmed", "Cancelled"].map((filter) => (
                <button
                  type="button"
                  key={filter}
                  className={
                    bookingFilter === filter
                      ? "active-filter"
                      : ""
                  }
                  onClick={() => setBookingFilter(filter)}
                >
                  {filter === "All"
                    ? "All Bookings"
                    : filter}
                </button>
              ))}

            </div>

            {/* SORT DROPDOWN */}

            <div className="booking-sort-container">

              <label htmlFor="booking-sort">
                SORT BOOKINGS
              </label>

              <select
                id="booking-sort"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="upcoming">Upcoming First</option>
                <option value="highest">Highest Amount</option>
                <option value="lowest">Lowest Amount</option>
              </select>

            </div>

            {/* RESULTS COUNT */}

            <p className="booking-results-count">
              Showing {sortedBookings.length} of {totalBookings} bookings
            </p>

          </div>

          {/* BOOKINGS DISPLAY */}

          {bookings.length === 0 ? (

            <div className="no-bookings">
              <div className="no-bookings-icon">🍽</div>

              <h3>No Food Bookings Yet</h3>

              <p>
                You haven't booked any food items yet.
                Explore our menu and reserve your favourite dishes!
              </p>

              <a
                href="#menu"
                className="explore-menu-button"
              >
                EXPLORE MENU
              </a>
            </div>

          ) : sortedBookings.length === 0 ? (

            <div className="no-matching-bookings">
              <div>🔍</div>

              <h3>No Matching Bookings</h3>

              <p>
                We couldn't find any bookings matching your search or filter.
              </p>

              <button
                type="button"
                onClick={clearSearchAndFilter}
              >
                CLEAR SEARCH & FILTER
              </button>
            </div>

          ) : (

            <div className="bookings-list">

              {sortedBookings.map((booking) => (

                <div
                  className="booking-card"
                  key={booking.bookingId}
                >

                  {/* BOOKING HEADER */}

                  <div className="booking-card-header">
                    <div>
                      <span className="booking-card-label">
                        BOOKING ID
                      </span>

                      <h3>{booking.bookingId}</h3>
                    </div>

                    <span
                      className={`booking-status ${
                        booking.status === "Cancelled"
                          ? "status-cancelled"
                          : "status-confirmed"
                      }`}
                    >
                      {booking.status || "Confirmed"}
                    </span>
                  </div>

                  {/* FOOD INFORMATION */}

                  <div className="booking-card-food">
                    <div className="booking-food-icon">🍛</div>

                    <div>
                      <h4>{booking.foodName}</h4>

                      <p>
                        {formatCurrency(booking.price)} per item
                      </p>
                    </div>
                  </div>

                  {/* BOOKING DETAILS */}

                  <div className="booking-card-details">

                    <div>
                      <span>Customer</span>
                      <strong>{booking.customerName}</strong>
                    </div>

                    <div>
                      <span>Phone</span>
                      <strong>{booking.phone}</strong>
                    </div>

                    <div>
                      <span>Quantity</span>
                      <strong>{booking.quantity}</strong>
                    </div>

                    <div>
                      <span>Booking Date</span>
                      <strong>
                        {formatBookingDate(booking.bookingDate)}
                      </strong>
                    </div>

                    <div>
                      <span>Pickup Time</span>
                      <strong>{booking.pickupTime}</strong>
                    </div>

                    <div className="booking-card-total">
                      <span>Total Amount</span>

                      <strong>
                        {formatCurrency(booking.totalAmount)}
                      </strong>
                    </div>

                  </div>

                  {/* BOOKING ACTIONS */}

                  <div className="booking-card-actions">

                    <button
                      type="button"
                      className="view-receipt-button"
                      onClick={() => setSelectedReceipt(booking)}
                    >
                      VIEW RECEIPT
                    </button>

                    {booking.status !== "Cancelled" && (
                      <button
                        type="button"
                        className="cancel-booking-button"
                        onClick={() =>
                          handleCancelBooking(booking.bookingId)
                        }
                      >
                        CANCEL BOOKING
                      </button>
                    )}

                  </div>

                  {/* CANCELLED MESSAGE */}

                  {booking.status === "Cancelled" && (
                    <p className="cancelled-booking-message">
                      This booking has been cancelled.
                    </p>
                  )}

                </div>

              ))}

            </div>

          )}

        </div>
      </section>

      {/* =================================
          PROFESSIONAL BOOKING RECEIPT
      ================================= */}

      {selectedReceipt && (

        <div
          className="receipt-modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedReceipt(null);
            }
          }}
        >

          <div className="receipt-modal">

            {/* RECEIPT TOP BAR */}

            <div className="receipt-modal-topbar no-print">
              <span>BOOKING RECEIPT</span>

              <button
                type="button"
                onClick={() => setSelectedReceipt(null)}
                aria-label="Close receipt"
              >
                ×
              </button>
            </div>

            {/* RECEIPT CONTENT */}

            <div className="receipt-paper" id="astrix-receipt">

              <div className="receipt-brand">
                <span className="receipt-brand-icon">✦</span>

                <h2>ASTRIX</h2>

                <p>AUTHENTIC TASTE. TIMELESS TRADITION.</p>
              </div>

              <div className="receipt-divider">
                ✦ ───────────────── ✦
              </div>

              <div className="receipt-title">
                <h3>BOOKING RECEIPT</h3>

                <span
                  className={`receipt-status ${
                    selectedReceipt.status === "Cancelled"
                      ? "receipt-status-cancelled"
                      : "receipt-status-confirmed"
                  }`}
                >
                  {selectedReceipt.status || "Confirmed"}
                </span>
              </div>

              {/* BOOKING ID */}

              <div className="receipt-booking-id">
                <span>BOOKING REFERENCE</span>
                <strong>{selectedReceipt.bookingId}</strong>
              </div>

              {/* CUSTOMER DETAILS */}

              <div className="receipt-section">
                <h4>CUSTOMER DETAILS</h4>

                <div className="receipt-row">
                  <span>Customer Name</span>
                  <strong>{selectedReceipt.customerName}</strong>
                </div>

                <div className="receipt-row">
                  <span>Phone Number</span>
                  <strong>{selectedReceipt.phone}</strong>
                </div>
              </div>

              {/* ORDER DETAILS */}

              <div className="receipt-section">
                <h4>ORDER DETAILS</h4>

                <div className="receipt-row">
                  <span>Food Item</span>
                  <strong>{selectedReceipt.foodName}</strong>
                </div>

                <div className="receipt-row">
                  <span>Price per Item</span>
                  <strong>
                    {formatCurrency(selectedReceipt.price)}
                  </strong>
                </div>

                <div className="receipt-row">
                  <span>Quantity</span>
                  <strong>{selectedReceipt.quantity}</strong>
                </div>

                <div className="receipt-row">
                  <span>Booking Date</span>
                  <strong>
                    {formatBookingDate(selectedReceipt.bookingDate)}
                  </strong>
                </div>

                <div className="receipt-row">
                  <span>Pickup Time</span>
                  <strong>{selectedReceipt.pickupTime}</strong>
                </div>
              </div>

              {/* TOTAL */}

              <div className="receipt-total">
                <span>TOTAL AMOUNT</span>

                <strong>
                  {formatCurrency(selectedReceipt.totalAmount)}
                </strong>
              </div>

              <div className="receipt-footer">
                <p>Thank you for choosing ASTRIX!</p>
                <span>We look forward to serving you.</span>
                <small>PLEASE KEEP THIS RECEIPT FOR YOUR REFERENCE</small>
              </div>

            </div>

            {/* RECEIPT BUTTONS */}

            <div className="receipt-modal-actions no-print">

              <button
                type="button"
                className="receipt-close-button"
                onClick={() => setSelectedReceipt(null)}
              >
                CLOSE
              </button>

              <button
                type="button"
                className="receipt-print-button"
                onClick={handlePrintReceipt}
              >
                <span>⎙</span> PRINT / SAVE PDF
              </button>

            </div>

          </div>

        </div>

      )}

    </>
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
          <a href="#my-bookings">My Bookings</a>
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



   
function AuthPage({ mode, onModeChange, onAuthSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setMessageType("");

    const email = formData.email.trim().toLowerCase();

    try {
      const users = JSON.parse(
        localStorage.getItem("astrixUsers") || "[]"
      );

      if (!Array.isArray(users)) {
        throw new Error("Invalid account data");
      }

      if (mode === "signup") {
        if (formData.password.length < 6) {
          setMessage("Password must contain at least 6 characters.");
          setMessageType("error");
          return;
        }

        if (formData.password !== formData.confirmPassword) {
          setMessage("Passwords do not match.");
          setMessageType("error");
          return;
        }

        if (users.some((user) => user.email === email)) {
          setMessage("An account with this email already exists.");
          setMessageType("error");
          return;
        }

        const newUser = {
          name: formData.name.trim(),
          email,
          phone: formData.phone.trim(),
          password: formData.password,
        };

        localStorage.setItem(
          "astrixUsers",
          JSON.stringify([...users, newUser])
        );

        onAuthSuccess({
          name: newUser.name,
          email: newUser.email,
        });

      } else {
        const existingUser = users.find(
          (user) =>
            user.email === email &&
            user.password === formData.password
        );

        if (!existingUser) {
          setMessage("Invalid email or password.");
          setMessageType("error");
          return;
        }

        onAuthSuccess({
          name: existingUser.name,
          email: existingUser.email,
        });
      }
    } catch (error) {
      console.error("Authentication error:", error);
      setMessage("Something went wrong. Please try again.");
      setMessageType("error");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <a href="#home" className="auth-brand">
          ASTRIX<span>.</span>
        </a>

        <p className="eyebrow">WELCOME TO ASTRIX</p>

        <h1 className="auth-heading">
          {mode === "signup" ? "Create Account" : "Welcome Back"}
        </h1>

        <p>
          {mode === "signup"
            ? "Join us and enjoy your dining experience."
            : "Login to continue your ASTRIX experience."}
        </p>

        {message && (
          <div className={`auth-message ${messageType}`}>
            {message}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>

          {mode === "signup" && (
            <>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                minLength={2}
                maxLength={60}
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="10-digit Phone Number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                maxLength={10}
                required
              />
            </>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {mode === "signup" && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          )}

          <button type="submit" className="auth-submit">
            {mode === "signup" ? "CREATE ACCOUNT" : "LOGIN"} ↗
          </button>

        </form>

        <p className="auth-switch">
          {mode === "signup"
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setMessage("");
              onModeChange(
                mode === "signup" ? "login" : "signup"
              );
            }}
          >
            {mode === "signup" ? " Login" : " Sign Up"}
          </button>
        </p>

        <a href="#home" className="auth-back">
          ← Back to Restaurant
        </a>

      </div>
    </div>
  );
}


function App() {


  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("astrixCurrentUser") || "null"
      );
    } catch {
      return null;
    }
  });

  const [authMode, setAuthMode] = useState("login");

  function handleAuthSuccess(user) {
    localStorage.setItem(
      "astrixCurrentUser",
      JSON.stringify(user)
    );

    setCurrentUser(user);
    setAuthMode(null);
  }
  
  function handleLogout() {
  localStorage.removeItem("astrixCurrentUser");
  setCurrentUser(null);
  setAuthMode("login");
}
  

 useScrollReveal(
  ".hero, .about-image-wrapper, .about-main-image, .chef-image"
);
  return (
    <div className="website">

      {authMode && (
        <AuthPage
          mode={authMode}
          onModeChange={setAuthMode}
          onAuthSuccess={handleAuthSuccess}
        />
      )}

      <div style={{ display: authMode ? "none" : "contents" }}>

      </div>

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
  <a href="#my-bookings">My Bookings</a>
  <a href="#gallery">Gallery</a>
  <a href="#contact">Contact</a>
</nav>
        <div className="nav-auth-actions">

  {currentUser ? (
    <>
      <span className="nav-user-name">
        Hi, {currentUser.name}
      </span>

      <button
        type="button"
        className="nav-button"
        onClick={handleLogout}
      >
        Logout ↗
      </button>
    </>
  ) : (
    <>
      <button
        type="button"
        className="nav-login-button"
        onClick={() => setAuthMode("login")}
      >
        Login
      </button>

      <button
        type="button"
        className="nav-button"
        onClick={() => setAuthMode("signup")}
      >
        Sign Up ↗
      </button>
    </>
  )}

</div>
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

<Menu />
<Reservation />
<MyFoodBookings />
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

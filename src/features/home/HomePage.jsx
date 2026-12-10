import React, { useState,useRef  } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import { Star, Users, Shield, Globe } from "lucide-react";
import { packagesdata } from "../destination/data/PackageData"
import { blogPosts } from "../blog/data/blogData";
import { createSlug } from "../destination/components/PackageContent";
import HeroSlideshow from "./components/HeroSlideshow";
import Canonical from "../../components/Canonical"


import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";



export default function HomePage() {
  const slides = [
    { img: "/assets/homepage/featured-destinations/Explore-Magical-Sri Lanka.jpg", title: "Explore Magical Sri Lanka", description: "From misty mountains to golden beaches — uncover a land where nature and culture blend beautifully." },
    { img: "/assets/homepage/featured-destinations/kandy.jpg", title: "Sacred City of Kandy", description: "Walk through history, feel the rhythm of drums, and witness Sri Lanka’s living traditions." },
    { img: "/assets/homepage/featured-destinations/sigiriya.webp", title: "Sigiriya: The Lion Fortress", description: "Climb through clouds and legend — one of Asia’s greatest ancient marvels awaits." },
    {img: "/assets/homepage/featured-destinations/ella.jpeg",title: "Ella: Hill Country Paradise",description:"Breathe fresh mountain air, hike to breathtaking viewpoints, and explore Sri Lanka’s most scenic hill town."}
  ];

  const hotPackages = packagesdata.filter(pkg => [7, 8, 9].includes(pkg.id));
  const homeBlogs = blogPosts
  .filter(post => post.featured)
  .slice(0, 3);



  const whyUs = [
    { icon: <Star className="w-10 h-10 text-[#207070]" />, title: "Trusted Local Experts", desc: "We know Sri Lanka inside out, offering the best authentic experiences." },
    { icon: <Users className="w-10 h-10 text-[#207070]" />, title: "Personalized Service", desc: "Every trip is customized to your interests, comfort, and budget." },
    { icon: <Shield className="w-10 h-10 text-[#207070]" />, title: "Secure & Reliable", desc: "We ensure safe travel, verified accommodations, and 24/7 support." },
    { icon: <Globe className="w-10 h-10 text-[#207070]" />, title: "Sustainable Tourism", desc: "We promote eco-friendly practices and support local communities." },
  ];

  const steps = [
    { img: "/assets/homepage/plan_steps/plan-step1.jpg", title: "Tell Us About Your Travel Goals", desc: "Share what excites you most — whether it’s beaches, culture, food, or hidden gems." },
    { img: "/assets/homepage/plan_steps/plan-step2.jpg", title: "Customize Your Journey", desc: "Choose dates, destinations, and preferences. We’ll create a tailored itinerary." },
    { img: "/assets/homepage/plan_steps/plan-step3.jpg", title: "Relax, We’ll Handle the Details", desc: "From bookings to logistics, our experts ensure everything runs smoothly." },
  ];

  // ---------------- DEMO GUEST PHOTOS & REVIEWS ----------------
  // SAMPLE CONTENT ONLY: These stock photos and invented reviews are for the layout preview.
  // Before publishing, replace every entry with genuine, permission-approved customer content.
  // You can use local images from public/assets/homepage/guest-gallery/ instead of the demo URLs.
  const guestPhotos = [
    {
      src: "/assets/homepage/guest-gallery/customer1.jpeg",
      alt: "Demo image of friends enjoying time together",
      caption: "Friends Exploring Together",
    },
    {
      src: "/assets/homepage/guest-gallery/customer2.jpeg",
      alt: "Demo scenic lake and mountains",
      caption: "Beautiful Mountain Escapes",
    },
    {
      src: "/assets/homepage/guest-gallery/customer8.jpg",
      alt: "Demo photo of a tropical beach",
      caption: "Sun-Kissed Beach Days",
    },
    {
      src: "/assets/homepage/guest-gallery/customer31.webp",
      alt: "Demo photo of a coastal landscape",
      caption: "Unforgettable Coastal Views",
    },
    {
      src: "/assets/homepage/guest-gallery/customer4.JPG",
      alt: "Demo forest and mountain scenery",
      caption: "Adventures in Nature",
    },
    {
      src: "/assets/homepage/guest-gallery/customer5.jpeg",
      alt: "Demo group photograph",
      caption: "Memories Made Together",
    },
     {
      src: "/assets/homepage/guest-gallery/customer6.JPG",
      alt: "Demo group photograph",
      caption: "Memories Made Together",
    },
   
 
  ];

  // These testimonials, names, ratings, tours, and portraits are entirely fictional.
  // Replace with verified customer feedback and photos (with permission) before going live.
  const customerReviews = [
    {
      name: "Emma & Oliver (Sample)",
      country: "United Kingdom",
      tour: "7-Day Sri Lanka Highlights",
      rating: 5,
      review: "A wonderful sample journey! From beautiful beaches to the hill country, every day felt special. The itinerary was thoughtfully planned.",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=85",
    },
    {
      name: "Michael (Sample)",
      country: "Australia",
      tour: "9-Day Family Adventure",
      rating: 5,
      review: "Our sample family holiday was filled with unforgettable moments. We especially loved the wildlife experiences and scenic train ride.",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=85",
    },
    {
      name: "Sophie (Sample)",
      country: "Germany",
      tour: "10-Day Culture & Nature Tour",
      rating: 5,
      review: "This is placeholder feedback to show how a guest story looks. The mix of temples, tea country and nature made the trip memorable.",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200&q=85",
    },
    {
      name: "Daniel (Sample)",
      country: "United States",
      tour: "12-Day Sri Lanka Discovery",
      rating: 5,
      review: "An example review of a well-paced itinerary, comfortable stays and fantastic landscapes. We would love to explore Sri Lanka again.",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&h=200&q=85",
    },
  ];

  const [selectedGuestPhoto, setSelectedGuestPhoto] = useState(null);

  const videoRef = useRef(null);

const handleVideoEnded = () => {
  if (videoRef.current) {
    videoRef.current.currentTime = 0;
    videoRef.current.play();
  }
};

const showT20Section = false;


  return (
    <div className="relative overflow-hidden bg-[#F0F0F0] text-[#010100]">

       <Canonical
  path="/"
  title="Sri Lanka Private Tours & Tour Packages"
  description="Discover Sri Lanka with customized private tours, local drivers, wildlife safaris and cultural experiences. Plan your perfect holiday with Happy Way Travels."
  image="/assets/og-image.jpg"
/>

    
{/* ---------------- HERO SECTION WITH HIGH-QUALITY VIDEO (NO DARKNESS) ---------------- */}
<HeroSlideshow />
{/* ---------------- T20 WORLD CUP FEATURE SECTION ---------------- */}
{showT20Section && (
<section className="py-16 bg-gradient-to-r from-[#0F3F3F] to-[#166666] text-white">
  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

    {/* LEFT CONTENT */}
    <div>
      <span className="inline-block mb-3 bg-yellow-400 text-black text-xs font-bold px-4 py-1 rounded-full">
        🏏 T20 World Cup 2026
      </span>

      <h2 className="text-3xl md:text-4xl font-bold leading-tight">
        Traveling to Sri Lanka for T20 Matches?
      </h2>

      <p className="mt-4 text-white/90">
        We help international cricket fans with hotels, transport,
        match-city travel & sightseeing — all customized to your match schedule.
      </p>

      <ul className="mt-6 space-y-3 text-sm">
        <li>✅ No fixed packages – fully custom trips</li>
        <li>⚡ WhatsApp contact within 30 minutes</li>
        <li>🧳 Custom travel plan in 24 hours</li>
      </ul>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          to="/t20-world-cup"
          className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition"
        >
          Plan My Cricket Trip
        </Link>

        <a
          href="https://wa.me/94710455391"
          className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-[#0F3F3F] transition"
        >
          WhatsApp Us
        </a>
      </div>
    </div>

    {/* RIGHT VISUAL */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative rounded-2xl overflow-hidden shadow-xl"
    >
      <img
        src="/assets/homepage/t20worldCup/t20-feature.webp"
        alt="T20 World Cup Sri Lanka"
        className="w-full h-[320px] md:h-[380px] object-cover"
      />

  
    </motion.div>

  </div>
</section>)}




      {/* ---------------- HOT PACKAGES ---------------- */}
      {/* HOT PACKAGES */}
<section className="py-16">
  <div className="max-w-6xl mx-auto px-6">
    <div className="flex items-center justify-between mb-8">
      <div>
        <h2 className="text-3xl font-bold text-[#105050]">Popular Sri Lanka Tour Packages</h2>
        <p className="text-sm text-[#334343] mt-1"ng tra>Explore Sri Lanka with customized private tours,scenic adventures, cultural experiences and wildlife safaris.</p>
      </div>
      <div>
        <Link to="/sri-lanka-tour-packages" className="text-sm text-[#207070] font-semibold hover:underline">See all packages →</Link>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {hotPackages.map((p) => (
        <motion.div
          key={p.id}
          whileHover={{ scale: 1.02 }}
          className="rounded-2xl overflow-hidden bg-white shadow-lg border border-transparent hover:border-[#E8F8F6] transition"
        >
          <div className="relative h-56">
            <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
            
          </div>

          <div className="p-5">
            <h3 className="text-xl font-semibold text-[#105050]">{p.name}</h3>
            <div className="text-sm text-[#334343] mt-1">{p.duration}</div>
            <div className="mt-4 flex items-center justify-between">
              {/*
              <div>
                <div className="text-lg font-bold text-[#105050]">USD {p.price.toLocaleString()}</div>
                <div className="text-xs text-[#556565]">Two Person </div>
              </div>
              */}
              <div>
                <Link to={`/sri-lanka-tour-packages/${createSlug(p.name)}`} className="inline-block bg-[#105050] text-white px-4 py-2 rounded-full text-sm font-semibold  transition">
                  View
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

            {/* DESTINATIONS CAROUSEL (small hero-style cards) */}
      <section className="py-10 bg-gradient-to-b from-white to-[#F7FFFE]">
        <div className="max-w-6xl mx-auto px-6 mb-6">
          <h2 className="text-2xl font-bold text-[#105050]">Best Places to Visit in Sri Lanka</h2>
          <p className="text-sm text-[#334343] mt-1"> Discover Sri Lanka's ancient cities, scenic mountains,
  tropical beaches and unforgettable wildlife experiences</p>
        </div>

        <div className="max-w-6xl mx-auto px-6">
         <Swiper
  slidesPerView={1.15}
  spaceBetween={18}
  breakpoints={{
    640: { slidesPerView: 1.5 },
    1024: { slidesPerView: 3 },
  }}
  loop
  autoplay={{ delay: 3500 }}
  modules={[Autoplay]}
>
  {slides.map((s, idx) => (
    <SwiperSlide key={idx}>
      <Link
        to={`/sri-lanka-tour-packages`}
        className="block"
        onClick={(e) => e.stopPropagation()} // prevents swiper drag conflict
      >
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="rounded-2xl overflow-hidden shadow-lg cursor-pointer"
        >
          <div className="relative h-[260px]">
            <img
              src={s.img}
              alt={s.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute left-5 bottom-5 text-white">
              <h4 className="text-xl font-bold">{s.title}</h4>
              <p className="text-xs max-w-xs">{s.description}</p>
            </div>
          </div>
        </motion.div>
      </Link>
    </SwiperSlide>
  ))}
</Swiper>
        </div>
      </section>

     



{/* -------- REAL TRAVELERS, REAL MEMORIES -------- */}
<section className="py-16 bg-white">
  <div className="max-w-6xl mx-auto px-4 sm:px-6">

    {/* HEADING */}
    <div className="text-center mb-10">
      <h2 className="text-3xl md:text-4xl font-bold text-[#105050] mb-3 font-[Pacifico]">
        Real Travelers, Real Memories
      </h2>

      <p className="text-[#334343]">
        Explore beautiful moments shared by our travelers
      </p>
    </div>

    {/* PHOTO-ONLY INSTAGRAM STYLE GALLERY */}
    <div className="columns-2 sm:columns-3 lg:columns-4 gap-1 bg-white">

      {guestPhotos.map((photo, index) => (
        <button
          key={index}
          type="button"
          onClick={() => setSelectedGuestPhoto(photo)}
          aria-label={`View travel photo ${index + 1}`}
          className="block w-full mb-1 break-inside-avoid cursor-pointer overflow-hidden !border-0 !shadow-none !rounded-none !p-0 !bg-transparent"
          style={{
            background: "transparent",
            border: "none",
            padding: 0,
            marginTop: 0,
            boxShadow: "none",
            borderRadius: 0,
            outline: "none"
          }}
        >
          <img
            src={photo.src}
            alt={photo.alt || "Travel Photo"}
            loading="lazy"
            className="block w-full h-auto !border-0 !rounded-none !shadow-none !p-0"
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              border: "none",
              borderRadius: 0,
              padding: 0,
              background: "transparent",
              boxShadow: "none"
            }}
          />
        </button>
      ))}

    </div>
  </div>

  {/* FULLSCREEN IMAGE VIEWER */}
  {selectedGuestPhoto && (
    <div
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
      onClick={() => setSelectedGuestPhoto(null)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Guest photo viewer"
        className="relative max-w-5xl w-full flex justify-center"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          type="button"
          onClick={() => setSelectedGuestPhoto(null)}
          aria-label="Close photo"
          className="absolute -top-12 right-0 text-white text-3xl bg-transparent border-0"
        >
          ×
        </button>

        <img
          src={selectedGuestPhoto.src}
          alt={selectedGuestPhoto.alt || "Travel Photo"}
          className="max-w-full max-h-[85vh] w-auto h-auto object-contain border-0 rounded-none"
        />

      </div>
    </div>
  )}
</section>



      {/* ---------------- BLOG SECTION ---------------- */}
      <section className="py-24 bg-[#F0F0F0]">
        <div className="max-w-6xl mx-auto px-4 mb-12 text-center">
          <h2 className="text-3xl font-bold text-[#105050] mb-3 font-[Pacifico]"> Sri Lanka Travel Guides & Tips</h2>
          <p className="text-[#010100]">Discover the best places to visit in Sri Lanka,
  travel itineraries, local travel tips and expert
  advice for planning your perfect holiday</p>
        </div>
        <SplitPreviewBlogs homeBlogs={homeBlogs} />
      </section>

      {/* ---------------- WHY US ---------------- */}
      <section className="py-20 bg-[#D0F0F0]">
        <div className="max-w-6xl mx-auto text-center mb-12 px-4">
          <h2 className="text-3xl font-bold mb-3 text-[#105050] font-[Pacifico]">Why Choose Us</h2>
          <p className="text-[#010100]">We go beyond ordinary tours — here’s what makes us different</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto px-4">
          {whyUs.map((item, i) => (
            <motion.div
              key={i}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-xl bg-[#F0F0F0] shadow hover:shadow-lg transition flex flex-col items-center text-center"
            >
              {item.icon}
              <h3 className="text-lg font-semibold mt-4 mb-2 text-[#207070]">{item.title}</h3>
              <p className="text-[#010100] text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------------- WHAT OUR TRAVELERS SAY (NEW) ---------------- */}
      <section className="hidden py-20 bg-[#F7FFFE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="uppercase tracking-[0.2em] text-xs font-semibold text-[#207070] mb-3">Customer Experiences</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#105050] mb-3 font-[Pacifico]">What Our Travelers Say</h2>
            <p className="text-[#334343] max-w-2xl mx-auto">See how guest stories can appear on your homepage.</p>
            <p className="mt-3 inline-block rounded-full bg-[#E8F8F6] px-4 py-1.5 text-xs font-semibold text-[#105050]">Demo reviews — fictional examples, not customer testimonials</p>
          </div>

          {customerReviews.length > 0 ? (
            <Swiper
              slidesPerView={1.08}
              spaceBetween={20}
              breakpoints={{
                640: { slidesPerView: 1.6 },
                1024: { slidesPerView: 3 },
              }}
              loop={customerReviews.length > 3}
              autoplay={customerReviews.length > 3 ? { delay: 4500, disableOnInteraction: false } : false}
              pagination={{ clickable: true }}
              modules={[Autoplay, Pagination]}
              className="!pb-12"
            >
              {customerReviews.map((item, index) => (
                <SwiperSlide key={index} className="!h-auto">
                  <motion.div whileHover={{ y: -4 }} className="h-full rounded-2xl bg-white shadow-md border border-[#E8F8F6] p-6 flex flex-col">
                    {item.rating > 0 && (
                      <div className="flex items-center gap-1 mb-5" aria-label={`${item.rating} out of 5 stars`}>
                        {Array.from({ length: Math.min(5, Math.max(0, item.rating)) }, (_, starIndex) => (
                          <Star key={starIndex} className="w-5 h-5 text-amber-500 fill-current" />
                        ))}
                      </div>
                    )}
                    <p className="text-[#334343] text-sm leading-relaxed flex-1 mb-6">“{item.review}”</p>
                    <div className="flex items-center gap-3 border-t border-[#E8F8F6] pt-4">
                      {item.photo ? (
                        <img src={item.photo} alt={item.name || "Traveler"} loading="lazy" className="w-12 h-12 rounded-full object-cover" />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[#D0F0F0] flex items-center justify-center text-[#105050] font-bold text-lg" aria-hidden="true">{item.name?.charAt(0) || "T"}</div>
                      )}
                      <div className="min-w-0">
                        <h3 className="text-[#105050] font-semibold text-sm">{item.name}</h3>
                        {item.country && <p className="text-[#556565] text-xs">{item.country}</p>}
                        {item.tour && <p className="text-[#207070] text-xs mt-1">{item.tour}</p>}
                      </div>
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="rounded-3xl border border-[#D0F0F0] bg-white px-6 py-14 text-center shadow-sm">
              <Star className="w-12 h-12 text-[#207070] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#105050] mb-2">Traveler stories coming soon</h3>
              <p className="text-[#334343] max-w-lg mx-auto text-sm">Verified feedback from our guests will be featured here when it is available.</p>
            </div>
          )}
        </div>
      </section>

      {/* ---------------- PLAN YOUR TRIP ---------------- */}
{/* ---------------- PLAN YOUR TRIP (OPTIMIZED) ---------------- */}
<section className="py-24 bg-[#F0F0F0] text-center">
  <div className="max-w-5xl mx-auto px-4">
    <p className="uppercase tracking-widest text-[#207070] mb-2 text-sm">3 Steps to Your Perfect Trip</p>
    <h2 className="text-3xl md:text-4xl font-bold text-[#105050] mb-4 font-[Pacifico]">
      Plan Your Perfect Sri Lanka Holiday
    </h2>
    <p className="text-[#010100] max-w-3xl mx-auto mb-12">
      Whether you are planning a romantic getaway,
  family holiday or wildlife adventure, our local
  travel experts will create a personalized Sri Lanka
  itinerary that fits your interests, budget and travel dates
    </p>

    {/* Motion container with stagger (MUCH faster) */}
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.25 }}
      className="grid md:grid-cols-3 gap-12 mb-12"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.25 } }
      }}
    >
      {steps.map((step, index) => (
        <motion.div
          key={index}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 }
          }}
          className="flex flex-col items-center"
        >
          <div className="w-32 h-32 rounded-full overflow-hidden mb-5 border-2 border-[#207070]/70 shadow-sm">
            <img
              src={step.img.replace('.jpg', '.webp')} 
              alt={step.title}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <h3 className="text-lg font-semibold text-[#105050] mb-2">{step.title}</h3>
          <p className="text-[#010100] text-sm max-w-xs">{step.desc}</p>
        </motion.div>
      ))}
    </motion.div>

    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

  <Link
    to="/contact"
    className="inline-flex items-center justify-center
    w-full sm:w-auto bg-[#105050] text-[#F0F0F0]
    border-2 border-[#105050] font-semibold px-8 py-3
    rounded-full hover:bg-[#206070] hover:border-[#206070]
    transition"
  >
    Start Planning Now
  </Link>

  <Link
    to="/free-sri-lanka-itinerary"
    className="inline-flex items-center justify-center
    w-full sm:w-auto border-2 border-[#105050]
    text-[#105050] font-semibold px-8 py-3 rounded-full
    hover:bg-[#D0F0F0] transition"
  >
    Get Your Free Sri Lanka Itinerary
  </Link>

</div>
  </div>
</section>

    </div>
  );
}

/* ---------------- SPLIT PREVIEW BLOG COMPONENT ---------------- */
//* ---------------- SPLIT PREVIEW BLOG COMPONENT ---------------- */
function SplitPreviewBlogs({ homeBlogs }) {
  const [activeBlog, setActiveBlog] = useState(
    homeBlogs && homeBlogs.length > 0 ? homeBlogs[0] : null
  );

  if (!homeBlogs || homeBlogs.length === 0) return null;

  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* ---------------- Desktop Split Layout ---------------- */}
      <div className="hidden md:grid md:grid-cols-2 gap-8 items-center">
        {activeBlog && (
          <motion.div
            key={activeBlog.id}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.5 }}
            className="h-[400px] rounded-2xl overflow-hidden shadow-lg relative"
          >
            <img
              src={activeBlog.image}
              alt={activeBlog.title}
              loading="lazy"
              className="w-full h-full object-cover transition duration-500"
            />
            <div className="absolute inset-0 bg-black/40 flex items-end p-6">
              <h3 className="text-2xl font-bold text-white">{activeBlog.title}</h3>
            </div>
          </motion.div>
        )}

        <div className="flex flex-col gap-6">
          {homeBlogs.map((blog) => (
            <motion.div
              key={blog.id}
              onMouseEnter={() => setActiveBlog(blog)}
              onClick={() => setActiveBlog(blog)}
              whileHover={{ scale: 1.02 }}
              className={`p-5 rounded-xl shadow-md cursor-pointer transition bg-[#F0F0F0] hover:bg-[#D0F0F0] border-l-4 ${
                activeBlog?.id === blog.id ? "border-[#207070]" : "border-transparent"
              }`}
            >
              <h3 className="text-xl font-semibold text-[#105050] mb-1">{blog.title}</h3>
              <p className="text-[#010100] text-sm mb-2 line-clamp-2">{blog.excerpt}</p>
              <Link to={`/blog/${blog.slug || blog.id}`} className="text-[#207070] font-semibold text-sm">
                Read More →
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ---------------- Mobile Carousel Layout ---------------- */}
      <div className="md:hidden">
        <Swiper
          slidesPerView={1.1}
          spaceBetween={16}
          loop
          autoplay={{ delay: 3500 }}
          pagination={{ clickable: true }}
          modules={[Autoplay, Pagination]}
        >
          {homeBlogs.map((blog) => (
            <SwiperSlide key={blog.id}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl overflow-hidden shadow-lg cursor-pointer"
                onClick={() => setActiveBlog(blog)}
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  loading="lazy"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 bg-[#F0F0F0]">
                  <h3 className="text-lg font-semibold text-[#105050] mb-1">{blog.title}</h3>
                  <p className="text-[#010100] text-sm line-clamp-2 mb-2">{blog.excerpt}</p>
                  <Link to={`/blog/${blog.slug || blog.id}`}className="text-[#207070] font-semibold text-sm">
                    Read More →
                  </Link>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

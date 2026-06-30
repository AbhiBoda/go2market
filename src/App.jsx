import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Fuel,
  ShoppingBag,
  Wine,
  Coffee,
  Clock,
  Phone,
  Star,
  Navigation,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Mail,
  BadgeCheck,
  Car,
  ChevronRight,
  Quote,
  Flame,
  Crown,
  CreditCard,
  Menu,
  X,
} from "lucide-react";
function Card({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

function CardContent({ className = "", children }) {
  return <div className={className}>{children}</div>;
}

function Button({ className = "", variant, children }) {
  const variantClass = variant === "outline" ? "border bg-transparent" : "";
  return (
    <button type="button" className={`${variantClass} inline-flex items-center justify-center transition ${className}`}>
      {children}
    </button>
  );
}

const brands = [
  "/images/76-logo.png",
  "/images/shell-logo.png",
  "/images/bp-logo.png",
  "/images/mobil-logo.png",
  "/images/marathon-logo.png",
];

const locations = [
  {
    name: " Darien",
    brandLogo: "/images/76-logo.png",
    address: "402 Plainfield Rd, Darien, IL",
    hours: "Open daily · 5:00 AM - 10:00 PM",
    tag: "Fuel · Snacks · Coffee · Convenience · Beer",
    image: "/images/darienfront.png",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=402+Plainfield+Rd+Darien+IL+60561",
    directionsLink:
      "https://www.google.com/maps/dir/?api=1&destination=402+Plainfield+Rd+Darien+IL+60561",
    },
  {
    name: "Aurora",
    brandLogo: "/images/shell-logo.png",
    address: "407 S Lake Street, Aurora, IL",
    hours: "Open daily · 24 Hours",
    tag: "Fuel · Snacks · Coffee · Beer & Wine",
    image: "",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=407+South+Lake+Street+Aurora+IL+60506",
    directionsLink:
      "https://www.google.com/maps/dir/?api=1&destination=407+South+Lake+Street+Aurora+IL+60506",
    },
    {
    name: "Des Plaines",
    brandLogo: "/images/mobil-logo.png",
    address: "1222 Lee St, Des Plaines, IL",
    hours: "Open daily · 24 Hours",
    tag: "Fuel · Snacks · Coffee · Essentials · Beer&Wine",
    image: "",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=1222+Lee+St+DesPlaines+IL+60018",
    directionsLink:
      "https://www.google.com/maps/dir/?api=1&destination=1222+Lee+St+DesPlaines+IL+60018",
    },
  {
    name: "Mokena",
    brandLogo: "/images/mobil-logo.png",
    address: "19301 LaGrange Rd, Mokena, IL",
    hours: "Open daily · 5:00 AM - 11:00 PM",
    tag: "Fuel · Snacks · Coffee · Essentials",
    image: "",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=19301+LaGrange+Rd+Mokena+IL+60448",
    directionsLink:
      "https://www.google.com/maps/dir/?api=1&destination=19301+LaGrange+Rd+Mokena+IL+60448",
    },
  {
    name: "Oak Forest Liquor Store",
    brandLogo: "/images/go2liquors-logo.png",
    address: "15103 Cicero Ave, Oak Forest, IL",
    hours: "Open daily · 5:00 AM - 11:00 PM",
    tag: "Fuel · Snacks · Coffee · Essentials",
    image: "",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=15103+Cicero+Ave+Oak+Forest+IL+60452",
    directionsLink:
      "https://www.google.com/maps/dir/?api=1&destination=15103+Cicero+Ave+Oak+Forest+IL+60452",
    },
  {
    name: "Hazel Crest",
    brandLogo: "/images/marathon-logo.png",
    address: "1802 W 170th St, Hazel Crest, IL",
    hours: "Open daily · 5:00 AM - 11:00 PM",
    tag: "Fuel · Snacks · Coffee · Essentials",
    image: "",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=1802+W+170th+St+HazelCrest+IL+60429",
    directionsLink:
      "https://www.google.com/maps/dir/?api=1&destination=1802+W+170th+St+HazelCrest+IL+60429",
    },
  {
    name: "Homewood",
    brandLogo: "/images/shell-logo.png",
    address: "2138 W 183rd St, Homewood, IL",
    hours: "Open daily · 5:00 AM - 11:00 PM",
    tag: "Fuel · Snacks · Coffee · Essentials",
    image: "",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=2138+W+183rd+St+Homewood+IL+60430",
    directionsLink:
      "https://www.google.com/maps/dir/?api=1&destination=2138+W+183rd+St+Homewood+IL+60430",
    },
  {
    name: "Harvey Liquor Store",
    brandLogo: "/images/go2liquors-logo.png",
    address: "16301 Halsted St, Harvey, IL",
    hours: "Open daily · 5:00 AM - 11:00 PM",
    tag: "Fuel · Snacks · Coffee · Essentials",
    image: "",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=16301+Halsted+St+Harvey+IL+60426",
    directionsLink:
      "https://www.google.com/maps/dir/?api=1&destination=16301+Halsted+St+Harvey+IL+60426",
    },
  {
    name: "East Chicago",
    brandLogo: "/images/bp-logo.png",
    address: "819 E Chicago Ave, East Chicago, IN",
    hours: "Open daily · 5:00 AM - 11:00 PM",
    tag: "Fuel · Snacks · Coffee · Essentials",
    image: "",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=819+E+Chicago+Ave+East+Chicago+IN+46312",
    directionsLink:
      "https://www.google.com/maps/dir/?api=1&destination=819+E+Chicago+Ave+East+Chicago+IN+46312",
    },
  
];
const aboutImages = [
  "/images/about/sliding store image1.png",
  "/images/about/outside store.png",
  "/images/about/outside store1.png",
];

const services = [
  {
    icon: Fuel,
    title: "Quality Fuel",
    image: "/images/services/fuel.png",
    description: "Reliable fuel service, clean pump areas, bright lighting, and a fast stop for everyday drivers.",
  },
  {
    icon: ShoppingBag,
    title: "Convenience Store",
    image: "/images/services/convenience store.png",
    description: "Snacks, cold drinks, household basics, phone accessories, and travel essentials.",
  },
  {
    icon: Wine,
    title: "Liquor, Beer & Wine",
    image: "/images/services/liquor,beer,wine.png",
    description: "A strong beverage selection with beer, wine, spirits, mixers, and weekend-ready options at selected stores.",
  },
  {
    icon: Coffee,
    title: "Coffee & Quick Bites",
    image: "/images/services/coffee and bites.png",
    description: "Fresh coffee, grab-and-go food, chilled beverages, and simple options for busy mornings.",
  },
  {
  icon: CreditCard,
  title: "ATM, Lottery & More",
  image: "/images/services/atm and lottery.png",
  description:
    "Convenient everyday services including ATM access, lottery tickets, and other in-store essentials.",
  },
  {
  icon: Flame,
  title: "Propane Services",
  image: "/images/services/propane.png",
  description:
    "Propane exchange and refill options for grilling, heating, camping, and everyday outdoor needs.",
},
];

const features = [
  "Bright, clean, and easy-to-shop stores",
  "Fast checkout for customers on the move",
  "Fuel, drinks, snacks, and liquor in one place",
  "Local business built around friendly service",
];

const gallery = [
  "https://images.unsplash.com/photo-1542367592-8849eb950fd8?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1601924638867-3ec4a3b8b0a6?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=900&q=85",
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

function Go2MarketLogo() {
  return (
    <div className="group h-[200px] w-[400px] [perspective:1000px]">
      <div
        className="
          relative h-full w-full
          transition-transform duration-700
          [transform-style:preserve-3d]
          group-hover:[transform:rotateY(180deg)]
        "
      >
        {/* Front */}
        <div
          className="
            absolute inset-0
            flex items-center justify-center
            [backface-visibility:hidden]
          "
        >
          <img
            src="/images/go2market-logo.png"
            alt="Go2Market"
            className="h-full w-auto object-contain"
          />
        </div>

        {/* Back */}
        <div
          className="
            absolute inset-0
            flex items-center justify-center
            [transform:rotateY(180deg)]
            [backface-visibility:hidden]
          "
        >
          <img
            src="/images/go2liquors-logo.png"
            alt="Go2 Liquors"
            className="h-full w-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
}

const devChecks = [
  { name: "has services", pass: services.length >= 6 },
  { name: "has locations", pass: locations.length >= 3 },
  { name: "has gallery images", pass: gallery.length >= 4 },
];

if (typeof console !== "undefined") {
  devChecks.forEach((check) => console.assert(check.pass, `Go2market website check failed: ${check.name}`));
}

export default function Go2MarketWebsite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutIndex, setAboutIndex] = useState(0);

useEffect(() => {
  const timer = setInterval(() => {
    setAboutIndex((prev) => (prev + 1) % aboutImages.length);
  }, 2000);

  return () => clearInterval(timer);
}, []);
  return (
    <div className="min-h-screen bg-white text-slate-950 selection:bg-red-600 selection:text-white">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-2xl">
        <nav className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-8">
          <a href="#home" className="flex h-full items-center -ml-25">
            <Go2MarketLogo />
          </a>

          <div className="hidden items-center gap-8 text-sm font-bold text-slate-700 md:flex">
            <a href="#about" className="transition hover:text-red-600">About Us</a>
            <a href="#loyalty" className="transition hover:text-red-600">Loyalty</a>
            <a href="#services" className="transition hover:text-red-600">Services</a>
            <a href="#locations" className="transition hover:text-red-600">Locations</a>
            <a href="#contact" className="transition hover:text-red-600">Contact</a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-lg shadow-red-600/25 transition hover:bg-red-700"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="absolute right-6 top-24 w-72 rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl"
          >
        {[
          ["About Us", "#about"],
          ["Loyalty Program", "#loyalty"],
          ["Our Locations", "#locations"],
          ["Services", "#services"],
          ["Contact", "#contact"],
          ].map(([label, href]) => (
        <a
          key={label}
          href={href}
          onClick={() => setMenuOpen(false)}
          className="block rounded-2xl px-5 py-4 font-black text-slate-700 transition hover:bg-red-50 hover:text-red-600"
        >
          {label}
        </a>
    ))}
  </motion.div>
)}
      </header>

      <main id="home" className="overflow-hidden pt-24">
        <section id="about" className="bg-slate-950 px-6 py-24 text-white">
  <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-slate-900 shadow-2xl lg:grid-cols-2">
    
    <div className="relative min-h-[520px] overflow-hidden">
      {aboutImages.map((image, index) => (
        <motion.img
          key={image}
          src={image}
          alt="Go2Market store"
          className="absolute inset-0 h-full w-full object-cover"
          initial={false}
          animate={{
            opacity: index === aboutIndex ? 1 : 0,
            scale: index === aboutIndex ? 1 : 1.08,
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/50" />

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-3">
        {aboutImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setAboutIndex(index)}
            className={`h-3 w-3 rounded-full transition ${
              index === aboutIndex ? "bg-red-600" : "bg-white/70"
            }`}
          />
          
        ))}
      </div>
    </div>

    <motion.div
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="flex flex-col justify-center px-8 py-16 lg:px-16"
    >
      <p className="font-black uppercase tracking-[0.3em] text-red-500">
        About Go2Stores
      </p>

      <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
        Your Trusted Neighborhood{" "}
        <span className="text-red-500">Convenience</span> Destination
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-300">
        At Go2Market LLC, we are committed to providing a fast, convenient,
        and enjoyable shopping experience for every customer. Whether you're
        fueling your vehicle, grabbing your morning coffee, picking up everyday
        essentials, or selecting from our beer, wine, and liquor collection,
        our goal is to make every visit quick, easy, and welcoming.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {[
          ["Quality Fuel", "Reliable fuel for everyday travel."],
          ["Wide Selection", "Everything you need in one convenient place."],
          ["Great Coffee", "Fresh coffee and quick bites on the go."],
          ["Friendly Service", "A welcoming store experience every visit."],
        ].map(([title, text]) => (
          <div key={title}>
            <h3 className="text-lg font-black text-white">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
          </div>
        ))}
      </div>

      
    </motion.div>
  </div>
</section>
        
        <section className="relative z-10 -mt-20 px-6 pb-20">
          <div className="mx-auto grid max-w-7xl gap-5 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-200/80 md:grid-cols-3">
            {[
              [BadgeCheck, "Trusted local operator", "Built as a professional LLC for multiple gas station and liquor store locations."],
              [Flame, "High-demand categories", "Fuel, beverages, snacks, liquor, beer, coffee, and essentials under one brand."],
              [Car, "Designed for daily traffic", "Clear store layout, quick checkout flow, and practical customer convenience."],
            ].map(([Icon, title, desc]) => (
              <div key={title} className="flex gap-4 rounded-[1.5rem] bg-slate-50 p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-black">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="loyalty" className="bg-white px-6 py-16">
  <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-red-600 to-red-800 p-8 text-white shadow-2xl md:p-12">
    <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
      <div>
        <p className="font-black uppercase tracking-[0.3em] text-red-100">
          Coming Soon
        </p>

        <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
          Go2Market Loyalty Program
        </h2>

        <p className="mt-4 max-w-2xl text-lg leading-8 text-red-50">
          Earn rewards, enjoy member-only benefits, and get more value from
          every visit. Our loyalty program is coming soon to make your everyday
          stops even better.
        </p>
      </div>

      <div className="rounded-3xl bg-white/15 p-6 text-center backdrop-blur">
        <p className="text-5xl font-black">Soon</p>
        <p className="mt-2 text-sm font-black uppercase tracking-widest text-red-100">
          Rewards are on the way
        </p>
      </div>
    </div>
  </div>
</section>

        <section id="services" className="bg-white px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl text-center">
              <p className="font-black uppercase tracking-[0.3em] text-red-600">What we offer</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">Everything customers need in one clean, quick stop.</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">Designed for busy drivers, local families, weekend shoppers, and daily customers who want speed, selection, and service.</p>
            </motion.div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.div key={service.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: index * 0.08 }}>
                    <Card className="overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300">

  {/* Background Image */}
  <div className="relative h-56">
    <img
      src={service.image}
      alt={service.title}
      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
    />

    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
  </div>

  {/* White Content */}
  <div className="relative bg-white rounded-t-[35px] -mt-8 px-8 pb-8 pt-12">

    {/* Floating Icon */}
    <div className="absolute -top-8 left-1/2 -translate-x-1/2 h-16 w-16 rounded-full bg-red-600 flex items-center justify-center shadow-xl">

      <Icon className="text-white h-8 w-8"/>

    </div>

    <h3 className="mt-2 text-2xl font-black text-center">
      {service.title}
    </h3>

    <p className="mt-4 text-center text-slate-600 leading-7">
      {service.description}
    </p>

  </div>

</Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="experience" className="bg-slate-950 px-6 py-24 text-white">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.6 }}>
              <p className="font-black uppercase tracking-[0.3em] text-red-400">Customer experience</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">A stronger brand experience than a regular corner store.</h2>
              <p className="mt-6 text-lg leading-8 text-slate-300">The website presents Go2market as clean, reliable, convenient, and customer-focused — the kind of place people remember and return to.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                    <p className="font-semibold text-slate-100">{feature}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative">
              <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-red-600/30 blur-3xl" />
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-5">
                  <img src="/images/beveragecooler.png" alt="Beverage cooler" className="h-72 w-full rounded-[2rem] object-cover shadow-2xl" />
                  <div className="rounded-[2rem] border border-white/10 bg-white/10 p-7 backdrop-blur-xl shadow-xl">
                    <ShieldCheck className="h-8 w-8 text-red-300" />
                    <p className="mt-5 text-3xl font-black">Reliable service customers trust.</p>
                  </div>
                </div>
                <div className="space-y-5 pt-10">
                  <div className="rounded-[2rem] border border-white/10 bg-white/10 p-7 backdrop-blur">
                    <Quote className="h-8 w-8 text-red-300" />
                    <p className="mt-5 text-xl font-black leading-8">“A clean, quick stop with everything customers expect.”</p>
                  </div>
                  <img src="/images/centeraisle.png" alt="Coffee and snacks" className="h-80 w-full rounded-[2rem] object-cover shadow-2xl" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="bg-red-600 px-6 py-20 text-white">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
            {[
              ["Clean", "Well-maintained stores and fuel areas"],
              ["Fast", "Quick checkout and easy customer flow"],
              ["Local", "Built for neighborhood convenience"],
            ].map(([title, desc]) => (
              <motion.div key={title} whileHover={{ y: -6 }} className="rounded-[1.75rem] border border-white/20 bg-white/10 p-8 backdrop-blur">
                <p className="text-5xl font-black">{title}</p>
                <p className="mt-4 text-lg text-red-50">{desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="locations" className="bg-slate-50 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-black uppercase tracking-[0.3em] text-red-600">Visit us</p>
                <h2 className="mt-4 max-w-2xl text-4xl font-black tracking-tight md:text-6xl">Find our store location near you.</h2>
              </div>
              
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {locations.map((location, index) => (
                <motion.div key={location.name} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: index * 0.08 }}>
                  <Card className="group h-full overflow-hidden rounded-[2rem] border-0 bg-white shadow-xl shadow-slate-200/80 transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                    <div className="relative h-52 overflow-hidden">
                      <img src={location.image} alt={location.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                      <div className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-wider text-red-600">{location.tag}</div>
                    </div>
                    <CardContent className="p-8">
                      <div>
                        <h3 className="text-2xl font-black">
                          {location.name}
                        </h3>
                        {location.brandLogo && (
                      <img
                        src={location.brandLogo}
                        alt={`${location.name} Brand`}
                        className="mt-3 h-10 w-auto object-contain"
                      />
                        )}
                      </div>
                      <div className="mt-5 space-y-4 text-slate-600">
                        <p className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-red-600" /> {location.address}</p>
                        <p className="flex gap-3"><Clock className="mt-1 h-5 w-5 shrink-0 text-red-600" /> {location.hours}</p>
                      </div>
                      <a
                        href={location.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-7 flex w-full items-center justify-center rounded-full border border-red-200 py-4 font-black text-red-600 transition hover:bg-red-600 hover:text-white"
                      >
                        View Location
                      </a>
                      
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

<section className="bg-white py-20 overflow-hidden">
  <div className="text-center mb-10">
    <p className="text-red-600 font-black uppercase tracking-[0.3em]">
      Brands We Partner With
    </p>

    
  </div>

  <div className="relative overflow-hidden">

    <motion.div
      animate={{ x: ["0%", "-100%"] }}
      transition={{
        repeat: Infinity,
        duration: 18,
        ease: "linear",
      }}
      className="flex gap-20 w-max"
    >
      {[...brands, ...brands].map((logo, index) => (
        <img
          key={index}
          src={logo}
          alt="Brand Logo"
          className="h-16 object-contain duration-300"
        />
      ))}
    </motion.div>

  </div>
</section>

        <section id="contact" className="relative bg-slate-950 px-6 py-24 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(220,38,38,0.35),transparent_35%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="font-black uppercase tracking-[0.3em] text-red-400">Contact</p>
              <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">Let customers reach Go2stores easily.</h2>
              <p className="mt-6 text-lg leading-8 text-slate-300">Use this section for business inquiries, store questions, partnerships, customer service, and location information.</p>
              <div className="mt-8 space-y-4 text-slate-200">
                <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-red-400" /> info@go2stores.com</p>
                <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-red-400" /> Illinois, United States</p>
              </div>
            </div>

            <Card className="rounded-[2rem] border-white/10 bg-white p-2 text-slate-950 shadow-2xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-black">Business Inquiry</h3>
                <p className="mt-2 text-slate-600">Replace the placeholder contact info with your real phone, email, and store addresses.</p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <input className="rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100" placeholder="Full name" />
                  <input className="rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100" placeholder="Phone number" />
                  <input className="rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100 md:col-span-2" placeholder="Email address" />
                  <textarea className="min-h-36 rounded-2xl border border-slate-200 px-5 py-4 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100 md:col-span-2" placeholder="How can we help?" />
                </div>
                <Button className="mt-6 h-14 w-full rounded-full bg-red-600 text-base font-black text-white hover:bg-red-700">
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="bg-white px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-slate-500 md:flex-row md:items-center">
          <p className="font-semibold">© 2026 Go2market LLC. All rights reserved.</p>
          <div className="flex gap-6 font-semibold">
            <a href="#services" className="hover:text-red-600">Services</a>
            <a href="#locations" className="hover:text-red-600">Locations</a>
            <a href="#contact" className="hover:text-red-600">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

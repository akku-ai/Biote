import Navbar from "./Navbar";
import heroImg from "../assets/1.png";          // change as needed
import service1 from "../assets/2.png";     // replace with real assets
import service2 from "../assets/3.png";
import service3 from "../assets/4.png";
import service4 from "../assets/5.png";
import webdevImg from "../assets/6.png";
import contentImg from "../assets/7.png";
import designImg from "../assets/8.png";
import dashboardImg from "../assets/9.png";
import blog1 from "../assets/10.png";
import blog2 from "../assets/11.png";
import blog3 from "../assets/12.png";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full">

      {/* ---------------- NAVBAR ---------------- */}
      <Navbar />

      {/* ---------------- HERO SECTION ---------------- */}
     <section className="w-full bg-gradient-to-br from-[#F4FBFF] via-[#F4FBFF] to-[#EAF4FF] px-6 lg:px-20 py-20 flex flex-col lg:flex-row items-center justify-between">

  {/* LEFT CONTENT */}
  <div className="flex-1 max-w-xl">
    <h1 className="text-[32px] sm:text-[42px] lg:text-[54px] font-extrabold leading-[1.15] text-gray-900">
      Bringing <span className="text-[#00AEEF]">Ideas To Life</span> Through
      <br className="hidden lg:block" />
      Simple & Modern Web
      <br className="hidden lg:block" />
      Experiences.
    </h1>

    <p className="mt-6 text-[17px] sm:text-[18px] text-gray-600 leading-relaxed max-w-[550px]">
      We believe a good website should be clear, functional, and effortless to
      navigate. That’s why we approach every project with simplicity and purpose—
      designing and developing experiences that feel natural to users. And after
      launch, we stay with you to keep everything running smoothly.
    </p>

    {/* BUTTONS */}
    <div className="flex gap-5 mt-10">
      <button className="bg-[#0094FF] text-white px-8 py-3 rounded-lg font-semibold shadow-md hover:bg-[#007EE0] transition">
        Contact us
      </button>

      <button className="border border-[#0094FF] px-8 py-3 rounded-lg font-semibold text-[#0094FF] hover:bg-[#0094FF] hover:text-white transition">
        View more
      </button>
    </div>
  </div>

  {/* RIGHT IMAGE */}
  <div className="flex-1 flex justify-center mt-12 lg:mt-0">
    <img
      src="/your-hero-image.png"  // ← Replace with actual image path
      alt="Hero Illustration"
      className="w-[340px] sm:w-[420px] lg:w-[500px] object-contain drop-shadow-xl"
    />
  </div>
</section>


      {/* ---------------- SERVICES SECTION ---------------- */}
      <section className="bg-[#f8f9ff] px-6 lg:px-24 py-24">
        <h2 className="text-4xl md:text-5xl font-extrabold text-left mb-16">
          Complete Web & Design Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14">

          <div className="flex flex-col items-start">
            <img src={service1} alt="" className="h-20 mb-6" />
            <h3 className="text-2xl font-bold mb-3">Web Application</h3>
            <p className="text-gray-600 leading-relaxed">
              Fast, responsive website builds with clean architecture.
            </p>
          </div>

          <div className="flex flex-col items-start">
            <img src={service2} alt="" className="h-20 mb-6" />
            <h3 className="text-2xl font-bold mb-3">Content & SEO</h3>
            <p className="text-gray-600 leading-relaxed">
              Improve visibility and reach more customers organically.
            </p>
          </div>

          <div className="flex flex-col items-start">
            <img src={service3} alt="" className="h-20 mb-6" />
            <h3 className="text-2xl font-bold mb-3">Dashboards</h3>
            <p className="text-gray-600 leading-relaxed">
              Custom dashboards with clear and intuitive data layouts.
            </p>
          </div>

          <div className="flex flex-col items-start">
            <img src={service4} alt="" className="h-20 mb-6" />
            <h3 className="text-2xl font-bold mb-3">UX & UI</h3>
            <p className="text-gray-600 leading-relaxed">
              Clean, modern user interfaces focused on usability.
            </p>
          </div>

        </div>
      </section>

      {/* ---------------- WEB DEVELOPMENT SECTION ---------------- */}
      <section className="flex flex-col lg:flex-row px-6 lg:px-24 py-24 gap-16">

        <div className="w-full lg:w-1/2">
          <img src={webdevImg} className="w-full rounded-lg shadow-lg" alt="" />
        </div>

        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <h2 className="text-4xl font-extrabold mb-6">Website Development made reliable</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            High-quality, responsive website builds that ensure smooth
            performance across all devices. Our development focuses on clarity,
            speed, and long-term reliability.
          </p>
        </div>

      </section>

      {/* ---------------- CONTENT & SEO SECTION ---------------- */}
      <section className="flex flex-col lg:flex-row-reverse px-6 lg:px-24 py-24 gap-16">

        <div className="w-full lg:w-1/2">
          <img src={contentImg} className="w-full rounded-lg shadow-lg" alt="" />
        </div>

        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <h2 className="text-4xl font-extrabold mb-6">Content that gets discovered</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            From clear messaging to SEO-aligned copy, we strengthen your online
            presence and improve visibility across search engines.
          </p>
        </div>

      </section>

      {/* ---------------- DESIGN SECTION ---------------- */}
      <section className="flex flex-col lg:flex-row px-6 lg:px-24 py-24 gap-16">

        <div className="w-full lg:w-1/2">
          <img src={designImg} className="w-full rounded-lg shadow-lg" alt="" />
        </div>

        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <h2 className="text-4xl font-extrabold mb-6">Design that feels intuitive</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            We craft visually clear interfaces with easy navigation, ensuring
            every screen feels natural and purposeful.
          </p>
        </div>

      </section>

      {/* ---------------- DASHBOARD SECTION ---------------- */}
      <section className="flex flex-col lg:flex-row-reverse px-6 lg:px-24 py-24 gap-16">

        <div className="w-full lg:w-1/2">
          <img src={dashboardImg} className="w-full rounded-lg shadow-lg" alt="" />
        </div>

        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <h2 className="text-4xl font-extrabold mb-6">Data made easy to understand</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            We turn complex data into simple dashboards that highlight what
            matters most for better decision-making.
          </p>
        </div>

      </section>

      {/* ---------------- BLOGS SECTION ---------------- */}
      <section className="px-6 lg:px-24 py-24 bg-[#f8f9ff]">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-16">Latest Blogs & News</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div>
            <img src={blog1} className="w-full h-64 object-cover rounded-lg shadow-lg mb-4" />
            <h3 className="text-2xl font-bold mb-2">Blog Title 1</h3>
            <p className="text-gray-600 leading-relaxed">Short description for blog post.</p>
          </div>

          <div>
            <img src={blog2} className="w-full h-64 object-cover rounded-lg shadow-lg mb-4" />
            <h3 className="text-2xl font-bold mb-2">Blog Title 2</h3>
            <p className="text-gray-600 leading-relaxed">Short description for blog post.</p>
          </div>

          <div>
            <img src={blog3} className="w-full h-64 object-cover rounded-lg shadow-lg mb-4" />
            <h3 className="text-2xl font-bold mb-2">Blog Title 3</h3>
            <p className="text-gray-600 leading-relaxed">Short description for blog post.</p>
          </div>

        </div>
      </section>

      {/* ---------------- FOOTER SECTION ---------------- */}
      <footer className="bg-[#111] text-white py-16 px-6 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          <div>
            <h3 className="text-2xl font-bold mb-4">WEBLOOM</h3>
            <p className="text-gray-300">
              We create fast, stable and intuitive digital experiences.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Home</li>
              <li>Services</li>
              <li>Portfolio</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <p className="text-gray-300">contact@weboom.com</p>
            <p className="text-gray-300">+908 89097 890</p>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default Home;

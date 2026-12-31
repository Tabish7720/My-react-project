
// import React from 'react';
// import { Link } from 'react-router-dom';

// const Home = () => {
//     return (
//         <div className="grid grid-cols-[1fr_auto_1fr] items-center px-8 py-4 -mt-4 border-b-2 border-red-500 bg-[#050B24] text-white px-6 py-4">
            
//                 <img
//         src="https://media.istockphoto.com/id/1414890587/vector/tr-monogram-logo-vector-design-illustration.jpg?s=612x612&w=0&k=20&c=ISif82F7rFEv6FguptHXMo-kbQwQak8H-o3fZ9xxElU="
//         alt="TR Logo"
//         className="w-16 h-16 object-contain mt-1 bg-white-500 bg-blue-600 p-3 rounded-lg w-fit mt-3 w-20 h-20 object-contain mix-blend-multiply"
//       />

            

//             <h1 className="text-4xl font-bold">
                
//             </h1>
//             <nav className="col-start-2 flex items-center gap-6 text-gray-700 font-medium whitespace-nowrap">

//                 <Link to="/">Home</Link>
//                 <Link to="/AboutUs">About Us</Link>
//                 <Link to="/ContactUs">Contact Us</Link>
//                 <Link to="/Services">Services</Link>
//                 <Link to="/Work">Works</Link>
//                 <Link to="/Process">Process</Link>
//                 <Link to="/Pricing">Pricing</Link>
//                 <Link to="/Blog">Blog</Link>

//             </nav>


//             <button className="col-start-3 justify-self-end bg-blue-600 text-white px-6 py-3 rounded-lg">
//                 Lets Talk
//             </button>

//         </div>
//     );
// };

// export default Home;

const projects = [
  {
    title: "The future of digital banking",
    category: "Finance Website",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600",
  },
  {
    title: "Sustainable living made simple",
    category: "Ecommerce Website",
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=600",
  },
  {
    title: "Secure IT solutions",
    category: "IT Business Website",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600",
  },
  {
    title: "Inspired spaces",
    category: "Architecture Website",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600",
  },
];

const services = [
  ["✎", "Custom Web Design", "Unique, modern designs tailored to your brand and business."],
  ["‹ ›", "Web Development", "Fast, secure and scalable websites built with modern technology."],
  ["▣", "Responsive Design", "Perfect user experience across desktop, tablet and mobile."],
  ["▤", "UI/UX Design", "Beautiful interfaces with intuitive user experiences."],
  ["♧", "SEO Optimization", "Improve your website visibility and search rankings."],
  ["◇", "Website Maintenance", "Ongoing support and maintenance to keep your website running."],
];

const testimonials = [
  ["Sarah Johnson", "Amazing work! The website transformed our business presence.", "★★★★★"],
  ["Michael Chen", "Professional, creative, and incredibly easy to work with.", "★★★★★"],
  ["Emma Williams", "Our new website exceeded all expectations. Highly recommended!", "★★★★★"],
];

const plans = [
  {
    name: "Starter",
    price: "$799",
    features: ["Personal Portfolio", "5 Pages Website", "Mobile Responsive", "Basic SEO"],
  },
  {
    name: "Business",
    price: "$1,599",
    features: ["Everything in Starter", "10 Pages Website", "Advanced SEO", "Priority Support"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    features: ["Custom Development", "Unlimited Pages", "Premium Support", "Advanced Features"],
  },
];

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">

      
      <header className="bg-[#050b20] text-white">
        <nav className="max-w-7xl mx-auto px-5 py-5 flex items-center justify-between">

          <a href="#home" className="text-xl font-black tracking-tight">
            <span className="text-blue-500">TR</span> TABISH RAZA
            <span className="block text-[9px] tracking-[3px] text-gray-400">
              WEB DESIGNER
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6 text-xs font-medium text-gray-300">
            <a href="#home" className="hover:text-blue-400">Home</a>
            <a href="#about" className="hover:text-blue-400">About</a>
            <a href="#services" className="hover:text-blue-400">Services</a>
            <a href="#work" className="hover:text-blue-400">Work</a>
            <a href="#process" className="hover:text-blue-400">Process</a>
            <a href="#pricing" className="hover:text-blue-400">Pricing</a>
            <a href="#contact" className="hover:text-blue-400">Contact</a>
            <a href="#blog" className="hover:text-blue-400">Blog</a>
          </div>

          <a href="#contact" className="bg-blue-600 hover:bg-blue-700 px-5 py-3 text-xs font-bold rounded">
            LET'S TALK ↗
          </a>
        </nav>
      </header>

      
      <section id="home" className="bg-[#050b20] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 py-16 md:py-24 grid md:grid-cols-2 items-center gap-10">

          <div>
            <p className="text-blue-500 text-xs font-bold tracking-widest mb-4">
              WEB DESIGNER & DIGITAL FREELANCER
            </p>

            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              I DESIGN WEBSITES
              <br />
              THAT <span className="text-blue-500">DRIVE RESULTS.</span>
            </h1>

            <p className="text-gray-400 mt-6 max-w-md text-sm leading-7">
              I help businesses stand out online with strategic,
              high-converting websites that are fast, responsive
              and built to grow.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a href="#work" className="bg-blue-600 px-6 py-3 text-sm font-bold hover:bg-blue-700">
                VIEW MY WORK ↗
              </a>
              <a href="#contact" className="border border-gray-500 px-6 py-3 text-sm font-bold hover:bg-white hover:text-black">
                LET'S WORK TOGETHER ↗
              </a>
            </div>

            <p className="text-gray-400 text-xs mt-10">
              ★★★★★ &nbsp; 50+ Happy Clients Worldwide
            </p>
          </div>


        </div>

        
        <div className="border-t border-gray-800 py-7">
          <div className="max-w-6xl mx-auto px-5 flex flex-wrap justify-around gap-6 text-gray-300 font-bold text-lg">
            <span>Google</span>
            <span>◉ Meta</span>
            <span>✣ Slack</span>
            <span>Shopify</span>
            <span>HubSpot</span>
            <span>Adobe</span>
          </div>
        </div>
      </section>

      
      <section id="work" className="py-20 px-5 bg-slate-50">
        <div className="max-w-7xl mx-auto">

          <p className="text-blue-600 text-xs font-bold tracking-widest">SELECTED WORK</p>

          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-black">Featured Projects</h2>
            <a href="#contact" className="border border-gray-300 px-4 py-3 text-xs font-bold">
              VIEW ALL PROJECTS ↗
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {projects.map((project, index) => (
              <div key={index} className="bg-white shadow-sm hover:shadow-xl transition overflow-hidden">
                <img src={project.image} alt={project.title} className="h-48 w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-bold text-sm">{project.title}</h3>
                  <p className="text-gray-500 text-xs mt-2">{project.category}</p>
                  <a href="#contact" className="text-blue-600 text-xs font-bold mt-4 inline-block">
                    VIEW PROJECT ↗
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      
      <section id="services" className="bg-[#050b20] text-white py-20 px-5">
        <div className="max-w-7xl mx-auto">

          <p className="text-blue-500 text-xs font-bold tracking-widest">WHAT I DO</p>
          <h2 className="text-3xl font-black mt-2 mb-10">Services I Offer</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, index) => (
              <div key={index} className="bg-[#101b38] border border-gray-800 p-7 hover:border-blue-500 transition">
                <div className="text-blue-500 text-3xl mb-5">{service[0]}</div>
                <h3 className="font-bold text-lg">{service[1]}</h3>
                <p className="text-gray-400 text-sm mt-3 leading-6">{service[2]}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      
      <section className="bg-blue-600 text-white py-10 px-5">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            ["50+", "Happy Clients"],
            ["120+", "Projects Completed"],
            ["5+", "Years Experience"],
            ["98%", "Client Satisfaction"],
          ].map((stat, index) => (
            <div key={index}>
              <h2 className="text-4xl font-black">{stat[0]}</h2>
              <p className="text-sm mt-2 text-blue-100">{stat[1]}</p>
            </div>
          ))}
        </div>
      </section>

      
      <section className="py-20 px-5 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <p className="text-blue-600 text-xs font-bold tracking-widest">CLIENTS SAY</p>
          <h2 className="text-3xl font-black mt-2 mb-10">Testimonials</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((item, index) => (
              <div key={index} className="bg-white shadow-sm p-7">
                <span className="text-blue-600 text-3xl">“</span>
                <p className="text-gray-600 text-sm leading-7">{item[1]}</p>
                <div className="mt-6 flex justify-between items-center">
                  <h3 className="font-bold text-sm">{item[0]}</h3>
                  <span className="text-blue-600">{item[2]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section id="process" className="bg-[#050b20] text-white py-20 px-5">
        <div className="max-w-7xl mx-auto">
          <p className="text-blue-500 text-xs font-bold tracking-widest">HOW I WORK</p>
          <h2 className="text-3xl font-black mt-2 mb-12">A Simple, Proven Process</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              ["01", "Discover", "Understand your business goals and requirements."],
              ["02", "Plan", "Create a strategic plan for your website."],
              ["03", "Design", "Build beautiful and user-friendly designs."],
              ["04", "Launch", "Test, deliver and launch your website."],
            ].map((step, index) => (
              <div key={index} className="border-t-2 border-blue-600 pt-6">
                <span className="bg-blue-600 rounded-full px-3 py-2 text-xs font-bold">{step[0]}</span>
                <h3 className="font-bold text-lg mt-6">{step[1]}</h3>
                <p className="text-gray-400 text-sm mt-3 leading-6">{step[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section id="pricing" className="py-20 px-5 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <p className="text-blue-600 text-xs font-bold tracking-widest">PACKAGES</p>
          <h2 className="text-3xl font-black mt-2 mb-10">Simple, Transparent Pricing</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, index) => (
              <div key={index} className={`bg-white border ${plan.popular ? "border-blue-600 border-2" : "border-gray-200"} p-8 relative`}>
                {plan.popular && (
                  <span className="absolute top-0 right-0 bg-blue-600 text-white text-xs px-4 py-2">
                    MOST POPULAR
                  </span>
                )}

                <h3 className="font-bold text-xl">{plan.name}</h3>
                <h2 className="text-4xl font-black text-blue-600 mt-5">{plan.price}</h2>

                <div className="border-t my-7"></div>

                {plan.features.map((feature, i) => (
                  <p key={i} className="text-sm text-gray-600 mb-4">
                    <span className="text-blue-600 mr-2">✓</span>
                    {feature}
                  </p>
                ))}

                <a href="#contact" className={`block text-center mt-8 py-3 font-bold text-sm ${plan.popular ? "bg-blue-600 text-white" : "border border-gray-300"}`}>
                  GET STARTED ↗
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section id="contact" className="bg-[#050b20] text-white py-20 px-5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">

          <div>
            <p className="text-blue-500 text-xs font-bold tracking-widest">GET IN TOUCH</p>
            <h2 className="text-4xl font-black mt-3">
              Let's Build Something Great Together
            </h2>
            <p className="text-gray-400 mt-5 leading-7">
              Have a project in mind? Let's discuss how we can
              bring your ideas to life.
            </p>
            <p className="mt-8 text-sm text-gray-300">✉ tabishraza1400@gmail.com</p>
            <p className="mt-4 text-sm text-gray-300">☎ +91 7239955634</p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you! Your message has been submitted.");
            }}
            className="space-y-5"
          >
            <input required placeholder="Your Name" className="w-full bg-[#101b38] border border-gray-700 p-4 outline-none focus:border-blue-500" />
            <input required type="email" placeholder="Your Email" className="w-full bg-[#101b38] border border-gray-700 p-4 outline-none focus:border-blue-500" />
            <input placeholder="Subject" className="w-full bg-[#101b38] border border-gray-700 p-4 outline-none focus:border-blue-500" />
            <textarea required placeholder="Your Message" rows="5" className="w-full bg-[#101b38] border border-gray-700 p-4 outline-none focus:border-blue-500"></textarea>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 p-4 font-bold">
              SEND MESSAGE ↗
            </button>
          </form>

        </div>
      </section>

      
      <footer className="bg-[#030817] text-white border-t border-gray-800 py-8 px-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-5">
          <div>
            <h2 className="font-black text-lg">
              <span className="text-blue-500">AK</span> TABISH RAZA
            </h2>
            <p className="text-gray-500 text-xs mt-2">
              © 2026 All Rights Reserved.
            </p>
          </div>

          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#home" className="hover:text-blue-500">Home</a>
            <a href="#services" className="hover:text-blue-500">Services</a>
            <a href="#work" className="hover:text-blue-500">Projects</a>
            <a href="#contact" className="hover:text-blue-500">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;


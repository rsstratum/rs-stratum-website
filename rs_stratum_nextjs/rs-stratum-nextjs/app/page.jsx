import Image from 'next/image'
import { Mail, Phone, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Home() {
  const services = [
    "Tender Services",
    "Procurement & Engineering Execution Support",
    "Staffing Solutions",
    "System Management (SOPs, Method Statements, Training)",
    "Business Incubation & Registrations",
    "Government Departmental Services"
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="flex items-center justify-between px-6 py-4 shadow-md">
        <div className="flex items-center space-x-3">
          <Image src="/logo.png" alt="R's STRATUM Logo" width={56} height={56} />
          <h1 className="text-xl font-bold">R's STRATUM</h1>
        </div>
        <nav className="space-x-6 hidden md:flex">
          <a href="#services" className="hover:underline">Services</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      <main>
        <section className="flex flex-col items-center justify-center text-center py-24 px-6 bg-gradient-to-r from-blue-50 to-blue-100">
          <motion.h2 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl md:text-5xl font-extrabold mb-4">
            Business Consulting & Compliance Automation
          </motion.h2>
          <p className="text-lg md:text-xl max-w-3xl mb-8">
            From Tenders to Training — We Automate Your Business Success.
          </p>
          <a href="#contact" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg">Get Started</a>
        </section>

        <section id="services" className="py-20 px-6 bg-white">
          <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
            {services.map((s, i) => (
              <div key={i} className="p-6 border rounded-2xl shadow-sm text-center">
                <div className="flex items-center justify-center mb-4">
                  <CheckCircle className="h-8 w-8 text-blue-600" />
                </div>
                <h4 className="text-lg font-semibold">{s}</h4>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="py-20 px-6 bg-gray-50">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-6">About R's STRATUM</h3>
            <p className="text-lg leading-relaxed">
              At <strong>R's STRATUM</strong>, we specialize in providing comprehensive compliance and consulting solutions. Our aim is to help businesses achieve efficiency and growth by automating processes, supporting engineering execution, managing staffing, and handling all aspects of registrations and government compliance.
            </p>
          </div>
        </section>

        <section id="contact" className="py-20 px-6 bg-white">
          <h3 className="text-3xl font-bold text-center mb-12">Contact Us</h3>
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-6 mb-8">
              <p className="flex items-center justify-center space-x-3">
                <Mail className="h-5 w-5" />
                <span>rsstratum@gmail.com</span>
              </p>
              <p className="flex items-center justify-center space-x-3">
                <Phone className="h-5 w-5" />
                <span>+91-XXXXXXXXXX</span>
              </p>
            </div>

            <div className="rounded-lg overflow-hidden border">
              <iframe src="https://docs.google.com/forms/d/e/1FAIpQLSfd9TqiPk012NksHQV-DqZuJQ9LSNkDPchyUP27czFh5eAlvw/viewform?usp=dialog" width="100%" height="700" frameBorder="0" marginHeight="0" marginWidth="0">
                Loading...
              </iframe>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-6 text-center bg-gray-100 mt-12">
        <div className="flex flex-col items-center space-y-2">
          <Image src="/logo.png" alt="R's STRATUM Logo" width={40} height={40} />
          <p className="text-sm">© {new Date().getFullYear()} R's STRATUM. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

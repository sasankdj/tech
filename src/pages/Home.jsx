import { motion } from "framer-motion"
import { Link } from "react-router-dom"

export default function Home() {
  const services = [
    "AI & Machine Learning",
    "Data Analytics",
    "Web & App Development",
    "Graphic Designing",
    "Digital Marketing",
    "Consulting & Strategy"
  ]

  const stats = [
    { label: "Happy Students", value: "15k+" },
    { label: "Internships", value: "10k+" },
    { label: "Projects Completed", value: "500+" }
  ]

  return (
    <div className="bg-gray-50 text-gray-800">

      {/* HERO */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-24 px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Empowering Innovation & Real-World Skills
        </h1>
        <p className="text-lg max-w-2xl mx-auto mb-6">
          Cognifyz Technologies — where future-ready careers begin.
        </p>

        <Link
          to="/internships"
          className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded shadow hover:bg-gray-100 transition"
        >
          Explore Internships
        </Link>
      </section>

      {/* SERVICES */}
      <section className="container mx-auto py-16">
        <h2 className="text-3xl font-bold text-center mb-8 text-indigo-700">
          What We Offer
        </h2>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {services.map((item, index) => (   // ✅ index declared
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              <h3 className="font-semibold text-xl text-indigo-600">
                {item}
              </h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* INTERNSHIPS CTA */}
      <section className="bg-white py-14">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-indigo-700">
            Internship Opportunities
          </h2>
          <p className="max-w-lg mx-auto mb-6">
            Gain hands-on experience through structured industry internships.
          </p>

          <Link
            to="/internships"
            className="bg-indigo-600 text-white px-6 py-3 rounded shadow hover:bg-indigo-700 transition"
          >
            View Internships
          </Link>
        </div>
      </section>

      {/* STATS */}
      <section className="container mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (   // ✅ index declared
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-indigo-600 text-white text-center p-8 rounded-xl shadow"
            >
              <p className="text-3xl font-bold">{stat.value}</p>
              <p className="mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center bg-indigo-700 text-white py-16">
        <h2 className="text-3xl font-bold mb-3">
          Ready to Transform Your Career?
        </h2>
        <p className="mb-6">
          Join thousands of learners gaining real-world skills.
        </p>
        <Link
          to="/contact"
          className="bg-white text-indigo-700 px-6 py-3 rounded shadow hover:bg-gray-100 transition"
        >
          Contact Us
        </Link>
      </section>
    </div>
  )
}

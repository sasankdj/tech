import { motion } from "framer-motion";

export default function About() {
  const timeline = [
    {
      year: "2020",
      title: "Inaugurated the Vision",
      desc: "Laying the foundation for innovation-driven growth."
    },
    {
      year: "2021",
      title: "Company Incorporated",
      desc: "Officially entered the tech ecosystem with bold ambitions."
    },
    {
      year: "2022",
      title: "Expansion Phase",
      desc: "Expanded services and training programs nationwide."
    },
    {
      year: "2023",
      title: "Recognitions & Growth",
      desc: "Achieved milestones with thousands of learners impacted."
    }
  ];

  return (
    <div className="bg-gray-50 text-gray-800">
      {/* HERO */}
      <section className="container mx-auto py-20 text-center">
        <h1 className="text-4xl font-bold text-brand mb-4">
          About Us
        </h1>
        <p className="max-w-2xl mx-auto text-lg">
          We are a technology-driven organization focused on innovation,
          education, and scalable digital solutions.
        </p>
      </section>

      {/* VALUES */}
      <section className="container mx-auto py-12 grid md:grid-cols-3 gap-8 text-center">
        {[
          { title: "Innovate", desc: "We believe innovation fuels progress." },
          { title: "Scale", desc: "Solutions designed to grow with you." },
          { title: "Impact", desc: "Real-world skills and results." }
        ].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h2 className="text-2xl font-semibold text-brand mb-2">
              {item.title}
            </h2>
            <p>{item.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* WHAT WE DO */}
      <section className="container mx-auto py-12">
        <h2 className="text-3xl font-bold text-center text-brand mb-8">
          What We Do
        </h2>
        <p className="max-w-3xl mx-auto text-center text-lg">
          We deliver cutting-edge software solutions, professional training,
          and internship programs that bridge the gap between education and industry.
        </p>
      </section>

      {/* TIMELINE */}
      <section className="container mx-auto py-12">
        <h2 className="text-3xl font-bold text-center text-brand mb-10">
          Our Journey
        </h2>

        <div className="space-y-8">
          {timeline.map((item, index) => (
            <motion.div
              key={index}   // ✅ FIXED HERE
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white p-6 rounded-xl shadow"
            >
              <span className="text-sm text-indigo-600 font-semibold">
                {item.year}
              </span>
              <h3 className="text-xl font-bold mt-2">
                {item.title}
              </h3>
              <p className="text-gray-700 mt-1">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand text-white text-center py-14">
        <h2 className="text-3xl font-bold mb-4">
          Driven by Innovation & Learning
        </h2>
        <p className="max-w-xl mx-auto">
          We combine technology, creativity, and education to shape future-ready professionals.
        </p>
      </section>
    </div>
  );
}

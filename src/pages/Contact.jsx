import { useState } from "react"
import axios from "axios"
import { motion } from "framer-motion"

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const [status, setStatus] = useState("")

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await axios.post("http://localhost:5000/api/contact", form)
      setStatus("Message sent successfully!")
      setForm({ name: "", email: "", phone: "", message: "" })
    } catch (err) {
      setStatus("Error sending message.")
      console.error(err)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-gray-50 py-16"
    >
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          Contact Us
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Have questions? Want to learn more? Fill out the form below and we’ll
          get back to you soon.
        </p>

        {/* Status Message */}
        {status && (
          <div className="text-center text-sm text-green-600 mb-4">
            {status}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-lg p-8 space-y-4"
        >
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded"
          />

          <input
            name="email"
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded"
          />

          <input
            name="phone"
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded h-32"
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-3 rounded hover:bg-indigo-700 transition"
          >
            Send Message
          </button>
        </form>

        {/* Contact Info */}
        <div className="mt-10 text-center text-gray-600 space-y-2">
          <p>
            <strong>Address:</strong> 123 Tech Street, Innovation City
          </p>
          <p>
            <strong>Email:</strong> support@cognifyz.com
          </p>
          <p>
            <strong>Phone:</strong> +1-234-567-890
          </p>
        </div>
      </div>
    </motion.div>
  )
}

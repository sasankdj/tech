import { useState } from "react";
import axios from "axios";

const INTERNSHIP_DOMAINS = [
  "Web Development",
  "Software Development",
  "Mobile App Development",
  "Full Stack Development",
  "UI/UX Design",
  "Flutter Development",
  "Data Science",
  "Digital Marketing"
];

export default function Internships() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    domain: "",
    skills: "",
    resume: null
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    if (e.target.name === "resume") {
      setForm({ ...form, resume: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Create multipart form
    const data = new FormData();
    data.append("name", form.name);
    data.append("email", form.email);
    data.append("phone", form.phone);
    data.append("domain", form.domain);
    data.append("skills", form.skills);
    if (form.resume) data.append("resume", form.resume);

    try {
      await axios.post("http://localhost:5000/api/internships", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Application submitted successfully!");
      setForm({
        name: "",
        email: "",
        phone: "",
        domain: "",
        skills: "",
        resume: null
      });
    } catch (err) {
      console.error(err);
      alert("Error submitting application");
    }
    setSubmitting(false);
  };

  return (
    <section className="container mx-auto py-16">
      <h2 className="text-3xl font-bold text-center mb-8">
        Internship Programs
      </h2>

      {/* Internship Domain Cards */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        {INTERNSHIP_DOMAINS.map((d) => (
          <div key={d} className="border rounded-lg shadow p-4 text-center">
            <h3 className="font-semibold text-lg">{d}</h3>
          </div>
        ))}
      </div>

      <h3 className="text-2xl font-semibold mb-6">
        Apply for an Internship
      </h3>

      {/* Application Form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto bg-white shadow p-8 rounded"
      >
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          required
          onChange={handleChange}
          value={form.name}
          className="w-full border p-3 mb-4"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          onChange={handleChange}
          value={form.email}
          className="w-full border p-3 mb-4"
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          required
          onChange={handleChange}
          value={form.phone}
          className="w-full border p-3 mb-4"
        />

        <select
          name="domain"
          required
          onChange={handleChange}
          value={form.domain}
          className="w-full border p-3 mb-4"
        >
          <option value="">Select Domain</option>
          {INTERNSHIP_DOMAINS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <textarea
          name="skills"
          placeholder="Your Skills / Experience"
          required
          onChange={handleChange}
          value={form.skills}
          className="w-full border p-3 mb-4"
        ></textarea>

        <label className="block mb-4">
          <span className="text-sm text-gray-600">Upload Resume</span>
          <input
            type="file"
            name="resume"
            onChange={handleChange}
            className="mt-1"
          />
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="bg-brand text-white w-full py-3 rounded"
        >
          {submitting ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </section>
  );
}

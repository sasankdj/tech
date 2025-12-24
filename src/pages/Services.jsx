export default function Services() {
  const services = [
    {
      title: "Web Development",
      desc: "Build modern, responsive websites with React, Tailwind, and more."
    },
    {
      title: "Mobile App Development",
      desc: "React Native & Flutter apps for iOS and Android platforms."
    },
    {
      title: "Software Development",
      desc: "Custom software solutions for businesses of all sizes."
    },
    {
      title: "UI/UX Design",
      desc: "Clean, modern design tailored to your brand and users."
    },
    {
      title: "Digital Marketing",
      desc: "SEO, Social Media, PPC & content strategy to grow traffic."
    },
    {
      title: "Data Science & Analytics",
      desc: "Data models, dashboards, and AI-powered insights."
    }
  ];

  return (
    <section className="container mx-auto py-16">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand">
          Our Services
        </h1>
        <p className="text-gray-700 mt-2">
          We offer a wide range of services to help you grow your business and skills.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <div
            key={i}
            className="border rounded-lg shadow-lg p-6 hover:shadow-xl transition"
          >
            <h2 className="text-2xl font-semibold mb-2 text-brand">
              {service.title}
            </h2>
            <p className="text-gray-600">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

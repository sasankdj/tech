import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";

const courses = [
  { title: "Python Certification", theme: "bg-gradient-to-r from-blue-500 to-indigo-600" },
  { title: "Java Course", theme: "bg-gradient-to-r from-red-500 to-yellow-600" },
  { title: "Full Stack Development", theme: "bg-gradient-to-r from-pink-500 to-purple-600" },
  { title: "Flutter Mastery", theme: "bg-gradient-to-r from-green-500 to-teal-600" },
  { title: "React Mastery", theme: "bg-gradient-to-r from-sky-500 to-indigo-500" },
  { title: "Web Designing", theme: "bg-gradient-to-r from-purple-500 to-pink-500" },
  { title: "UI/UX Design", theme: "bg-gradient-to-r from-gray-700 to-gray-500" },
  { title: "3D Animation", theme: "bg-gradient-to-r from-orange-500 to-red-500" },
  { title: "Data Science", theme: "bg-gradient-to-r from-green-600 to-blue-600" },
  { title: "Digital Marketing", theme: "bg-gradient-to-r from-yellow-400 to-orange-500" }
];

function FloatingSphere() {
  return (
    <mesh>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#6EE7B7" wireframe />
    </mesh>
  );
}

export default function Courses() {
  return (
    <section className="py-20 bg-gray-50">
      {/* Hero */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-brand">Your Gateway to Limitless Learning</h1>
        <p className="text-gray-700 mt-2 max-w-xl mx-auto">
          Advance your skills with industry-aligned courses designed for real-world careers.
        </p>
      </div>

      {/* 3D Animation Canvas */}
      <div className="w-full h-64 mb-12">
        <Canvas camera={{ position: [0, 2, 5] }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} />
          <FloatingSphere />
          <OrbitControls enableZoom={false} />
        </Canvas>
      </div>

      {/* Courses Grid */}
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course, i) => (
          <motion.div
            key={i}
            className={`${course.theme} p-6 rounded-xl shadow-xl text-white cursor-pointer`}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <h2 className="text-xl font-semibold mb-2">{course.title}</h2>
            <p className="text-sm opacity-90">
              Join our {course.title} to gain real-world skills and certification.
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

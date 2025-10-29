import { useState, useEffect } from 'react';
import img1 from '../assets/imgs2/cover1.jpg';
import img2 from '../assets/imgs2/cover2.jpg';
import img3 from '../assets/imgs2/cover3.jpg';
import img4 from '../assets/imgs2/cover4.jpg';
import img5 from '../assets/imgs2/cover5.jpg';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselImages = [img5, img2, img3, img4, img1];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

 const competitions = [
  { 
    title: "National Robotics Championship", 
    description: "Compete with top teams in innovation and robot design.", 
    date: "Dec 2025" 
  },
  { 
    title: "RoboSumo Challenge", 
    description: "Battle it out in our exciting autonomous sumo robot contest.", 
    date: "Jan 2026" 
  },
  { 
    title: "Line Follower Grand Prix", 
    description: "Test your robot’s speed and precision on our advanced track.", 
    date: "Feb 2026" 
  },
];

const courses = [
  { 
    title: "Robotics Fundamentals", 
    description: "Learn the basics of sensors, motors, and robot control systems.", 
    price: "$99" 
  },
  { 
    title: "Arduino & Electronics", 
    description: "Master microcontrollers, wiring, and programming robots from scratch.", 
    price: "$129" 
  },
  { 
    title: "LEGO Mindstorms Programming", 
    description: "Design and code EV3 robots for real-world problem-solving.", 
    price: "$89" 
  },
  { 
    title: "AI & Vision for Robotics", 
    description: "Integrate AI and computer vision into your robot projects.", 
    price: "$149" 
  },
];


  return (
    <main className="pt-20 w-full min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-screen">
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
              currentSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img 
              src={image} 
              alt={`Slide ${index + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}

        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="text-center text-white px-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Welcome to Mechminds!</h1>
            <p className="text-xl md:text-2xl">
Where imagination builds the future.</p>
          </div>
        </div>
      </section>

      {/* Competitions Section */}
      <section id="competitions" className="w-full py-16 bg-gray-100">
        <div className="w-full px-4">
          <h2 className="text-3xl text-black font-bold text-center mb-8">Current Competitions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {competitions.map((comp, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl text-black font-bold mb-2">{comp.title}</h3>
                <p className="text-gray-600 mb-4">{comp.description}</p>
                <p className="text-sm text-gray-500">{comp.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="w-full py-16">
        <div className="w-full px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Our Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {courses.map((course, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl text-black font-bold mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
                <p className="text-lg font-semibold">{course.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="w-full py-16 bg-gray-100">
        <div className="w-full px-4">
          <h2 className="text-3xl font-bold text-black text-center mb-8">About Us</h2>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-700">
              a leading educational hub dedicated to inspiring the next generation of innovators. We specialize in teaching robotics, programming, and artificial intelligence through hands-on projects and real-world challenges. Our courses are designed for students of all ages — from beginners exploring the basics of robotics to advanced learners competing in national and international competitions. At MechMinds, we believe in learning by doing, creativity through technology, and building the future one robot at a time.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
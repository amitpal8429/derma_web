/*import "./styles/global.css";
import { useRouter } from "./hooks/useRouter";
import { useAuth } from "./hooks/useAuth";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AuthModal from "./components/AuthModal";
import HomePage from "./pages/HomePage";
import CoursesPage from "./pages/CoursesPage";
import CourseDetail from "./pages/CourseDetail";
import LessonViewer from "./pages/LessonViewer";
import InstructorsPage from "./pages/InstructorsPage";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";  

const AUTH_REQUIRED = ["dashboard", "lesson"];

export default function App() {
  const { route, navigate } = useRouter("home");
  const { user, login, signup } = useAuth();
  const [authModal, setAuthModal] = useState(null);

  const guardedNavigate = (target) => {
    const routeName = target.split(":")[0];

    if (AUTH_REQUIRED.includes(routeName) && !user) {
      setAuthModal("signup");
      return;
    }

    navigate(target);
  };
  const handleAuth = async (formData) => {
    if (authModal === "login") {
      await login(formData);
    } else {
      await signup(formData);
    }

    setAuthModal(null);
  };
  const renderPage = () => {
    switch (route.name) {
      case "home":
        return (
          <HomePage
            navigate={guardedNavigate}
            onAuthOpen={setAuthModal}
            user={user}
          />
        );

      case "courses":
        return <CoursesPage navigate={guardedNavigate} />;

      case "course":
        return (
          <CourseDetail
            courseId={route.courseId}
            navigate={guardedNavigate}
            onAuthOpen={setAuthModal}
            user={user}
          />
        );

      case "lesson":
        return (
          <LessonViewer
            courseId={route.courseId}
            lessonId={route.lessonId}
            navigate={guardedNavigate}
          />
        );

      case "instructors":
        return <InstructorsPage navigate={guardedNavigate} />;

      case "dashboard":
        return <Dashboard user={user} navigate={guardedNavigate} />;

    
      default:
        return <NotFound navigate={guardedNavigate} />;
    }
  };

  const showFooter = route.name !== "lesson";

  return (
    <>
      <Navbar
        currentPage={route.name}
        navigate={guardedNavigate}
        user={user}
        onAuthOpen={setAuthModal}
      />

      <main>{renderPage()}</main>

      {showFooter && <Footer navigate={guardedNavigate} />}

      {authModal && (
        <AuthModal
          mode={authModal}
          onClose={() => setAuthModal(null)}
          onAuth={handleAuth}
        />
      )}
    </>
  );
}*/


import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Doctors from './components/Doctors'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import Appointment from './components/Appointment'
import Blog from './components/Blog'
import Footer from './components/Footerss'

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Stats />
      <Doctors />
      <Testimonials />
      <Appointment />
      <Blog />
      <Footer />
    </div>
  )
}

export default App
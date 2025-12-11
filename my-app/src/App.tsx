import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Login from "./page/Login";
import Register from "./page/Register";
import Content from "./page/Content";
import Header from "./components/Header";
import About from "./page/About";
import Services from "./page/Services";

function App() {
  const location = useLocation();

  // Header hide only on these routes
  const hideHeaderRoutes = ["/", "/register"];

  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);

  return (
    <div >

      {/* Show Header only when not on Login/Register */}
      {!shouldHideHeader && <Header />}

      <Routes>
        <Route path="/content" element={<Content />} />

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/about" element={<About />} />

        <Route path="/service" element={<Services />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;

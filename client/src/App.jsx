import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import { Route, Routes, useLocation } from "react-router-dom";
import ChatBox from "./components/ChatBox";
import Credits from "./Pages/Credits";
import Community from "./Pages/Community";
import { assets } from "./assets/assets";
import "./assets/prism.css";
import Loading from "./Pages/Loading";
import { useAppContext } from "./context/AppContext";
import Login from "./Pages/Login";
import { Toaster } from "react-hot-toast";

const App = () => {
  const { user, loadingUser } = useAppContext();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // useLocation showing current location if pathname is equal to /loading then return loading component
  const { pathname } = useLocation();
  if (pathname == "/loading" || loadingUser) return <Loading />;

  return (
    <>
      <Toaster />
      {!isMenuOpen && (
        <img
          src={assets.menu_icon}
          className="absolute top-3 left-3 w-8 h-8 cursor-pointer md:hidden not-dark:invert"
          alt=""
          onClick={() => setIsMenuOpen(true)}
        />
      )}

      {user ? (
        <div
          className="dark:bg-gradient-to-b from-[#242124] to-[#000000]
      dark:text-white"
        >
          <div className="flex h-screen w-screen">
            <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
            <Routes>
              <Route path="/" element={<ChatBox />} /> {/* optional: default */}
              <Route path="/credits" element={<Credits />}></Route>
              <Route path="/community" element={<Community />}></Route>
              
            </Routes>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-b from-[#242124] to-[#000000] flex items-center justify-center h-screen w-screen">
          <Login />
        </div>
      )}
    </>
  );
};

export default App;

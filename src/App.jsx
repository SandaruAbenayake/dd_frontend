import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import Header from "./components/layout/Header"; 

// import GiveDetails from "./pages/GiveDetails";  
import Shop from './pages/Shop'; 
import UserProfile from "./pages/UserProfile";

const App = () => {
  return (
    <Router>
         
      <Routes >
        <Route path="/" element={<HomePage />} />
         <Route path="/shop" element={<Shop />} />
    
      </Routes>
    </Router>
  );
};


export default App;

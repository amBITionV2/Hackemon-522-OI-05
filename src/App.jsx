// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Home from "./Home";

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Gold from "./Gold";
// import Gold from "./Gold"; // 1. Import the Gold component

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gold" element={<Gold />} /> {/* 2. Add the new route */}
      </Routes>
    </Router>
  );
}

export default App;
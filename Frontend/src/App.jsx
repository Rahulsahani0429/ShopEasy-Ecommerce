import Register from "./pages/Register";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home></Home>} />
      </Routes>
    </>
  );
}

export default App;

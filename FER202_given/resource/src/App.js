import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import EmployeeDetail from "./pages/EmployeeDetail";

function App() {
  return (
    <div className="bg-light min-vh-100">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employee/detail/:id" element={<EmployeeDetail />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;

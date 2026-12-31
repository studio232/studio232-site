import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Privacy from "./pages/Privacy";

const App = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/privacy" element={<Privacy />} />
    <Route path="*" element={<Index />} />
  </Routes>
);

export default App;

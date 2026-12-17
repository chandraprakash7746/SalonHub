
import HomeScreen from "./screens/HomeScreen";
import {Routes, Route} from "react-router-dom"
import SalonDetailsPage from "./screens/SalonDetailsPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeScreen />}></Route>
      <Route path="/salons/:salonId" element={<SalonDetailsPage />}></Route>
    </Routes>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login"
import Dashboard from "./pages/Dashboard";
import HomePage from "./pages/HomePage";
import PrivateRoute from "./PrivateRoute";
import NotFoundPage from "./pages/NotFoundPage";
import Nav from "./pages/Nav";
import AddCard from "./pages/Form/AddCard";
import Cardlist from "./pages/Cardlist";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path='/' element={<PrivateRoute><Nav /></PrivateRoute>} >
          <Route path='/' element={<PrivateRoute><HomePage /></PrivateRoute>} />
          <Route path="/studentlist" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="*" element={<PrivateRoute><NotFoundPage /></PrivateRoute>} />
          <Route path="/addcard" element={<PrivateRoute><AddCard /></PrivateRoute>} />
          <Route path="/editcard/:id" element={<PrivateRoute><AddCard /></PrivateRoute>} />
          <Route path="/deletecard/:id" element={<PrivateRoute><AddCard /></PrivateRoute>} />
          <Route path="/Cardlist" element={<PrivateRoute><Cardlist /></PrivateRoute>} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
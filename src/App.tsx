import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login"
import Dashboard from "./pages/Dashboard";
import HomePage from "./pages/HomePage";
import PrivateRoute from "./PrivateRoute";
import NotFoundPage from "./pages/NotFoundPage";
import Nav from "./pages/Nav";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path='/' element={ <PrivateRoute><Nav /></PrivateRoute> } >
          <Route path='/' element={ <PrivateRoute><HomePage /></PrivateRoute> } /> 
          <Route path="/studentlist" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="*" element={<PrivateRoute><NotFoundPage /></PrivateRoute>} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
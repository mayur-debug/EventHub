import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "../pages/auth/Login";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center">
              EventHub
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
import { useState } from "react";
import { Toaster } from "react-hot-toast";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import Lab3 from "./labs/lap3";
import Lab4 from "./labs/lab4";
import Lab5 from "./labs/lab5";
import Login from "./labs/Login";
import Register, { type RegisterData } from "./labs/Register";

function App() {
  const [user, setUser] = useState<RegisterData | null>(null);

  return (
    <>
      <nav className="bg-blue-600 text-white shadow">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-semibold">
            <strong>WEB2091 App</strong>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-gray-200">
              Trang chu
            </Link>
            <Link to="/lab3" className="hover:text-gray-200">
              Lab 3
            </Link>
            <Link to="/lab4" className="hover:text-gray-200">
              Lab 4
            </Link>
            <Link to="/lab5" className="hover:text-gray-200">
              Lab 5
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="/login" className="hover:text-gray-200">
              Dang nhap
            </Link>
            <Link to="/register" className="hover:text-gray-200">
              Dang ky
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto mt-10 px-4 text-center">
        <h1 className="text-4xl font-bold mb-6">
          Chao mung den voi WEB2091
        </h1>

        <Routes>
          <Route
            path="/"
            element={<p>Hay dang ky hoac dang nhap de vao Lab 3.</p>}
          />
          <Route
            path="/register"
            element={<Register onRegister={(data) => setUser(data)} />}
          />
          <Route path="/login" element={<Login user={user} />} />
          <Route
            path="/lab3"
            element={user ? <Lab3 /> : <Navigate to="/register" />}
          />
          <Route path="/lab4" element={<Lab4 />} />
          <Route path="/lab5" element={<Lab5 />} />
        </Routes>
      </div>

      <Toaster />
    </>
  );
}

export default App;

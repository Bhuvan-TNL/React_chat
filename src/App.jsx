import { useState, createContext, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Chat from "./Chat";

export const AuthContext = createContext(null);

export default function App() {
  const [token, setToken] = useState(null);

  return (
    <AuthContext.Provider value={{ token, setToken }}>
      <Router>
        <Routes>
          <Route path="/login" element={<Login/>}/>
          <Route path="/chat" element={<Protected><Chat/></Protected>}/>
          <Route path="*" element={<Navigate to="/login"/>}/>
        </Routes>
      </Router>
    </AuthContext.Provider>
  );
}

function Protected({ children }) {
  const { token } = useContext(AuthContext);
  return token ? children : <Navigate to="/login"/>;
}

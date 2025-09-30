import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import LoginPage from "./components/LoginPage";
import StudentList from "./components/StudentList";

function App() {
  const [page, setPage] = useState("login");

  return (
    <div>
      {page === "login" && <LoginPage onLogin={() => setPage("students")} />}
      {page === "students" && <StudentList onLogout={() => setPage("login")} />}
    </div>
  );
}

export default App;

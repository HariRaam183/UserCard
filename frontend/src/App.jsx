import { Routes, Route } from "react-router-dom";
import AddUserPage from "./pages/AddUserPage";
import UsersPage from "./pages/UsersPage";
import EditUserPage from "./pages/EditUserPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AddUserPage />} />
      <Route path="/users" element={<UsersPage />} />
      <Route path="/edit/:id" element={<EditUserPage />} />
    </Routes>
  );
}

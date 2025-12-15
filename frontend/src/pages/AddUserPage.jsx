import AddUser from "../components/AddUser";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const AddUserPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="page"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.1)",
          padding: 30,
          borderRadius: 20,
          width: 380,
          backdropFilter: "blur(20px)"
        }}
      >
        <h2>Add User</h2>
        <AddUser />
        <Link to="/users" style={{ color: "#c7d2fe" }}>
          View Users →
        </Link>
      </div>
    </motion.div>
  );
};

export default AddUserPage;

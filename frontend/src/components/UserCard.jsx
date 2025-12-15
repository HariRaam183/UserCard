import { motion } from "framer-motion";

const UserCard = ({ user, onDelete }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05, rotateX: 8, rotateY: -8 }}
      style={{
        background: "rgba(255,255,255,0.15)",
        borderRadius: 20,
        padding: 20,
        width: 260,
        textAlign: "center"
      }}
    >
      <img
        src={`http://localhost:5000/uploads/${user.avatar}`}
        style={{ width: 80, height: 80, borderRadius: "50%" }}
      />

      <h3>{user.name}</h3>
      <p>{user.role}</p>
      <p style={{ fontSize: 14 }}>{user.email}</p>

      <button onClick={() => onDelete(user._id)}>Delete</button>
    </motion.div>
  );
};

export default UserCard;

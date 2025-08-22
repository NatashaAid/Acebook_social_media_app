import "./DeleteButton.css";
import { MdDeleteOutline } from "react-icons/md";

const DeleteButton = ({ onDelete }) => {
  const handleClick = () => {
    if (window.confirm("Are you sure you want to delete this?")) {
      onDelete();
    }
  };

  return (
    <button
      className="delete-button"
      onClick={handleClick}
      aria-label="Delete"
      type="button"
    >
      <MdDeleteOutline size={20} className="delete-icon" />
    </button>
  );
};

export default DeleteButton;

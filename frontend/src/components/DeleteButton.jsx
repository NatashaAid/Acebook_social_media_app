import "./DeleteButton.css";
import { MdDeleteOutline } from "react-icons/md";

const DeleteButton = ({ onDelete, disabled }) => {
  // Show confirmation before deleting
  const handleClick = () => {
    if (window.confirm("Are you sure you want to delete this?")) {
      onDelete();
    }
  };

  return (
    <button
      className="delete-button"
      onClick={handleClick}
      disabled={disabled}
      aria-label="Delete"
      type="button"
    >
      <MdDeleteOutline className="delete-icon" />
    </button>
  );
};

export default DeleteButton;
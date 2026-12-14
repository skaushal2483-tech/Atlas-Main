import { useEffect } from "react";
import "../../styles/shared/DeleteConfirmModal.css";

function DeleteConfirmModal({ isOpen, onConfirm, onClose }) {
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="delete-modal-overlay"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="delete-modal" role="alertdialog" aria-modal="true">
                <h3>Delete this record?</h3>
                <p>This action cannot be undone.</p>

                <div className="delete-modal-actions">
                    <button className="delete-modal-cancel" onClick={onClose}>
                        Cancel
                    </button>
                    <button className="delete-modal-confirm" onClick={onConfirm}>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeleteConfirmModal;

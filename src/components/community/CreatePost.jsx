import { useState } from "react";
import "../../styles/community/CreatePost.css";

function CreatePost({ currentUser, onCreatePost }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Motivation");

  const userName = currentUser?.name || "Atlas Member";
  const initial = userName.charAt(0).toUpperCase();

  const categories = [
    "Bodybuilding",
    "Nutrition",
    "Motivation",
  ];

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedContent = content.trim();

    if (!trimmedContent) return;

    onCreatePost(trimmedContent, category);

    setContent("");
    setCategory("Motivation");
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {/* Create Post Trigger */}
      <section className="create-post">
        <button
          className="create-post-trigger"
          type="button"
          onClick={() => setIsModalOpen(true)}
        >
          <div className="create-post-trigger-icon">
            <span>+</span>
          </div>

          <div className="create-post-trigger-content">
            <h3>Got something to share?</h3>
            <p>Inspire the Atlas community with your journey.</p>
          </div>
        </button>
      </section>

      {/* Create Post Modal */}
      {isModalOpen && (
        <div
          className="create-post-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="create-post-modal"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="create-post-modal-header">
              <h2>Create a Post</h2>

              <button
                type="button"
                className="create-post-close"
                onClick={closeModal}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {/* User Information */}
              <div className="create-post-user">
                <div className="create-post-user-avatar">
                  {initial}
                </div>

                <span>{userName}</span>
              </div>

              {/* Post Content */}
              <div className="create-post-textarea-wrapper">
                <textarea
                  className="create-post-textarea"
                  placeholder="What's on your mind? Share your fitness journey..."
                  value={content}
                  onChange={(event) =>
                    setContent(event.target.value)
                  }
                  maxLength={1000}
                  required
                />

                <div className="create-post-character-count">
                  {content.length}/1000
                </div>
              </div>

              {/* Category Radio Buttons */}
              <div className="create-post-category-section">
                <label className="create-post-category-label">
                  Choose a category
                </label>

                <div className="create-post-category-options">
                  {categories.map((item) => (
                    <label
                      key={item}
                      className={`create-post-radio-option ${
                        category === item ? "selected" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name="postCategory"
                        value={item}
                        checked={category === item}
                        onChange={() => setCategory(item)}
                      />

                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="create-post-submit"
                disabled={!content.trim()}
              >
                Publish Post
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default CreatePost;
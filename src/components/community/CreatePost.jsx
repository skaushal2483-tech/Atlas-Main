import { useState, lazy, Suspense } from "react";
import "../../styles/community/CreatePost.css";

const CreatePostModal = lazy(
  () => import("./CreatePostModal")
);

function CreatePost({ currentUser, onCreatePost }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Motivation");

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
            <p>
              Inspire the Atlas community with your journey.
            </p>
          </div>
        </button>
      </section>

      {/* Lazy Loaded Create Post Modal */}
      {isModalOpen && (
        <Suspense>
          <CreatePostModal
            currentUser={currentUser}
            content={content}
            setContent={setContent}
            category={category}
            setCategory={setCategory}
            categories={categories}
            onSubmit={handleSubmit}
            onClose={closeModal}
          />
        </Suspense>
      )}
    </>
  );
}

export default CreatePost;
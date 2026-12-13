import "../../styles/community/Posts.css";

function getInitials(name) {
    return (name || "Atlas Member")
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
}

function getTimeAgo(date) {
    if (!date) return "";

    const seconds = Math.floor(
        (Date.now() - new Date(date).getTime()) / 1000
    );

    if (!Number.isFinite(seconds) || seconds < 0) {
        return "Just now";
    }

    if (seconds < 60) return "Just now";

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;

    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;

    return new Date(date).toLocaleDateString();
}

function Posts({ posts = [] }) {

    return (
        <section className="community-posts">

            {posts.length === 0 ? (

                <div className="community-empty-state">

                    <div className="community-empty-icon">
                        ✍️
                    </div>

                    <h3>It's a little quiet here...</h3>

                    <p>
                        Be the first to share your fitness journey
                        with the Atlas community!
                    </p>

                </div>

            ) : (

                posts.map((post) => (

                    <article
                        className="community-post"
                        key={post.id}
                    >

                        <div className="community-post-header">

                            <div className="community-post-avatar">
                                {getInitials(post.name)}
                            </div>

                            <div className="community-post-author">

                                <span className="community-post-name">
                                    {post.name}
                                </span>

                                <span
                                    className={`community-post-category ${post.category
                                        .toLowerCase()
                                        .replace(/\s+/g, "-")}`}
                                >
                                    {post.category}
                                </span>

                            </div>

                            <span className="community-post-time">
                                {getTimeAgo(post.createdAt)}
                            </span>

                        </div>

                        <p className="community-post-content">
                            {post.content}
                        </p>

                        <div className="community-post-actions">

                            <button
                                type="button"
                                className="community-post-action"
                                disabled
                                title="Like functionality coming next"
                            >

                                <span className="community-post-action-icon">
                                    ♡
                                </span>

                                <span>
                                    {Array.isArray(post.likes)
                                        ? post.likes.length
                                        : post.likes || 0}
                                </span>

                            </button>

                            <button
                                type="button"
                                className="community-post-action"
                                disabled
                                title="Comments functionality coming next"
                            >

                                <span className="community-post-action-icon">
                                    ○
                                </span>

                                <span>
                                    {Array.isArray(post.comments)
                                        ? post.comments.length
                                        : post.comments || 0}
                                </span>

                            </button>

                        </div>

                    </article>

                ))

            )}

        </section>
    );
}

export default Posts;
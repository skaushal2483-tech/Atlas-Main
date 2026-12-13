import "../../styles/community/Leaderboard.css";

function Leaderboard({ posts = [] }) {
  const contributors = Object.values(
    posts.reduce((acc, post) => {
      const key = post.email || post.name || "unknown";

      if (!acc[key]) {
        acc[key] = {
          id: key,
          name: post.name || "Atlas Member",
          posts: 0,
        };
      }

      acc[key].posts += 1;
      return acc;
    }, {})
  ).sort((a, b) => b.posts - a.posts);

  const topThree = contributors.slice(0, 3);

  const podiumOrder = [
    { rank: 2, className: "second" },
    { rank: 1, className: "first" },
    { rank: 3, className: "third" },
  ];

  return (
    <section className="leaderboard">
      <div className="leaderboard-header">
        <div>
          <h2 className="leaderboard-title">Leaderboard</h2>
          <p className="leaderboard-subtitle">
            Celebrating our top contributors.
          </p>
        </div>
      </div>

      {topThree.length > 0 ? (
        <div className="podium">
          {podiumOrder.map(({ rank, className }) => {
            const user = topThree[rank - 1];

            return (
              <div
                className={`podium-place podium-${className}`}
                key={rank}
              >
                {user ? (
                  <>
                    <div className="podium-avatar">
                      {user.name.charAt(0).toUpperCase()}
                    </div>

                    <span className="podium-name">
                      {user.name}
                    </span>

                    <span className="podium-score">
                      {user.posts} {user.posts === 1 ? "post" : "posts"}
                    </span>
                  </>
                ) : (
                  <>
                    <div className="podium-avatar podium-empty-avatar">
                      —
                    </div>

                    <span className="podium-name">Open spot</span>
                    <span className="podium-score">Be the first</span>
                  </>
                )}

                <div className="podium-base">
                  <span>{String(rank).padStart(2, "0")}</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="leaderboard-empty">
          <span>YOUR NAME BELONGS HERE</span>
          <p>Share your first post and claim the top spot.</p>
        </div>
      )}
    </section>
  );
}

export default Leaderboard;
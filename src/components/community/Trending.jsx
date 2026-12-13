import "../../styles/community/Trending.css";

function Trending({ posts = [], onCategoryClick }) {
  const categories = [
    "Bodybuilding",
    "Nutrition",
    "Motivation",
  ];

  // Count posts in each category
  const categoryCounts = categories.map((category) => ({
    name: category,
    count: posts.filter(
      (post) => post.category === category
    ).length,
  }));

  return (
    <section className="trending">
      <div className="trending-header">
        <h2 className="trending-title">
          Trending
        </h2>

        <p className="trending-subtitle">
          Popular in the community:
        </p>
      </div>

      <div className="trending-list">
        {categoryCounts.map((category) => (
          <div
            className="trending-row"
            key={category.name}
            onClick={() => onCategoryClick?.(category.name)}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onCategoryClick?.(category.name);
              }
            }}
          >
            <span className="trending-hashtag">
              {category.name}
            </span>

            <span className="trending-count">
              {category.count}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Trending;
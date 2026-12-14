import { render, screen, fireEvent } from "@testing-library/react";
import Community from "../pages/Community";

jest.mock("../context/ThemeContext", () => ({
  useTheme: () => ({ isDark: false }),
}));

jest.mock("../components/shared/Sidebar", () => () => (
  <div>Sidebar</div>
));

jest.mock("../components/community/CommunityHero", () => () => (
  <div>Community Hero</div>
));

jest.mock("../components/community/CreatePost", () => ({
  onCreatePost,
}) => (
  <button
    onClick={() => onCreatePost("My first post", "Fitness")}
  >
    Create Test Post
  </button>
));

jest.mock("../components/community/Leaderboard", () => () => (
  <div>Leaderboard</div>
));

jest.mock("../components/community/Trending", () => () => (
  <div>Trending</div>
));

jest.mock("../components/community/Filters", () => ({
  setActiveFilter,
}) => (
  <button onClick={() => setActiveFilter("Fitness")}>
    Fitness Filter
  </button>
));

jest.mock("../components/community/Posts", () => ({ posts }) => (
  <div>
    {posts.map((post) => (
      <div key={post.id}>{post.content}</div>
    ))}
  </div>
));

describe("Community Component", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("renders the Community page", () => {
    render(<Community />);

    expect(screen.getByText("Community Hero")).toBeInTheDocument();
    expect(screen.getByText("Sidebar")).toBeInTheDocument();
    expect(screen.getByText("Leaderboard")).toBeInTheDocument();
  });

  test("displays saved community posts", () => {
    const posts = [
      {
        id: "1",
        name: "Test User",
        email: "test@example.com",
        category: "Fitness",
        content: "My fitness journey",
        likes: [],
        comments: [],
      },
    ];

    localStorage.setItem("atlasCommunityPosts", JSON.stringify(posts));

    render(<Community />);

    expect(screen.getByText("My fitness journey")).toBeInTheDocument();
  });

  test("creates a new community post", () => {
    render(<Community />);

    fireEvent.click(screen.getByText("Create Test Post"));

    expect(screen.getByText("My first post")).toBeInTheDocument();

    const savedPosts = JSON.parse(
      localStorage.getItem("atlasCommunityPosts")
    );

    expect(savedPosts[0].content).toBe("My first post");
    expect(savedPosts[0].category).toBe("Fitness");
  });
});
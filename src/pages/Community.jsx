import { useEffect, useState } from "react";

import Sidebar from "../components/shared/Sidebar";
import CommunityHero from "../components/community/CommunityHero";
import CreatePost from "../components/community/CreatePost";
import Leaderboard from "../components/community/Leaderboard";
import Trending from "../components/community/Trending";
import Filters from "../components/community/Filters";
import Posts from "../components/community/Posts";
import Pagination from "../components/shared/Pagination";

import { useTheme } from "../context/ThemeContext";

import "../styles/community/Community.css";

const STORAGE_KEY = "atlasCommunityPosts";

function getSavedPosts() {
  try {
    const savedPosts = localStorage.getItem(STORAGE_KEY);
    return savedPosts ? JSON.parse(savedPosts) : [];
  } catch (error) {
    console.error("Unable to load community posts:", error);
    return [];
  }
}

function Community() {
  const { isDark } = useTheme();

  const [posts, setPosts] = useState(getSavedPosts);
  const [activeFilter, setActiveFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 10;

  const currentUser = (() => {
    try {
      return JSON.parse(
        localStorage.getItem("atlasCurrentUser")
      ) || {};
    } catch {
      return {};
    }
  })();

  // Create a new post
  const handleCreatePost = (content, category) => {
    const newPost = {
      id: crypto.randomUUID(),
      name: currentUser.name || "Atlas Member",
      email: currentUser.email || "",
      category,
      content,
      createdAt: new Date().toISOString(),
      likes: [],
      comments: [],
    };

    setPosts((previousPosts) => {
      const updatedPosts = [newPost, ...previousPosts];

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedPosts)
      );

      return updatedPosts;
    });

    setCurrentPage(1);
  };

  // Calculate active contributors
  const activeContributors = new Set(
    posts.map((post) => post.email || post.name)
  ).size;

  // Apply category filter
  const filteredPosts =
    activeFilter === "All"
      ? posts
      : posts.filter(
          (post) => post.category === activeFilter
        );

  // Pagination
  const totalPages = Math.ceil(
    filteredPosts.length / postsPerPage
  );

  const currentPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  // Reset page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeFilter]);

  // Keep current page valid after posts are removed
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  return (
    <div className={`community-layout ${isDark ? "dark" : "light"}`}>

      <Sidebar />

      <main className="community-main">

        <CommunityHero
          totalPosts={posts.length}
          activeContributors={activeContributors}
        />

        <div className="community-content-grid">

          <section className="community-feed">

            <CreatePost
              currentUser={currentUser}
              onCreatePost={handleCreatePost}
            />

            <Filters
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
            />

            <Posts posts={currentPosts} />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />

          </section>

          <aside className="community-sidebar">

            <Leaderboard posts={posts} />

            <Trending
              posts={posts}
              onSelectCategory={setActiveFilter}
            />

          </aside>

        </div>

      </main>

    </div>
  );
}

export default Community;

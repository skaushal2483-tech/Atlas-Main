import { render, screen, fireEvent } from "@testing-library/react";
import LandingPage from "../pages/LandingPage";

jest.mock("../context/ThemeContext", () => ({
  useTheme: () => ({
    isDark: true,
    setIsDark: jest.fn(),
  }),
}));

jest.mock("../components/shared/Navbar", () => {
  return function Navbar({ scrollToWhy, scrollToPrograms, scrollToMemberships }) {
    return (
      <nav>
        <button onClick={scrollToWhy}>Why</button>
        <button onClick={scrollToPrograms}>Programs</button>
        <button onClick={scrollToMemberships}>Memberships</button>
      </nav>
    );
  };
});

jest.mock("../components/landing/Hero", () => {
  return function Hero({ isDark }) {
    return <div>Hero {isDark ? "Dark" : "Light"}</div>;
  };
});

jest.mock("../components/landing/Stats", () => {
  return function Stats() {
    return <div>Stats Section</div>;
  };
});

jest.mock("../components/landing/Why", () => {
  return function Why() {
    return <div>Why Section</div>;
  };
});

jest.mock("../components/landing/Programs", () => {
  return function Programs() {
    return <div>Programs Section</div>;
  };
});

jest.mock("../components/landing/Memberships", () => {
  return function Memberships() {
    return <div>Memberships Section</div>;
  };
});

jest.mock("../components/shared/Footer", () => {
  return function Footer() {
    return <div>Footer Section</div>;
  };
});

describe("LandingPage Component", () => {
  test("renders all landing page sections", () => {
    render(<LandingPage />);

    expect(screen.getByText("Hero Dark")).toBeInTheDocument();
    expect(screen.getByText("Stats Section")).toBeInTheDocument();
    expect(screen.getByText("Why Section")).toBeInTheDocument();
    expect(screen.getByText("Programs Section")).toBeInTheDocument();
    expect(screen.getByText("Memberships Section")).toBeInTheDocument();
    expect(screen.getByText("Footer Section")).toBeInTheDocument();
  });

  test("renders navigation buttons", () => {
    render(<LandingPage />);

    expect(screen.getByRole("button", { name: "Why" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Programs" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Memberships" })).toBeInTheDocument();
  });

  test("scrolls to the selected section when navigation buttons are clicked", () => {
    const scrollMock = jest.fn();

    window.HTMLElement.prototype.scrollIntoView = scrollMock;

    render(<LandingPage />);

    fireEvent.click(screen.getByRole("button", { name: "Why" }));
    fireEvent.click(screen.getByRole("button", { name: "Programs" }));
    fireEvent.click(screen.getByRole("button", { name: "Memberships" }));

    expect(scrollMock).toHaveBeenCalledTimes(3);
    expect(scrollMock).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });
  });
});
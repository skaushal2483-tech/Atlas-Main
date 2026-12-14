import { render, screen } from "@testing-library/react";
import Settings from "../pages/Settings";

// Mock child components
jest.mock("../components/shared/Sidebar", () => () => (
  <div>Sidebar</div>
));

jest.mock("../components/shared/PageHeader", () => (props) => (
  <div>
    <h1>{props.title} {props.highlight}</h1>
    <p>{props.description}</p>
  </div>
));

jest.mock("../components/settings/ProfileSection", () => () => (
  <div>Profile Section</div>
));

jest.mock("../components/settings/AppearanceSection", () => () => (
  <div>Appearance Section</div>
));

jest.mock("../components/settings/AccountActions", () => () => (
  <div>Account Actions</div>
));

describe("Settings Component", () => {
  test("renders the Settings page", () => {
    render(<Settings />);

    expect(
      screen.getByRole("heading", { name: /manage your settings/i })
    ).toBeInTheDocument();
  });

  test("renders all main sections", () => {
    render(<Settings />);

    expect(screen.getByText("Profile Section")).toBeInTheDocument();
    expect(screen.getByText("Appearance Section")).toBeInTheDocument();
    expect(screen.getByText("Account Actions")).toBeInTheDocument();
  });

  test("renders the sidebar", () => {
    render(<Settings />);

    expect(screen.getByText("Sidebar")).toBeInTheDocument();
  });
});
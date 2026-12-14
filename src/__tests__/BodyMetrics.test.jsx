import { render, screen, fireEvent } from "@testing-library/react";
import BodyMetrics from "../pages/BodyMetrics";

jest.mock("../components/shared/Sidebar", () => () => (
  <div>Sidebar</div>
));

jest.mock("../components/shared/PageHeader", () => () => (
  <div>Body Metrics Header</div>
));

jest.mock("../components/bodyMetrics/BodyMetricAddCard", () => ({
  onClick,
}) => (
  <button onClick={onClick}>Add Measurement</button>
));

jest.mock("../components/bodyMetrics/BodyMetricDisplayCard", () => ({
  record,
}) => (
  <div>{JSON.stringify(record)}</div>
));

// Mock lazy-loaded modal
jest.mock("../components/bodyMetrics/BodyMetricModal", () => ({
  __esModule: true,
  default: ({ isOpen }) =>
    isOpen ? <div>Measurement Modal</div> : null,
}));

describe("BodyMetrics Component", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("renders the Body Metrics page", () => {
    render(<BodyMetrics />);

    expect(
      screen.getByText("Body Metrics Header")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Sidebar")
    ).toBeInTheDocument();
  });

  test("displays saved body measurements", () => {
    const records = [
      {
        id: "1",
        weight: 70,
        date: "2026-12-09",
      },
    ];

    localStorage.setItem(
      "atlas_body_metrics",
      JSON.stringify(records)
    );

    render(<BodyMetrics />);

    expect(
      screen.getByText(JSON.stringify(records[0]))
    ).toBeInTheDocument();
  });

  test("opens the measurement modal when Add Measurement is clicked", async () => {
    render(<BodyMetrics />);

    fireEvent.click(
      screen.getByText("Add Measurement")
    );

    expect(
      await screen.findByText("Measurement Modal")
    ).toBeInTheDocument();
  });
});
import { render, screen, fireEvent } from "@testing-library/react";
import Progress from "../pages/Progress";

jest.mock("../components/shared/Sidebar", () => {
  return function Sidebar() {
    return <div>Sidebar</div>;
  };
});

jest.mock("../components/shared/PageHeader", () => {
  return function PageHeader({ title, highlight }) {
    return <h1>{title} {highlight}</h1>;
  };
});

jest.mock("../components/progress/GoalOverview", () => {
  return function GoalOverview({ goals }) {
    return <div>Goal Overview: {goals.length} goals</div>;
  };
});

jest.mock("../components/progress/GoalCard", () => {
  return function GoalCard({ goal, onDelete }) {
    return (
      <div>
        <span>{goal.title}</span>
        <button onClick={() => onDelete(goal.id)}>
          Delete Goal
        </button>
      </div>
    );
  };
});

// Mock lazy-loaded CreateGoal component
jest.mock("../components/progress/CreateGoal", () => {
  return {
    __esModule: true,
    default: function CreateGoal({ onCreate, onClose }) {
      return (
        <div>
          <h2>Create Goal Modal</h2>

          <button
            onClick={() =>
              onCreate({
                id: 2,
                title: "New Fitness Goal",
                status: "active",
                startValue: 0,
                currentValue: 0,
                targetValue: 10,
                progress: 0,
                logs: [],
              })
            }
          >
            Save Goal
          </button>

          <button onClick={onClose}>
            Close Modal
          </button>
        </div>
      );
    },
  };
});

jest.mock("../components/progress/ProgressLog", () => {
  return function ProgressLog({ goals }) {
    return <div>Progress Log: {goals.length} goals</div>;
  };
});

jest.mock("../components/progress/GoalHistory", () => {
  return function GoalHistory({ goals }) {
    return <div>Goal History: {goals.length} goals</div>;
  };
});

describe("Progress Component", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("renders the Progress page and empty state", () => {
    render(<Progress />);

    expect(
      screen.getByText("Track Your Progress.")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Your Goals")
    ).toBeInTheDocument();

    expect(
      screen.getByText("No active goals yet")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /create goal/i })
    ).toBeInTheDocument();
  });

  test("displays saved goals from localStorage", () => {
    const savedGoals = [
      {
        id: 1,
        title: "Lose 5 kg",
        status: "active",
        startValue: 80,
        currentValue: 80,
        targetValue: 75,
        progress: 0,
        logs: [],
      },
    ];

    localStorage.setItem(
      "atlas_progress_goals",
      JSON.stringify(savedGoals)
    );

    render(<Progress />);

    expect(
      screen.getByText("Lose 5 kg")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Goal Overview: 1 goals")
    ).toBeInTheDocument();
  });

  test("opens the Create Goal modal and saves a new goal", async () => {
    render(<Progress />);

    fireEvent.click(
      screen.getByRole("button", { name: /create goal/i })
    );

    expect(
      await screen.findByText("Create Goal Modal")
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Save Goal" })
    );

    expect(
      await screen.findByText("New Fitness Goal")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Goal Overview: 1 goals")
    ).toBeInTheDocument();
  });
});
import { render, screen } from "@testing-library/react";
import Store from "../pages/Store";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

jest.mock("react-redux", () => ({
  ...jest.requireActual("react-redux"),
  useSelector: (callback) =>
    callback({
      cart: {
        items: [
          { id: 1, quantity: 2 },
        ],
      },
    }),
}));

jest.mock("../components/shared/Sidebar", () => () => (
  <div>Sidebar</div>
));

jest.mock("../components/shared/PageHeader", () => () => (
  <div>Store Header</div>
));

jest.mock("../components/store/StoreBanner", () => () => (
  <div>Store Banner</div>
));

jest.mock("../components/store/StoreSearch", () => () => (
  <div>Store Search</div>
));

jest.mock("../components/store/StoreFilters", () => () => (
  <div>Store Filters</div>
));

jest.mock("../components/store/ProductGrid", () => ({ products }) => (
  <div>
    {products.map((product) => (
      <div key={product.id}>{product.name}</div>
    ))}
  </div>
));

jest.mock("../components/store/ProductModal", () => () => (
  <div>Product Modal</div>
));

describe("Store Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  test("renders the loading message", () => {
    global.fetch.mockReturnValue(new Promise(() => {}));

    render(<Store />);

    expect(screen.getByText("Loading products...")).toBeInTheDocument();
  });

  test("fetches and displays products", async () => {
    const products = [
      {
        id: 1,
        name: "Protein Powder",
        category: "Supplements",
        price: 1200,
      },
      {
        id: 2,
        name: "Yoga Mat",
        category: "Equipment",
        price: 400,
      },
    ];

    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => products,
    });

    render(<Store />);

    expect(await screen.findByText("Protein Powder")).toBeInTheDocument();
    expect(screen.getByText("Yoga Mat")).toBeInTheDocument();
  });

  test("displays an error message when products fail to load", async () => {
    global.fetch.mockRejectedValue(new Error("Network error"));

    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    render(<Store />);

    expect(
      await screen.findByText(
        "Unable to load products. Please try again."
      )
    ).toBeInTheDocument();

    consoleSpy.mockRestore();
  });
});
import { render, screen } from "@testing-library/react";
import App from "./App";

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  window.scrollTo = () => {};
});

test("renders the hero headline", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "I build AI products that ship, not demos."
  );
});

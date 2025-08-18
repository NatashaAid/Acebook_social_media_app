import { render, screen } from "@testing-library/react";

import ProfileBanner from "../../src/components/ProfileBanner";

describe("renders profile banner", () => {
  test("should render banner component with all elements", () => {
    render(<ProfileBanner />);

    expect(screen.getByText("Zaid Hassan")).toBeInTheDocument();
    expect(screen.getByRole("img")).toBeInTheDocument();
  });
});

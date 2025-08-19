import { render, screen } from "@testing-library/react";

import NavComponent from "../../src/components/NavComponent";

describe("Nav Component", () => {
  test("should render the nav component with all links", () => {
    render(<NavComponent />);

    const home = screen.getByText("Home");
    expect(home).toBeInTheDocument();

    const friends = screen.getByText("Friends");
    expect(friends).toBeInTheDocument();

    const profile = screen.getByText("Profile");
    expect(profile).toBeInTheDocument();
  });
});

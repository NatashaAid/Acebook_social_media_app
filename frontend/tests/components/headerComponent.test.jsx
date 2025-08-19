import { render, screen } from "@testing-library/react";

import HeaderComponent from "../../src/components/HeaderComponent";

describe("Header Component", () => {
  test("should renders header component with site name and nav links", () => {
    //

    render(<HeaderComponent />);

    const siteName = screen.getByText("Acebook");
    expect(siteName).toBeInTheDocument();
  });
});

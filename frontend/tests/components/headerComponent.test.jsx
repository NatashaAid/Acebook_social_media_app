import { render, screen } from "@testing-library/react";

import HeaderComponent from "../../src/components/HeaderComponent";
import { BrowserRouter } from "react-router-dom";
import { UserProvider } from "../../src/context/UserContext";

describe("Header Component", () => {
  test("should renders header component with site name and nav links", () => {
    //

    render(
      <BrowserRouter>
        <UserProvider>
          <HeaderComponent />
        </UserProvider>
      </BrowserRouter>
    );

    const siteName = screen.getByText("Acebook");
    expect(siteName).toBeInTheDocument();
  });
});

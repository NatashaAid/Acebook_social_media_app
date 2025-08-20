import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import FriendsPage from "../../src/pages/Friends/FriendsPage";

describe("Friends Page", () => {
  test("should render the friends page with My Friends Header and Friend Requets Header", () => {
    render(<FriendsPage />);

    expect(screen.getByText("My Friends")).toBeInTheDocument();
    expect(screen.getByText("Friend Requests")).toBeInTheDocument();
  });
});

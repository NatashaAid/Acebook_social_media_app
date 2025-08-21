import { render, screen } from "@testing-library/react";
import FriendsPage from "../../src/pages/Friends/FriendsPage";
import { vi } from "vitest";
import { UserContext } from "../../src/context/UserContext";

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe("Friends Page", () => {
  test("should render the friends page with My Friends Header and Friend Requets Header", () => {
    const mockUser = {
      id: 1,
      first_name: "Zaid",
      last_name: "Hassan",
      email: "zaid@live.com",
      password: "Hello123!",
      bio: "I am a software engineer that has expertise in multiple programming languages and paradigms, I enjoy the overall architecture off applications with a big focus on optimisation.",
      friends: [],
      profile_pic: "",
    };

    window.localStorage.setItem("user", JSON.stringify(mockUser));

    render(
      <UserContext.Provider value={{ user: mockUser }}>
        <FriendsPage />
      </UserContext.Provider>
    );

    expect(screen.getByText("My Friends")).toBeInTheDocument();
    expect(screen.getByText("Friend Requests")).toBeInTheDocument();
  });
});

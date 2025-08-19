import { render, screen } from "@testing-library/react";

import ProfileBanner from "../../src/components/ProfileBanner";
import { beforeAll } from "vitest";

describe("renders profile banner", () => {
  beforeAll(() => {
    window.localStorage.removeItem("token");
    window.localStorage.removeItem("user");
  });
  test("should render banner component with all elements", () => {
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
    render(<ProfileBanner />);

    expect(screen.getByText("Zaid Hassan")).toBeInTheDocument();
    expect(
      screen.getByText(
        "I am a software engineer that has expertise in multiple programming languages and paradigms, I enjoy the overall architecture off applications with a big focus on optimisation."
      )
    ).toBeInTheDocument();

    expect(screen.getByRole("img")).toBeInTheDocument();
  });
});

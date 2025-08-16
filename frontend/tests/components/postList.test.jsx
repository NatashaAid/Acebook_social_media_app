import { render, screen } from "@testing-library/react";
import profileIcon from "../../src/assets/profileIcon.jpg";
import PostList from "../../src/components/PostList";
import { BrowserRouter } from "react-router-dom";

describe("Render a list of postCards in the postList component", () => {
  test("should show all posts", () => {
    //

    const posts = [
      {
        id: 1,
        user: {
          id: 42,
          first_name: "Alice",
          last_name: "Smith",
        },
        text: "Excited to share my latest update, how is everyone doing today!",
        img_url: profileIcon,
        published_date: "2025-08-14T15:30:00+00:00",
        likes_count: 3,
        liked_by_user_ids: [7, 12, 19],
      },
      {
        id: 2,
        user: {
          id: 43,
          first_name: "Bob",
          last_name: "Johnson",
        },
        text: "Just got back from a trip to the mountains — nature is healing!",
        img_url: profileIcon,
        published_date: "2025-08-13T12:00:00+00:00",
        likes_count: 5,
        liked_by_user_ids: [2, 5, 9, 11, 15],
      },
    ];

    const { container } = render(
      <BrowserRouter>
        <PostList posts={posts} />
      </BrowserRouter>
    );
    const listItems = container.querySelectorAll("li");
    expect(listItems.length).toBe(2);
    expect(screen.getByText("Alice Smith")).toBeInTheDocument();
    expect(screen.getByText("Bob Johnson")).toBeInTheDocument();
  });
});

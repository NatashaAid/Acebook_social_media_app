import { render, screen } from "@testing-library/react";
import PostCard from "../../src/components/PostCard";
import profileIcon from "../../src/assets/profileIcon.jpg";
import { BrowserRouter } from "react-router-dom";

describe("PostCard Component", () => {
  test("should render the post card component with all post information", () => {
    const post = {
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
    };

    render(
      <BrowserRouter>
        <PostCard post={post} />
      </BrowserRouter>
    );

    const name = screen.getByText("Alice Smith");
    expect(name).toBeInTheDocument();
    const text = screen.getByText(
      "Excited to share my latest update, how is everyone doing today!"
    );
    expect(text).toBeInTheDocument();
  });
});

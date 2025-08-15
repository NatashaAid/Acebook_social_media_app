import { render } from "@testing-library/react";
import PostCard from "../../src/components/PostCard";

describe("PostCard Component", () => {
  test("should render the post card component with all post information", () => {
    const { container } = render(<PostCard />);
    const pTags = container.querySelectorAll("p");
    expect(pTags.length).toBe(4);
  });
});

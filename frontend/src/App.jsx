import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./App.css";
import "bulma/css/bulma.min.css";

import { HomePage } from "./pages/Home/HomePage";
import { LoginPage } from "./pages/Login/LoginPage";
import { SignupPage } from "./pages/Signup/SignupPage";
import { FeedPage } from "./pages/Feed/FeedPage";
import { SinglePostPage } from "./pages/SinglePost/SinglePost";
import ProfilePage from "./pages/Profile/ProfilePage";
import HeaderComponent from "./components/HeaderComponent";

// docs: https://reactrouter.com/en/main/start/overview
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
  {
    path: "/posts",
    element: <FeedPage />,
  },
  {
    path: "posts/:postId",
    element: <SinglePostPage />,
  },
  {
    path: "/profile",
    element: <ProfilePage />,
  },
]);

function App() {
  return (
    <>
      <HeaderComponent />
      <RouterProvider router={router} />
    </>
  );
}

export default App;

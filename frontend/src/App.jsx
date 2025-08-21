import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import "bulma/css/bulma.min.css";

// import { HomePage } from "./pages/Home/HomePage";
import { LoginPage } from "./pages/Login/LoginPage";
import { SignupPage } from "./pages/Signup/SignupPage";
import { FeedPage } from "./pages/Feed/FeedPage";
import { SinglePostPage } from "./pages/SinglePost/SinglePost";
import ProfilePage from "./pages/Profile/ProfilePage";
import HeaderComponent from "./components/HeaderComponent";
import { UserProvider } from "./context/UserContext";
import FriendsPage from "./pages/Friends/FriendsPage";
import FooterComponent from "./components/FooterComponent";

// docs: https://reactrouter.com/en/main/start/overview

function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <HeaderComponent />
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/posts" element={<FeedPage />} />
          <Route path="/posts/:postId" element={<SinglePostPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/friends" element={<FriendsPage />} />
        </Routes>
        <FooterComponent />
      </UserProvider>
    </BrowserRouter>
  );
}

export default App;

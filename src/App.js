import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import Home2 from "./pages/Home2";
import Login from "./pages/Login";
import ReadMore from "./pages/ReadMore";
import Dashboard from "./pages/Dashboard";
import AllBlogs from "./pages/AllBlog";
import BlogEditor from "./pages/BlogEditor";
import Blogview from "./pages/BlogView";
import CreateBlog from "./pages/CreateBlog";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="paper-canvas flex min-h-screen flex-col overflow-x-hidden">
      <BrowserRouter>
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Home2 />} />

            <Route path="read/:id" element={<ReadMore />} />

            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Login />} />

            {/* Dashboard */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create-blog" element={<CreateBlog />} />
            <Route path="/allblog" element={<AllBlogs />} />
            <Route path="/blog-editor" element={<BlogEditor />} />

            <Route path="/blog/:id" element={<Blogview />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;

import { Routes, Route, Navigate } from "react-router-dom";

import Feed from "./pages/Feed";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import PostEditor from "./pages/PostEditor";
import PostDetail from "./pages/PostDetail";
import TagPage from "./pages/TagPage";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

import ProtectedRoute from "./components/layout/ProtectedRoute";

function App() {
    return (
        <Routes>
            {/* Public Routes */}

            <Route path="/" element={<Feed />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/post/:slug" element={<PostDetail />} />
            <Route path="/tags" element={<TagPage />} />
            <Route path="/tag/:slug" element={<TagPage />} />
            <Route path="/profile/:id" element={<Profile />} />

            {/* Protected Routes */}

            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/editor/new" element={<PostEditor />} />
                <Route path="/editor/:id" element={<PostEditor />} />
                <Route path="/settings" element={<Settings />} />
            </Route>

            {/* Invalid Route */}

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />
        </Routes>
    );
}

export default App;
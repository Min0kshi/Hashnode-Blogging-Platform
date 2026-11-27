import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import API from "../api/axios";
import Navbar from "../components/layout/Navbar";
import PostCard from "../components/post/PostCard";

const Profile = () => {
    const { id } = useParams();

    const [profile, setProfile] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await API.get(`/api/users/${id}`);

                const data = response.data.user || response.data;

                setProfile(data);
                setPosts(data.posts || response.data.posts || []);
            } catch (err) {
                console.error("Profile error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load this profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [id]);

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <main className="max-w-5xl mx-auto px-5 py-12">

                {loading && (
                    <p className="text-center py-20 text-gray-500">
                        Loading profile...
                    </p>
                )}

                {!loading && error && (
                    <div className="bg-red-100 text-red-700 p-5 rounded-xl">
                        {error}
                    </div>
                )}

                {!loading && !error && profile && (
                    <>
                        {/* Profile Information */}

                        <section className="bg-white border border-gray-200 rounded-2xl p-8 md:p-10 mb-10">

                            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">

                                {/* Avatar */}

                                {profile.avatarUrl ? (
                                    <img
                                        src={profile.avatarUrl}
                                        alt={profile.name}
                                        className="w-28 h-28 rounded-full object-cover border-4 border-green-100"
                                    />
                                ) : (
                                    <div className="w-28 h-28 rounded-full bg-green-100 flex items-center justify-center text-4xl font-bold text-green-700">
                                        {profile.name?.charAt(0).toUpperCase() || "D"}
                                    </div>
                                )}

                                {/* User Details */}

                                <div className="text-center sm:text-left flex-1">

                                    <h1 className="text-3xl font-bold text-gray-900">
                                        {profile.name}
                                    </h1>

                                    <p className="text-gray-500 mt-3 leading-relaxed">
                                        {profile.bio || "This developer hasn't added a bio yet."}
                                    </p>

                                    <div className="mt-5 text-sm text-gray-500">
                                        {posts.length} Published Articles
                                    </div>

                                </div>

                            </div>

                        </section>

                        {/* Published Articles */}

                        <section>

                            <h2 className="text-2xl font-bold text-gray-900 mb-6">
                                Published Articles
                            </h2>

                            {posts.length === 0 ? (
                                <div className="bg-white border rounded-xl p-10 text-center">

                                    <h3 className="text-xl font-semibold">
                                        No articles yet
                                    </h3>

                                    <p className="text-gray-500 mt-2">
                                        This developer hasn't published any articles.
                                    </p>

                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                    {posts.map((post) => (
                                        <PostCard
                                            key={post._id}
                                            post={post}
                                        />
                                    ))}

                                </div>
                            )}

                        </section>
                    </>
                )}

            </main>
        </div>
    );
};

export default Profile;
import { useEffect, useState } from "react";

import API from "../api/axios";
import Navbar from "../components/layout/Navbar";

const Settings = () => {
    const [formData, setFormData] = useState({
        name: "",
        bio: "",
        avatarUrl: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch current user profile
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await API.get("/api/auth/me");

                const user = response.data.user || response.data;

                setFormData({
                    name: user.name || "",
                    bio: user.bio || "",
                    avatarUrl: user.avatarUrl || "",
                });
            } catch (err) {
                console.error("Settings profile error:", err);
                setError("Unable to load your profile.");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    };

    // Update profile
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError("");
        setSuccess("");

        try {
            const response = await API.put(
                "/api/users/me",
                formData
            );

            const updatedUser = response.data.user || response.data;

            setFormData({
                name: updatedUser.name ?? formData.name,
                bio: updatedUser.bio ?? formData.bio,
                avatarUrl: updatedUser.avatarUrl ?? formData.avatarUrl,
            });

            setSuccess("Your profile has been updated successfully!");
        } catch (err) {
            console.error("Profile update error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to update your profile."
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <main className="max-w-3xl mx-auto px-5 py-12">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Profile Settings
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Update your public developer profile.
                    </p>
                </div>

                {loading ? (
                    <p className="text-center py-16 text-gray-500">
                        Loading your profile...
                    </p>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8"
                    >

                        {/* Display Name */}

                        <div className="mb-6">
                            <label className="block font-semibold mb-2">
                                Display Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                maxLength={50}
                                required
                                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        {/* Bio */}

                        <div className="mb-6">
                            <label className="block font-semibold mb-2">
                                Short Bio
                            </label>

                            <textarea
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                placeholder="Tell the community about yourself..."
                                rows="4"
                                maxLength={200}
                                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
                            />

                            <p className="text-sm text-gray-400 text-right mt-1">
                                {formData.bio.length}/200 characters
                            </p>
                        </div>

                        {/* Avatar URL */}

                        <div className="mb-6">
                            <label className="block font-semibold mb-2">
                                Profile Picture URL
                            </label>

                            <input
                                type="url"
                                name="avatarUrl"
                                value={formData.avatarUrl}
                                onChange={handleChange}
                                placeholder="https://example.com/avatar.jpg"
                                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        {/* Avatar Preview */}

                        {formData.avatarUrl && (
                            <div className="mb-6">
                                <p className="font-semibold mb-3">
                                    Avatar Preview
                                </p>

                                <img
                                    src={formData.avatarUrl}
                                    alt="Profile preview"
                                    className="w-24 h-24 rounded-full object-cover border"
                                />
                            </div>
                        )}

                        {/* Error Message */}

                        {error && (
                            <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
                                {error}
                            </p>
                        )}

                        {/* Success Message */}

                        {success && (
                            <p className="bg-green-100 text-green-700 p-3 rounded-lg mb-5">
                                {success}
                            </p>
                        )}

                        {/* Save Button */}

                        <button
                            type="submit"
                            disabled={saving}
                            className="bg-green-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50"
                        >
                            {saving ? "Saving..." : "Save Changes"}
                        </button>

                    </form>
                )}

            </main>
        </div>
    );
};

export default Settings;
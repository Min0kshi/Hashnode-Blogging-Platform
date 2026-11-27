import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

const Register = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const response = await API.post(
                "/api/auth/register",
                formData
            );

            console.log("Registration response:", response.data);

            setSuccess("Account created successfully! Please login.");

            setFormData({
                name: "",
                email: "",
                password: "",
            });

        } catch (err) {
            console.error("Registration error:", err);

            const errorMessage =
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.message ||
                "Unknown registration error";

            setError(errorMessage);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

                <div className="text-center mb-8">
                    <Link to="/" className="text-3xl font-bold text-blue-600">
                        Hashnode
                    </Link>

                    <h1 className="text-2xl font-bold mt-6">
                        Create Your Account
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Join the developer community.
                    </p>
                </div>

                {error && (
                    <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-5">
                        {success}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="mb-5">
                        <label className="block font-medium mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            required
                            className="w-full border rounded-lg px-4 py-3"
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block font-medium mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="w-full border rounded-lg px-4 py-3"
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block font-medium mb-2">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create a password"
                            required
                            minLength={6}
                            className="w-full border rounded-lg px-4 py-3"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 rounded-lg"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                </form>

                <p className="text-center text-gray-600 mt-6">
                    Already have an account?

                    <Link
                        to="/login"
                        className="text-blue-600 font-semibold ml-1"
                    >
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default Register;
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { loginUser } from "../../features/auth/authApi";
import { setCredentials } from "../../store/slices/authSlice";
import { Link } from "react-router-dom";

import { setAuthToken } from "../../services/api";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [workspaceType, setWorkspaceType] = useState("individual");

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

const handleSubmit = async (event) => {
  event.preventDefault();

  try {
    setLoading(true);
    setError("");

    const data = await loginUser({
      ...form,
      workspaceType,
    });

    if (!data.success) {
      throw new Error(
        data.message || "Login failed"
      );
    }

    setAuthToken(data.accessToken);

    dispatch(
      setCredentials({
        user: data.user,
        accessToken: data.accessToken,
        workspaceType: data.workspaceType,
      })
    );

    navigate("/workspace", {
      replace: true,
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);

    setError(
      error.response?.data?.message ||
      error.message ||
      "Unable to login"
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold">
            Event<span className="text-blue-500">Hub</span>
          </h1>

          <p className="mt-2 text-slate-400">
            Welcome back
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

          <h2 className="text-xl font-semibold mb-5">
            How do you want to continue?
          </h2>

          <div className="grid grid-cols-3 gap-3 mb-6">

            <button
              type="button"
              onClick={() => setWorkspaceType("organization")}
              className={`p-4 rounded-xl border text-center ${
                workspaceType === "organization"
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-slate-700"
              }`}
            >
              <div className="text-2xl">🏢</div>
              <div className="text-sm mt-2">
                Organization
              </div>
            </button>

            <button
              type="button"
              onClick={() => setWorkspaceType("team")}
              className={`p-4 rounded-xl border text-center ${
                workspaceType === "team"
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-slate-700"
              }`}
            >
              <div className="text-2xl">👥</div>
              <div className="text-sm mt-2">
                Team
              </div>
            </button>

            <button
              type="button"
              onClick={() => setWorkspaceType("individual")}
              className={`p-4 rounded-xl border text-center ${
                workspaceType === "individual"
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-slate-700"
              }`}
            >
              <div className="text-2xl">👤</div>
              <div className="text-sm mt-2">
                Individual
              </div>
            </button>

          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="block text-sm mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-lg py-3 font-semibold"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
    Don't have an account?{" "}
    <Link
      to="/register"
      className="text-blue-400 hover:text-blue-300"
    >
      Create one
    </Link>
  </p>

        </div>
      </div>
    </div>
  );
};

export default Login;
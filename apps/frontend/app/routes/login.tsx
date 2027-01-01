import { isAxiosError } from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiClient } from "app/api/client";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await apiClient.post("/auth/login", { email, password });
      navigate("/");
    } catch (err) {
      if (isAxiosError(err)) {
        setError(err.response?.data?.message || "Invalid credentials");
      } else {
        setError("Login failed. Try again.");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark blueprint text-on-dark">
      <div className="w-[90%] mx-auto md:max-w-sm">
        {/* Card */}
        <div className="bg-dark-surface border border-line-dark rounded-2xl shadow-xl overflow-hidden">
          <div className="h-1.5 w-full brand-gradient" />

          <div className="px-8 pt-8 pb-10">
            {/* Logo */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <img src="/logo-full.png" alt="" className="size-20 shrink-0" />
              <div className="flex flex-col gap-2">
                <p className="heading-display text-2xl leading-none">
                  Sheffield
                  <br />
                  Downhill Racing
                </p>
                <p className="label-mono text-on-dark-muted">Telemetry</p>
              </div>
            </div>

            <h1 className="text-xl font-bold mb-1">
              Welcome back
            </h1>
            <p className="text-sm text-on-dark-muted mb-6">
              Sign in to your account to continue
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label
                  htmlFor="email"
                  className="label-mono text-on-dark-muted"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-dark border border-line-dark rounded-md px-4 py-2.5 text-sm text-on-dark placeholder-on-dark-muted/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="password"
                  className="label-mono text-on-dark-muted"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-dark border border-line-dark rounded-md px-4 py-2.5 text-sm text-on-dark placeholder-on-dark-muted/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
                />
              </div>

              {error && (
                <p className="text-xs text-red-300 bg-red-950/50 border border-red-900 rounded-md px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-accent hover:bg-on-dark text-on-accent font-semibold text-sm rounded-md py-2.5 transition mt-2"
              >
                Log in
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

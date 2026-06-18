"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { registerUser } from "@/services/auth";
import { useAuth } from "@/context/AuthContext";

// Register page: creates new user account and sends welcome email
export default function Register() {
  const router = useRouter();
  const { t } = useTranslation();
  const { user, refreshUser } = useAuth();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Already logged in? Send them to the catalog instead.
  useEffect(() => {
    if (user) router.replace("/");
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate passwords match
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setIsLoading(true);
      const response = await registerUser(email, name, password);

      // Store token and update shared auth state so the session stays active
      // immediately after registering (this fixes "no me deja logueado").
      localStorage.setItem("token", response.token);
      await refreshUser();

      // TODO: Send welcome email to user
      // await sendWelcomeEmail(email, name);

      // Redirect to home
      router.push("/");
    } catch (err: any) {
      setError(err.message || t("error"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center py-8">
      <div className="bg-white rounded-lg shadow-md p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">
          {t("registerTitle")}
        </h1>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Register Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block font-semibold mb-2">{t("email")}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border rounded px-4 py-2"
              placeholder="john@example.com"
            />
          </div>

          {/* Name */}
          <div>
            <label className="block font-semibold mb-2">{t("name")}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border rounded px-4 py-2"
              placeholder="John Doe"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block font-semibold mb-2">{t("password")}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border rounded px-4 py-2"
              placeholder="••••••••"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block font-semibold mb-2">
              {t("confirmPassword")}
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full border rounded px-4 py-2"
              placeholder="••••••••"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 text-white font-semibold py-2 rounded hover:bg-green-700 disabled:opacity-50"
          >
            {isLoading ? t("loading") : t("signUp")}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center mt-4 text-gray-600">
          {t("alreadyHaveAccount")}{" "}
          <Link href="/login" className="text-blue-600 hover:underline">
            {t("signIn")}
          </Link>
        </p>
      </div>
    </main>
  );
}

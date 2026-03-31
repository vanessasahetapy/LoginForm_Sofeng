// ============================================================
// src/pages/LoginPage.tsx
// Halaman Login — React + TypeScript
// ============================================================

import { useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { LoginCredentials, ValidationErrors } from "../types/auth";

// ---- Validator ----
function validate(credentials: LoginCredentials): ValidationErrors {
  const errors: ValidationErrors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!credentials.email.trim()) {
    errors.email = "Email wajib diisi";
  } else if (!emailRegex.test(credentials.email)) {
    errors.email = "Format email tidak valid";
  }

  if (!credentials.password) {
    errors.password = "Password wajib diisi";
  } else if (credentials.password.length < 6) {
    errors.password = "Password minimal 6 karakter";
  }

  return errors;
}

// ============================================================
// KOMPONEN
// ============================================================
export default function LoginPage() {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<LoginCredentials>({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    if (errors[name as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const result = await login(form);

    if (result.success) {
      navigate("/dashboard");
    } else {
      setErrors(result.errors ?? { general: "Login gagal. Coba lagi." });
    }
  };

  return (
    <div style={s.page}>
      <div style={s.card}>

        {/* ── Panel Kiri ── */}
        <aside style={s.left}>
          <div style={s.leftInner}>
            <h1 style={s.brand}>Nama App</h1>
            <p style={s.tagline}>
              Selamat datang kembali.<br />Masuk untuk melanjutkan.
            </p>
            <div style={s.hint}>
              <p style={s.hintTitle}>Akun demo:</p>
              <p>admin@email.com / password123</p>
              <p>budi@email.com / rahasia456</p>
            </div>
          </div>
        </aside>

        {/* ── Panel Kanan / Form ── */}
        <main style={s.right}>
          <h2 style={s.title}>Masuk ke akun</h2>
          <p style={s.subtitle}>
            Belum punya akun?{" "}
            <a href="/register" style={s.link}>Daftar sekarang</a>
          </p>

          {errors.general && (
            <div style={s.alertError}>{errors.general}</div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <Field label="Email" error={errors.email}>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="nama@email.com"
                style={{ ...s.input, ...(errors.email ? s.inputError : {}) }}
                autoComplete="email"
              />
            </Field>

            {/* Password */}
            <Field label="Password" error={errors.password}>
              <div style={{ position: "relative" }}>
                <input
                  name="password"
                  type={showPass ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  style={{
                    ...s.input,
                    paddingRight: "40px",
                    ...(errors.password ? s.inputError : {}),
                  }}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={s.eyeBtn}
                  aria-label={showPass ? "Sembunyikan password" : "Tampilkan password"}
                >
                  {showPass ? "🙈" : "👁️"}
                </button>
              </div>
            </Field>

            {/* Opsi */}
            <div style={s.optRow}>
              <label style={s.checkLabel}>
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={form.rememberMe}
                  onChange={handleChange}
                />
                &nbsp;Ingat saya
              </label>
              <a href="/forgot-password" style={s.link}>Lupa password?</a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              style={{ ...s.btn, ...(isLoading ? s.btnDisabled : {}) }}
            >
              {isLoading ? "Memproses..." : "Masuk →"}
            </button>
          </form>

          <Divider />

          <button
            type="button"
            style={s.btnGoogle}
            onClick={() => alert("Hubungkan dengan Google OAuth")}
          >
            🔵&nbsp; Masuk dengan Google
          </button>
        </main>
      </div>
    </div>
  );
}

// ---- Sub-komponen ----
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div style={{ marginBottom: "0.9rem" }}>
      <label style={s.label}>{label}</label>
      {children}
      {error && <span style={s.errText}>{error}</span>}
    </div>
  );
}

function Divider() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "1rem 0" }}>
      <hr style={{ flex: 1, border: "none", borderTop: "1px solid #e5e5e5" }} />
      <span style={{ fontSize: "12px", color: "#aaa" }}>atau</span>
      <hr style={{ flex: 1, border: "none", borderTop: "1px solid #e5e5e5" }} />
    </div>
  );
}

// ---- Styles ----
const s: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f0ede8",
    padding: "1.5rem",
    fontFamily: "'DM Sans', sans-serif",
  },
  card: {
    display: "flex",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 8px 40px rgba(0,0,0,0.10)",
    maxWidth: "820px",
    width: "100%",
    background: "#fff",
  },
  left: {
    width: "260px",
    background: "#12111a",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    padding: "2.5rem",
  },
  leftInner: { position: "relative", zIndex: 1 },
  brand: {
    color: "#fff",
    fontSize: "26px",
    fontFamily: "Georgia, serif",
    fontWeight: "normal",
    marginBottom: "0.6rem",
  },
  tagline: { color: "#7a7899", fontSize: "13px", lineHeight: "1.7", marginBottom: "1.5rem" },
  hint: {
    background: "rgba(255,255,255,0.05)",
    borderRadius: "8px",
    padding: "10px 12px",
    fontSize: "11px",
    color: "#9e9bb8",
    lineHeight: "1.8",
  },
  hintTitle: { color: "#fff", fontWeight: 500, marginBottom: "2px" },
  right: { flex: 1, padding: "2.5rem 2.2rem" },
  title: {
    fontSize: "22px",
    fontFamily: "Georgia, serif",
    fontWeight: "normal",
    color: "#12111a",
    marginBottom: "0.25rem",
  },
  subtitle: { fontSize: "13px", color: "#888", marginBottom: "1.4rem" },
  link: { color: "#534AB7", textDecoration: "none" },
  alertError: {
    background: "#fff1f1",
    border: "1px solid #fcd0d0",
    color: "#b91c1c",
    borderRadius: "8px",
    padding: "9px 12px",
    fontSize: "13px",
    marginBottom: "1rem",
  },
  label: {
    display: "block",
    fontSize: "11px",
    fontWeight: 500,
    color: "#666",
    marginBottom: "5px",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  },
  input: {
    width: "100%",
    padding: "9px 12px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "14px",
    fontFamily: "inherit",
    background: "#fafafa",
    color: "#12111a",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  },
  inputError: { borderColor: "#E24B4A" },
  eyeBtn: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "15px",
    padding: 0,
  },
  errText: { display: "block", color: "#E24B4A", fontSize: "11px", marginTop: "4px" },
  optRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1.2rem",
    fontSize: "13px",
    color: "#666",
  },
  checkLabel: { display: "flex", alignItems: "center", cursor: "pointer" },
  btn: {
    width: "100%",
    padding: "10px",
    background: "#12111a",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontFamily: "inherit",
    fontWeight: 500,
    cursor: "pointer",
    letterSpacing: "0.02em",
    transition: "background 0.2s",
  },
  btnDisabled: { opacity: 0.65, cursor: "not-allowed" },
  btnGoogle: {
    width: "100%",
    padding: "9px",
    background: "transparent",
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    fontSize: "13px",
    fontFamily: "inherit",
    cursor: "pointer",
    color: "#444",
  },
};

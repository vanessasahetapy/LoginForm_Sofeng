// ============================================================
// src/pages/DashboardPage.tsx
// Halaman Dashboard — hanya bisa diakses setelah login
// ============================================================

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ---- Data dummy ----
const STATS = [
  { label: "Total Pengguna", value: "1.284", change: "+12%", up: true },
  { label: "Pendapatan",     value: "Rp 48jt", change: "+8%", up: true },
  { label: "Transaksi",      value: "342",     change: "+5%", up: true },
  { label: "Tiket Support",  value: "17",      change: "-3%", up: false },
];

const TRANSACTIONS = [
  { id: "#TRX-001", name: "Andi Saputra",     amount: "Rp 250.000", status: "Berhasil" },
  { id: "#TRX-002", name: "Siti Rahayu",      amount: "Rp 180.000", status: "Pending" },
  { id: "#TRX-003", name: "Budi Santoso",     amount: "Rp 520.000", status: "Berhasil" },
  { id: "#TRX-004", name: "Dewi Lestari",     amount: "Rp 95.000",  status: "Gagal" },
  { id: "#TRX-005", name: "Reza Firmansyah",  amount: "Rp 310.000", status: "Berhasil" },
];

const MENU = [
  { icon: "⬡", label: "Dashboard",   active: true },
  { icon: "◈", label: "Pengguna",    active: false },
  { icon: "◇", label: "Produk",      active: false },
  { icon: "◎", label: "Laporan",     active: false },
  { icon: "○", label: "Pengaturan",  active: false },
];

const STATUS_STYLE: Record<string, React.CSSProperties> = {
  Berhasil: { background: "#E1F5EE", color: "#0F6E56" },
  Pending:  { background: "#FAEEDA", color: "#854F0B" },
  Gagal:    { background: "#FCEBEB", color: "#A32D2D" },
};

// ---- Helper: inisial nama ----
function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

// ============================================================
// KOMPONEN
// ============================================================
export default function DashboardPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) return null;

  const now = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div style={s.shell}>

      {/* ── NAVBAR ── */}
      <header style={s.navbar}>
        <span style={s.navBrand}>Nama App</span>
        <nav style={s.navMenu}>
          {MENU.map((m) => (
            <button
              key={m.label}
              onClick={() => setActiveMenu(m.label)}
              style={{
                ...s.navItem,
                ...(activeMenu === m.label ? s.navItemActive : {}),
              }}
            >
              {m.label}
            </button>
          ))}
        </nav>
        <div style={s.navRight}>
          <div style={s.avatar}>{getInitials(user.name)}</div>
          <div>
            <div style={s.navName}>{user.name}</div>
            <div style={s.navRole}>{user.role}</div>
          </div>
          <button onClick={handleLogout} style={s.btnLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* ── KONTEN ── */}
      <div style={s.body}>

        {/* Sidebar */}
        <aside style={s.sidebar}>
          {MENU.map((m) => (
            <button
              key={m.label}
              onClick={() => setActiveMenu(m.label)}
              style={{
                ...s.sideItem,
                ...(activeMenu === m.label ? s.sideItemActive : {}),
              }}
            >
              <span style={{ fontSize: "14px" }}>{m.icon}</span>
              {m.label}
            </button>
          ))}
        </aside>

        {/* Main */}
        <main style={s.main}>

          {/* Judul */}
          <div style={s.pageHeader}>
            <div>
              <h2 style={s.pageTitle}>
                Selamat datang, {user.name.split(" ")[0]}! 👋
              </h2>
              <p style={s.pageDate}>{now}</p>
            </div>
            <button style={s.btnPrimary}>+ Tambah Data</button>
          </div>

          {/* Kartu Statistik */}
          <div style={s.statsGrid}>
            {STATS.map((stat) => (
              <div key={stat.label} style={s.statCard}>
                <div style={s.statLabel}>{stat.label}</div>
                <div style={s.statValue}>{stat.value}</div>
                <div
                  style={{
                    ...s.statChange,
                    color: stat.up ? "#0F6E56" : "#A32D2D",
                  }}
                >
                  {stat.up ? "▲" : "▼"} {stat.change} dari bulan lalu
                </div>
              </div>
            ))}
          </div>

          {/* Tabel Transaksi */}
          <div style={s.tableCard}>
            <div style={s.tableHeader}>
              <h3 style={s.tableTitle}>Transaksi Terbaru</h3>
              <button style={s.btnOutline}>Lihat semua</button>
            </div>
            <table style={s.table}>
              <thead>
                <tr>
                  {["ID", "Pelanggan", "Jumlah", "Status"].map((h) => (
                    <th key={h} style={s.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TRANSACTIONS.map((tx) => (
                  <tr key={tx.id} style={s.tr}>
                    <td style={s.td}><code style={s.code}>{tx.id}</code></td>
                    <td style={s.td}>{tx.name}</td>
                    <td style={s.td}>{tx.amount}</td>
                    <td style={s.td}>
                      <span
                        style={{
                          ...s.badge,
                          ...STATUS_STYLE[tx.status],
                        }}
                      >
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </main>
      </div>
    </div>
  );
}

// ---- Styles ----
const s: Record<string, React.CSSProperties> = {
  shell: { minHeight: "100vh", background: "#f4f2ef", fontFamily: "'DM Sans', sans-serif" },
  // Navbar
  navbar: {
    height: "56px",
    background: "#fff",
    borderBottom: "1px solid #ebebeb",
    display: "flex",
    alignItems: "center",
    padding: "0 1.5rem",
    gap: "1.5rem",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  navBrand: { fontFamily: "Georgia, serif", fontSize: "18px", color: "#12111a", marginRight: "0.5rem", flexShrink: 0 },
  navMenu: { display: "flex", gap: "4px", flex: 1 },
  navItem: {
    background: "none",
    border: "none",
    padding: "5px 12px",
    borderRadius: "6px",
    fontSize: "13px",
    color: "#666",
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "background 0.15s",
  },
  navItemActive: { background: "#f0ede8", color: "#12111a", fontWeight: 500 },
  navRight: { display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 },
  avatar: {
    width: "32px", height: "32px", borderRadius: "50%",
    background: "#534AB7", color: "#fff",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "12px", fontWeight: 500, flexShrink: 0,
  },
  navName: { fontSize: "13px", fontWeight: 500, color: "#12111a", lineHeight: 1.2 },
  navRole: { fontSize: "11px", color: "#888", textTransform: "capitalize" },
  btnLogout: {
    padding: "5px 12px", background: "transparent",
    border: "1px solid #e0e0e0", borderRadius: "6px",
    fontSize: "12px", cursor: "pointer", fontFamily: "inherit", color: "#666",
  },
  // Layout
  body: { display: "flex", minHeight: "calc(100vh - 56px)" },
  sidebar: {
    width: "180px", background: "#fff",
    borderRight: "1px solid #ebebeb",
    padding: "1rem 0", flexShrink: 0,
    display: "flex", flexDirection: "column", gap: "2px",
  },
  sideItem: {
    display: "flex", alignItems: "center", gap: "10px",
    padding: "8px 1.2rem",
    background: "none", border: "none",
    fontSize: "13px", color: "#666", cursor: "pointer",
    fontFamily: "inherit", textAlign: "left",
    transition: "background 0.15s",
  },
  sideItemActive: { background: "#f0ede8", color: "#12111a", fontWeight: 500 },
  main: { flex: 1, padding: "1.8rem 2rem", overflowY: "auto" },
  // Header
  pageHeader: {
    display: "flex", justifyContent: "space-between",
    alignItems: "flex-start", marginBottom: "1.5rem",
  },
  pageTitle: { fontSize: "20px", fontWeight: 500, color: "#12111a", marginBottom: "2px" },
  pageDate: { fontSize: "12px", color: "#999" },
  btnPrimary: {
    padding: "8px 16px", background: "#12111a", color: "#fff",
    border: "none", borderRadius: "8px", fontSize: "13px",
    cursor: "pointer", fontFamily: "inherit", fontWeight: 500,
  },
  // Stats
  statsGrid: {
    display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
    gap: "12px", marginBottom: "1.5rem",
  },
  statCard: {
    background: "#fff", borderRadius: "12px",
    padding: "1.1rem 1.2rem",
    border: "1px solid #ebebeb",
  },
  statLabel: { fontSize: "12px", color: "#888", marginBottom: "6px" },
  statValue: { fontSize: "22px", fontWeight: 500, color: "#12111a", marginBottom: "4px" },
  statChange: { fontSize: "11px" },
  // Table
  tableCard: {
    background: "#fff", borderRadius: "12px",
    border: "1px solid #ebebeb", overflow: "hidden",
  },
  tableHeader: {
    display: "flex", justifyContent: "space-between",
    alignItems: "center", padding: "1rem 1.2rem",
    borderBottom: "1px solid #ebebeb",
  },
  tableTitle: { fontSize: "14px", fontWeight: 500, color: "#12111a" },
  btnOutline: {
    padding: "5px 12px", background: "transparent",
    border: "1px solid #e0e0e0", borderRadius: "6px",
    fontSize: "12px", cursor: "pointer", fontFamily: "inherit", color: "#666",
  },
  table: { width: "100%", borderCollapse: "collapse" },
  th: {
    textAlign: "left", fontSize: "11px", fontWeight: 500,
    color: "#999", padding: "8px 1.2rem",
    textTransform: "uppercase", letterSpacing: "0.05em",
    borderBottom: "1px solid #f0f0f0",
  },
  tr: {},
  td: {
    padding: "10px 1.2rem", fontSize: "13px", color: "#333",
    borderBottom: "1px solid #f7f7f7",
  },
  code: { fontSize: "12px", color: "#888", fontFamily: "monospace" },
  badge: {
    display: "inline-block", fontSize: "11px",
    padding: "3px 10px", borderRadius: "20px", fontWeight: 500,
  },
};

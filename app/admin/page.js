
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function AdminPage() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    products: 0,
    sellers: 0,
    customers: 0,
    orders: 0,
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      const { data: { user: currentUser }, error } =
        await supabase.auth.getUser();

      if (error || !currentUser) {
        setMessage("Please log in to continue.");
        setLoading(false);
        return;
      }

      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("role, full_name, email")
          .eq("id", currentUser.id)
          .single();

      if (profileError || profile?.role !== "admin") {
        setMessage("Access denied. Administrators only.");
        setLoading(false);
        return;
      }

      setUser(profile);

      const [products, sellers, customers, orders] =
        await Promise.all([
          supabase.from("products").select("id", { count: "exact", head: true }),
          supabase.from("seller_profiles").select("id", { count: "exact", head: true }),
          supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "customer"),
          supabase.from("orders").select("id", { count: "exact", head: true }),
        ]);

      setStats({
        products: products.count ?? 0,
        sellers: sellers.count ?? 0,
        customers: customers.count ?? 0,
        orders: orders.count ?? 0,
      });

      setLoading(false);
    }

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#160d27] text-white flex items-center justify-center">
        Loading CraftLink Admin...
      </main>
    );
  }

  if (message) {
    return (
      <main className="min-h-screen bg-[#160d27] text-white flex items-center justify-center p-6">
        <p>{message}</p>
      </main>
    );
  }

  const cards = [
    { title: "Total Products", value: stats.products, icon: "🛋️" },
    { title: "Seller Accounts", value: stats.sellers, icon: "🏪" },
    { title: "Customers", value: stats.customers, icon: "👥" },
    { title: "Orders", value: stats.orders, icon: "📦" },
  ];

  return (
    <main className="min-h-screen bg-[#160d27] text-white p-6">
      <header className="flex flex-wrap justify-between items-center gap-4 mb-10">
        <div>
          <p className="text-yellow-400 text-sm tracking-widest">
            CRAFTLINK FURNISHINGS
          </p>
          <h1 className="text-3xl font-bold mt-2">Admin Dashboard</h1>
          <p className="text-gray-400 mt-2">
            Welcome, {user?.full_name || "Administrator"}
          </p>
        </div>

        <button
          onClick={async () => {
            await supabase.auth.signOut();
            window.location.href = "/auth";
          }}
          className="border border-yellow-500 text-yellow-400 px-5 py-2 rounded-lg"
        >
          Logout
        </button>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-[#261a39] border border-white/10 rounded-2xl p-6"
          >
            <p className="text-3xl">{card.icon}</p>
            <p className="text-gray-400 mt-4">{card.title}</p>
            <h2 className="text-3xl font-bold text-yellow-400 mt-2">
              {card.value}
            </h2>
          </div>
        ))}
      </section>

      <section className="mt-10 bg-[#261a39] rounded-2xl p-6">
        <h2 className="text-xl font-bold text-yellow-400">
          Marketplace Management
        </h2>
        <p className="text-gray-400 mt-3">
          Your administrator dashboard is active. Seller and product approval
          tools will be added next.
        </p>
      </section>
    </main>
  );
}

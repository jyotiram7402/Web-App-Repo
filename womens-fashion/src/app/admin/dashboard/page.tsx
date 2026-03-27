"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import {
  Package,
  FolderOpen,
  Star,
  AlertTriangle,
  Plus,
  ArrowRight,
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  in_stock: boolean;
  created_at: string;
  image_urls?: string[];
}

interface StatCard {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
  bg: string;
}

export default function AdminDashboardPage() {
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalCategories, setTotalCategories] = useState(0);
  const [featuredProducts, setFeaturedProducts] = useState(0);
  const [outOfStock, setOutOfStock] = useState(0);
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, categoriesRes, featuredRes, oosRes, recentRes] =
          await Promise.all([
            supabase
              .from("products")
              .select("*", { count: "exact", head: true }),
            supabase
              .from("categories")
              .select("*", { count: "exact", head: true }),
            supabase
              .from("products")
              .select("*", { count: "exact", head: true })
              .eq("featured", true),
            supabase
              .from("products")
              .select("*", { count: "exact", head: true })
              .eq("in_stock", false),
            supabase
              .from("products")
              .select("id, name, price, in_stock, created_at, image_urls")
              .order("created_at", { ascending: false })
              .limit(5),
          ]);

        setTotalProducts(productsRes.count ?? 0);
        setTotalCategories(categoriesRes.count ?? 0);
        setFeaturedProducts(featuredRes.count ?? 0);
        setOutOfStock(oosRes.count ?? 0);
        setRecentProducts(recentRes.data ?? []);
      } catch (err) {
        console.error("Failed to fetch dashboard stats:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const stats: StatCard[] = [
    {
      label: "Total Products",
      value: totalProducts,
      icon: Package,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Total Categories",
      value: totalCategories,
      icon: FolderOpen,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      label: "Featured Products",
      value: featuredProducts,
      icon: Star,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Out of Stock",
      value: outOfStock,
      icon: AlertTriangle,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-[#e91e63] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-3xl font-bold mt-1 text-gray-900">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bg}`}>
                  <Icon size={24} className={stat.color} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-4">
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#e91e63] text-white rounded-lg text-sm font-medium hover:bg-[#c2185b] transition-colors"
        >
          <Plus size={18} />
          Add Product
        </Link>
        <Link
          href="/admin/categories"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a1a2e] text-white rounded-lg text-sm font-medium hover:bg-[#16213e] transition-colors"
        >
          <Plus size={18} />
          Add Category
        </Link>
      </div>

      {/* Recent Products */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Products
          </h2>
          <Link
            href="/admin/products"
            className="text-sm text-[#e91e63] hover:underline flex items-center gap-1"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="divide-y divide-gray-100">
          {recentProducts.length === 0 ? (
            <p className="p-6 text-gray-500 text-sm">No products found.</p>
          ) : (
            recentProducts.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                  {product.image_urls && product.image_urls[0] ? (
                    <img
                      src={product.image_urls[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <Package size={20} />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {product.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    product.in_stock
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {product.in_stock ? "In Stock" : "Out of Stock"}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

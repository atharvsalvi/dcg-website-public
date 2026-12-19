// app/resources/page.tsx
"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Gem, Lock, X, Search, Star, Bookmark } from "lucide-react";

type Resource = {
  id: string;
  title: string;
  type: string;
  is_premium: boolean;
  resource_url?: string | null;
  storage_path?: string | null;
};

const getResourceDetails = (title: string, type: string) => {
  const upperTitle = title.toUpperCase();
  if (upperTitle.includes("CASE BOOK")) {
    return {
      image: "/images/DCG_case_book_free.png",
      description:
        "Premium frameworks, verified cases, and detailed solutions to ace your consulting interviews.",
      category: "Book",
    };
  }
  if (upperTitle.includes("INTERNSHIP PREPARATION BOOTCAMP")) {
    return {
      image: "/images/bootcamp_notion.png",
      description:
        "Intensive preparation guide with exact strategies and skills for top-tier consulting internships.",
      category: "Guide",
    };
  }
  if (upperTitle.includes("INCEPTIO WINNER DECK")) {
    return {
      image: "/images/Inceptio_bcg.png",
      description:
        "UrbanKart faces a profitability crisis driven by high burn, regulatory penalties, labor unrest, and inefficient operations, requiring a strategic turnaround.",
      category: "Case Studies",
    };
  }
  if (type.toUpperCase() === "PITCH DECK") {
    return { image: null, description: null, category: "Case Studies" };
  }
  return { image: null, description: null, category: type };
};

export default function ResourcesPage() {
  const [activeTab, setActiveTab] = useState<"free" | "premium" | "saved">(
    "free",
  );
  const [user, setUser] = useState<any>(null);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [hasPurchased, setHasPurchased] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const supabase = createClient();

  // New Features State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [savedResourceIds, setSavedResourceIds] = useState<string[]>([]);
  const FILTER_CATEGORIES = ["Books", "Videos", "Case Studies", "Guides"];

  // Resource State
  const [resources, setResources] = useState<Resource[]>([]);

  // Transaction State
  const [transactionId, setTransactionId] = useState("");
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    checkUserStatus();
    const saved = localStorage.getItem("saved_resources");
    if (saved) {
      try {
        setSavedResourceIds(JSON.parse(saved));
      } catch (e) {
        console.error("Error reading saved resources", e);
      }
    }
  }, []);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setSavedResourceIds((prev) => {
      const isSaved = prev.includes(id);
      const updated = isSaved
        ? prev.filter((rId) => rId !== id)
        : [...prev, id];
      localStorage.setItem("saved_resources", JSON.stringify(updated));
      return updated;
    });
  };

  const toggleFilter = (filter: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter],
    );
  };

  // Lock body scroll when payment modal is open
  useEffect(() => {
    if (isPaymentModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isPaymentModalOpen]);

  const checkUserStatus = async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (session?.user) {
      setUser(session.user);

      // 1. Fetch profile fields that indicate onboarding is complete
      const { data: profileData } = await supabase
        .from("profiles")
        .select("college_name, department, phone")
        .eq("id", session.user.id)
        .single();

      if (profileData && profileData.college_name) {
        setIsOnboarded(true);
      } else {
        setIsOnboarded(false);
      }

      // 2. Check for approved or pending transactions
      const { data: txData } = await supabase
        .from("transactions")
        .select("status")
        .eq("user_id", session.user.id)
        .in("status", ["approved", "pending"])
        .order("created_at", { ascending: false })
        .limit(1)
        .single();

      if (txData) {
        if (txData.status === "approved") {
          setHasPurchased(true);
        } else if (txData.status === "pending") {
          setSubmitStatus("success");
        }
      }
    }

    // 3. Fetch resources from the database for all users
    const { data: resourceData } = await supabase
      .from("dcg_resources")
      .select("*")
      .order("created_at", { ascending: true });

    if (resourceData) {
      setResources(resourceData);
    }

    setIsLoading(false);
  };

  const submitTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("submitting");
    setErrorMessage("");

    if (!transactionId.trim()) {
      setErrorMessage("Transaction ID is required");
      setSubmitStatus("error");
      return;
    }

    if (!user || !user.id) {
      setErrorMessage(
        "Authentication error: User session lost. Please refresh the page.",
      );
      setSubmitStatus("error");
      return;
    }

    const { data, error } = await supabase
      .from("transactions")
      .insert({
        tx_id: transactionId.trim(),
      })
      .select()
      .single();

    if (error) {
      console.error("Message:", error.message);
      console.error("Details:", error.details);
      console.error("Hint:", error.hint);
      console.error("Code:", error.code);

      if (error.code === "23505") {
        setErrorMessage("This Transaction ID has already been submitted.");
      } else if (error.code === "42501") {
        setErrorMessage(
          "RLS Policy Error: You do not have permission to insert this record.",
        );
      } else {
        setErrorMessage(`Database Error: ${error.message}`);
      }
      setSubmitStatus("error");
    } else {
      setSubmitStatus("success");
      setTransactionId("");
      setHasPurchased(false);
      setIsPaymentModalOpen(false);
    }
  };

  const handleResourceAccess = async (resource: Resource) => {
    if (resource.resource_url) {
      window.open(resource.resource_url, "_blank");
      return;
    }

    if (resource.storage_path) {
      const { data, error } = await supabase.storage
        .from("Resources")
        .createSignedUrl(resource.storage_path, 60);

      if (error) {
        alert(`Access Denied: ${error.message}`);
        return;
      }

      if (data?.signedUrl) {
        window.open(data.signedUrl, "_blank");
      }
    }
  };

  const filteredResources = resources.filter((r) => {
    // 1. Tab Filter
    let matchesTab = false;
    if (activeTab === "free") matchesTab = !r.is_premium;
    else if (activeTab === "premium") matchesTab = r.is_premium;
    else if (activeTab === "saved")
      matchesTab = savedResourceIds.includes(r.id);

    // 2. Search Filter
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      !searchLower ||
      r.title.toLowerCase().includes(searchLower) ||
      (r.type && r.type.toLowerCase().includes(searchLower));

    // 3. Category Filter
    const details = getResourceDetails(r.title, r.type);
    const catLower = (details.category || "").toLowerCase();

    const matchesFilter =
      selectedFilters.length === 0 ||
      selectedFilters.some((f) => {
        const filterLower = f.toLowerCase();
        // map filter names to possible data categories
        if (filterLower === "books" && catLower.includes("book")) return true;
        if (filterLower === "videos" && catLower.includes("video")) return true;
        if (
          filterLower === "case studies" &&
          (catLower.includes("case") || catLower.includes("study"))
        )
          return true;
        if (filterLower === "guides" && catLower.includes("guide")) return true;
        return catLower.includes(filterLower);
      });

    return matchesTab && matchesSearch && matchesFilter;
  });

  const getCategoryCount = (cat: string) => {
    return resources.filter((r) => {
      let matchesTab = false;
      if (activeTab === "free") matchesTab = !r.is_premium;
      else if (activeTab === "premium") matchesTab = r.is_premium;
      else if (activeTab === "saved")
        matchesTab = savedResourceIds.includes(r.id);

      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        !searchLower ||
        r.title.toLowerCase().includes(searchLower) ||
        (r.type && r.type.toLowerCase().includes(searchLower));

      if (!matchesTab || !matchesSearch) return false;

      const details = getResourceDetails(r.title, r.type);
      const catLower = (details.category || "").toLowerCase();
      const filterLower = cat.toLowerCase();

      if (filterLower === "books" && catLower.includes("book")) return true;
      if (filterLower === "videos" && catLower.includes("video")) return true;
      if (
        filterLower === "case studies" &&
        (catLower.includes("case") || catLower.includes("study"))
      )
        return true;
      if (filterLower === "guides" && catLower.includes("guide")) return true;
      return catLower.includes(filterLower);
    }).length;
  };

  // Determines which overlay gate to show based on auth, onboarding, and purchase state
  const renderGateOverlay = () => {
    if (isLoading) return null;

    if (!user) {
      return (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md rounded-2xl border border-[#4f4f4f]/50 p-6 text-center">
          <h3 className="text-3xl font-bold text-white mb-3">
            Authentication Required
          </h3>
          <p className="text-[#EDCBA8]/60 mb-8 max-w-md">
            You must be logged in to access DCG resources.
          </p>
          <Link
            href="/auth/login?redirect=/resources"
            className="px-8 py-3 bg-[#EDCBA8] text-black rounded-xl font-bold hover:bg-[#EDCBA8]/90 transition-all shadow-[0_0_15px_rgba(237,203,168,0.2)] hover:shadow-[0_0_20px_rgba(237,203,168,0.4)]"
          >
            Log In or Sign Up
          </Link>
        </div>
      );
    }

    if (activeTab === "premium") {
      if (!isOnboarded) {
        return (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md rounded-2xl border border-[#4f4f4f]/50 p-6 text-center">
            <h3 className="text-3xl font-bold text-white mb-3">
              Complete Your Profile
            </h3>
            <p className="text-[#EDCBA8]/60 mb-8 max-w-md">
              Premium resources require a completed onboarding profile.
            </p>
            <Link
              href="/onboarding?redirect=/resources"
              className="px-8 py-3 bg-[#EDCBA8] text-black rounded-xl font-bold hover:bg-[#EDCBA8]/90 transition-all shadow-[0_0_15px_rgba(237,203,168,0.2)] hover:shadow-[0_0_20px_rgba(237,203,168,0.4)]"
            >
              Go to Onboarding Form
            </Link>
          </div>
        );
      }
    }

    return null; // All conditions met, no gate required
  };

  const isGated = !user || (activeTab === "premium" && !isOnboarded);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#EDCBA8] selection:text-black font-sans">
      <main className="max-w-6xl mx-auto px-6 pt-32 pb-16">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#EDCBA8] mb-4 tracking-tight">
            DCG Resource Hub
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Access free consulting guides or unlock our premium pitch decks
            verified by industry experts.
          </p>
        </header>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-lg">
            <button
              onClick={() => setActiveTab("free")}
              className={cn(
                "flex items-center justify-center rounded-full font-semibold transition-all duration-500 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] overflow-hidden",
                activeTab === "free"
                  ? "bg-[#0F2E25] text-white px-6 py-2.5 shadow-[0_0_15px_rgba(58,66,55,0.4)]"
                  : "bg-transparent text-white/60 hover:text-white hover:bg-white/10 w-11 h-11",
              )}
            >
              <BookOpen className="w-5 h-5 flex-shrink-0" />
              <div
                className={cn(
                  "overflow-hidden transition-all duration-500 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] whitespace-nowrap",
                  activeTab === "free"
                    ? "max-w-xs ml-2.5 opacity-100"
                    : "max-w-0 ml-0 opacity-0",
                )}
              >
                Free Resources
              </div>
            </button>
            <button
              onClick={() => setActiveTab("premium")}
              className={cn(
                "flex items-center justify-center rounded-full font-semibold transition-all duration-500 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] overflow-hidden",
                activeTab === "premium"
                  ? "bg-[#0F2E25] text-white px-6 py-2.5 shadow-[0_0_15px_rgba(58,66,55,0.4)]"
                  : "bg-transparent text-white/60 hover:text-white hover:bg-white/10 w-11 h-11",
              )}
            >
              <Gem className="w-5 h-5 flex-shrink-0" />
              <div
                className={cn(
                  "overflow-hidden transition-all duration-500 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] whitespace-nowrap",
                  activeTab === "premium"
                    ? "max-w-xs ml-2.5 opacity-100"
                    : "max-w-0 ml-0 opacity-0",
                )}
              >
                Premium Resources
              </div>
            </button>
            <button
              onClick={() => setActiveTab("saved")}
              className={cn(
                "flex items-center justify-center rounded-full font-semibold transition-all duration-500 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] overflow-hidden",
                activeTab === "saved"
                  ? "bg-[#3A4237] text-white px-6 py-2.5 shadow-[0_0_15px_rgba(58,66,55,0.4)]"
                  : "bg-transparent text-white/60 hover:text-white hover:bg-white/10 w-11 h-11",
              )}
            >
              <Bookmark className="w-5 h-5 flex-shrink-0" />
              <div
                className={cn(
                  "overflow-hidden transition-all duration-500 [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] whitespace-nowrap",
                  activeTab === "saved"
                    ? "max-w-xs ml-2.5 opacity-100"
                    : "max-w-0 ml-0 opacity-0",
                )}
              >
                Saved
              </div>
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between bg-[#1a1a1a]/50 p-4 rounded-2xl border border-[#4f4f4f]/30">
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 w-5 h-5" />
            <input
              type="text"
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-2.5 bg-black border border-[#4f4f4f]/50 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-[#EDCBA8]/50 transition-colors"
            />
            <button
              onClick={() =>
                setActiveTab(activeTab === "saved" ? "free" : "saved")
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 mt-px text-white/40 hover:text-[#EDCBA8] transition-colors"
              title="View saved resources"
            >
              <Bookmark className="w-5 h-5" />
            </button>
          </div>

          <div className="flex overflow-x-auto flex-nowrap md:flex-wrap gap-2 items-center justify-start md:justify-end w-full pb-2 md:pb-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {FILTER_CATEGORIES.map((cat) => {
              const count = getCategoryCount(cat);
              return (
                <button
                  key={cat}
                  onClick={() => toggleFilter(cat)}
                  className={cn(
                    "group shrink-0 flex items-center justify-center px-4 py-2 rounded-xl text-sm font-semibold transition-all border overflow-hidden",
                    selectedFilters.includes(cat)
                      ? "bg-[#EDCBA8] text-black border-[#EDCBA8] shadow-[0_0_10px_rgba(237,203,168,0.3)]"
                      : "bg-black text-white/60 border-[#4f4f4f]/50 hover:border-[#EDCBA8]/50 hover:text-white",
                  )}
                >
                  <span>{cat}</span>
                  <div className="grid grid-cols-[0fr] group-hover:grid-cols-[1fr] transition-[grid-template-columns] duration-300 ease-out">
                    <div className="overflow-hidden flex items-center">
                      <span
                        className={cn(
                          "ml-2 text-xs px-1.5 py-0.5 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 [transition-delay:50ms]",
                          selectedFilters.includes(cat)
                            ? "bg-black/20 text-black/80"
                            : "bg-white/10 text-white/80",
                        )}
                      >
                        {count}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        {/* Resource Container with Gating Logic */}
        <div className="relative min-h-[500px]">
          {!isLoading && renderGateOverlay()}

          {/* Premium Global Unlock Banner — shown BEFORE cards when not purchased */}
          {activeTab === "premium" &&
            !hasPurchased &&
            submitStatus !== "success" && (
              <div className="mb-12 bg-gradient-to-br from-[#131313] to-[#131313] rounded-3xl p-8 md:p-12 shadow-[0_0_40px_rgba(237,203,168,0.05)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#EDCBA8]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-white mb-4">
                      Unlock the Entire{" "}
                      <span className="text-[#EDCBA8]">Premium Library</span>
                    </h3>
                    <p className="text-white/50 mb-6 text-md">
                      Get lifetime access to our complete collection of verified
                      resources designed to accelerate your consulting career.
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                      {[
                        "Lifetime access to all premium resources",
                        "Exclusive consulting playbooks",
                        "Case study libraries",
                        "Video masterclasses",
                      ].map((benefit, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <div className="w-5 h-5 rounded-full bg-[#EDCBA8]/20 flex items-center justify-center flex-shrink-0">
                            <div className="w-2 h-2 rounded-full bg-emerald-500" />
                          </div>
                          <span className="text-white/80 text-lg font-medium">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-black/50 p-6 rounded-2xl border border-[#4f4f4f]/50 min-w-[280px] text-center backdrop-blur-sm">
                    <div className="text-white text-sm mb-2 font-medium uppercase tracking-wider">
                      One-Time Payment
                    </div>
                    <div className="text-5xl font-bold text-emerald-500 mb-6">
                      ₹199
                    </div>
                    <button
                      onClick={() => setIsPaymentModalOpen(true)}
                      className="w-full py-3 bg-[#EDCBA8] text-black rounded-full hover:bg-emerald-500 font-bold transition-all text-lg"
                    >
                      Unlock Premium Library
                    </button>
                    <p className="text-xs text-white/40 mt-4">
                      Secure UPI Payment
                    </p>
                  </div>
                </div>
              </div>
            )}

          {/* Card Grid - ONLY render cards if the gate is NOT active */}
          {!isGated && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500 opacity-100 blur-none">
              {filteredResources.map((resource) => {
                const details = getResourceDetails(
                  resource.title,
                  resource.type,
                );
                const isLockedPremium =
                  resource.is_premium &&
                  !hasPurchased &&
                  submitStatus !== "success";

                return (
                  <div
                    key={resource.id}
                    className="bg-[#111] p-6 rounded-2xl border border-[#4f4f4f]/50 flex flex-col hover:border-[#EDCBA8]/40 transition-colors group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#EDCBA8]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                    <button
                      onClick={(e) => toggleBookmark(resource.id, e)}
                      className="absolute top-4 right-4 z-20 p-2.5 bg-black/60 backdrop-blur-md rounded-full text-white/60 hover:text-yellow-400 hover:bg-black/80 transition-all border border-[#4f4f4f]/50 hover:border-yellow-400/50"
                    >
                      <Star
                        className={cn(
                          "w-4 h-4 transition-all",
                          savedResourceIds.includes(resource.id)
                            ? "fill-yellow-400 text-yellow-400"
                            : "",
                        )}
                      />
                    </button>

                    <div className="relative z-10 flex-grow flex flex-col">
                      {/* Thumbnail: always shown for locked premium; shown when available otherwise */}
                      {(details.image || isLockedPremium) && (
                        <div className="w-full h-44 relative mb-4 rounded-xl overflow-hidden border border-[#4f4f4f]/50 flex-shrink-0 bg-[#0a0a0a]">
                          {details.image ? (
                            <Image
                              src={details.image}
                              alt={`${resource.title} thumbnail`}
                              fill
                              className={cn(
                                "object-cover transition-transform duration-500 group-hover:scale-105",
                                isLockedPremium
                                  ? "blur-md brightness-50 grayscale-[50%]"
                                  : "",
                              )}
                            />
                          ) : (
                            <div className="absolute inset-0 bg-gradient-to-br from-[#1c1c1c] via-[#111] to-black" />
                          )}
                          {isLockedPremium && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-[2px] gap-2">
                              <div className="bg-black/80 p-3.5 rounded-full border border-[#EDCBA8]/30 shadow-[0_0_25px_rgba(237,203,168,0.15)]">
                                <Lock className="w-7 h-7 text-[#EDCBA8]" />
                              </div>
                              <span className="text-[#EDCBA8]/60 text-xs font-semibold tracking-widest uppercase mt-1">
                                Premium
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      <h3 className="text-xl font-bold text-white mb-2 pr-10">
                        {resource.title}
                      </h3>

                      {details.description ? (
                        <div className="text-sm text-white/60 mb-4 leading-relaxed line-clamp-2">
                          {details.description}
                        </div>
                      ) : (
                        <div className="flex-grow"></div>
                      )}

                      <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                        <span className="px-3 py-1 text-xs font-semibold tracking-wider uppercase text-black bg-[#EDCBA8] rounded-md">
                          {details.category}
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10 mt-auto">
                      {isLockedPremium ? (
                        <button className="w-full py-3 bg-[#3A4237] text-white rounded-xl hover:bg-[#3A4237]/50 border border-[#4f4f4f] font-semibold transition-all text-sm">
                          Preview
                        </button>
                      ) : resource.is_premium &&
                        submitStatus === "success" &&
                        !hasPurchased ? (
                        <div className="w-full py-3 text-center border border-[#4f4f4f]/50 bg-black/40 rounded-xl">
                          <p className="text-sm text-[#EDCBA8] font-semibold">
                            Verification Pending
                          </p>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleResourceAccess(resource)}
                          className={cn(
                            "w-full py-3 rounded-xl font-bold transition-all",
                            resource.is_premium
                              ? "bg-[#EDCBA8] text-black hover:bg-[#EDCBA8]/90 shadow-[0_0_15px_rgba(237,203,168,0.2)] hover:shadow-[0_0_20px_rgba(237,203,168,0.4)]"
                              : "bg-[#0F2E25] text-white hover:bg-[#0F2E25]/20 border border-transparent hover:border-[#EDCBA8]/30",
                          )}
                        >
                          {resource.is_premium
                            ? "Access Resource"
                            : "Access Free"}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Active Premium Member Banner */}
          {activeTab === "premium" && hasPurchased && (
            <div className="mt-12 bg-gradient-to-r from-[#3A4237]/40 to-transparent border-l-4 border-[#EDCBA8] p-6 rounded-r-2xl flex items-center justify-between">
              <div>
                <h4 className="text-xl font-bold text-white flex items-center gap-3">
                  <Gem className="text-[#EDCBA8] w-6 h-6" /> Premium Member
                </h4>
                <p className="text-white/60 mt-1">
                  You have lifetime access to all premium resources.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Payment Modal */}
        {isPaymentModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsPaymentModalOpen(false)}
            ></div>
            <div className="relative z-10 w-full max-w-md bg-[#111] border border-[#4f4f4f]/50 rounded-2xl p-8 shadow-2xl">
              <button
                onClick={() => setIsPaymentModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-white/40 hover:text-white hover:bg-white/10 rounded-full transition-all"
                aria-label="Close form"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-3xl font-bold text-white mb-2 text-center">
                Unlock Premium
              </h2>
              <p className="text-[#EDCBA8]/60 mb-8 text-sm leading-relaxed text-center">
                Scan the QR code to complete your payment, then enter the
                transaction ID below for administrator verification.
              </p>

              <div className="flex justify-center mb-8 bg-black/50 p-4 rounded-xl border border-[#4f4f4f]/50">
                <div className="w-48 h-48 bg-[#1a1a1a] flex items-center justify-center text-[#EDCBA8]/40 border border-dashed border-[#EDCBA8]/20 rounded-lg">
                  <img
                    src="/QR.webp"
                    alt="Payment QR Code"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="relative flex items-center py-2 mb-6">
                <div className="flex-grow border-t border-[#4f4f4f]/50"></div>
                <span className="flex-shrink-0 mx-4 text-xs text-white/40 uppercase tracking-widest font-semibold">
                  or
                </span>
                <div className="flex-grow border-t border-[#4f4f4f]/50"></div>
              </div>

              <form onSubmit={submitTransaction}>
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[#EDCBA8]/80 mb-2">
                    Transaction / UPI ID
                  </label>
                  <input
                    type="text"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="e.g. 123456789012"
                    className="w-full px-4 py-3 bg-black border border-[#4f4f4f] rounded-xl focus:ring-1 focus:ring-[#EDCBA8] focus:border-[#EDCBA8] text-white placeholder:text-gray-600 outline-none transition-all"
                    required
                  />
                </div>

                {submitStatus === "error" && (
                  <p className="text-red-400 text-sm mb-4 bg-red-400/10 p-3 rounded-lg border border-red-400/20">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitStatus === "submitting"}
                  className="w-full py-3 bg-[#EDCBA8] text-black rounded-xl hover:bg-[#EDCBA8]/90 font-bold disabled:opacity-50 transition-all shadow-lg"
                >
                  {submitStatus === "submitting"
                    ? "Submitting securely..."
                    : "Submit"}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

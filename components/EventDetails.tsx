"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Share2,
  Trophy,
  CheckCircle2,
  Mail,
  Phone,
  ArrowRight,
  ArrowLeft,
  Lock,
  Play,
  Upload,
  FileText,
  AlertCircle,
  Trash2,
  Loader2,
} from "lucide-react";
import { Merriweather } from "next/font/google";

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["700"],
});

type Props = {
  event: any;
  user: any;
  profile: any;
  isRegistered: boolean;
  registration?: any;
  teamCode?: string;
};

export default function EventDetails({
  event,
  user: initialUser,
  profile: initialProfile,
  isRegistered: initialIsRegistered,
  registration: initialRegistration,
  teamCode: initialTeamCode,
}: Props) {
  // --- CLIENT-SIDE FETCHING ---
  const [user, setUser] = useState(initialUser);
  const [profile, setProfile] = useState(initialProfile);
  const [isRegistered, setIsRegistered] = useState(initialIsRegistered);
  const [registration, setRegistration] = useState(initialRegistration);
  const [teamCode, setTeamCode] = useState(initialTeamCode);
  const [isLeader, setIsLeader] = useState(false);
  const [isLoadingUser, setIsLoadingUser] = useState(!initialUser); // If no initial user, we are loading

  useEffect(() => {
    // If we already have user data (e.g. from server in future), skip
    if (initialUser) return;

    const fetchData = async () => {
      setIsLoadingUser(true);
      const supabase = createClient();
      try {
        const {
          data: { user: fetchedUser },
        } = await supabase.auth.getUser();
        setUser(fetchedUser);

        if (fetchedUser) {
          // Fetch Profile, direct Registration, AND Team Membership in parallel
          const [profileResult, registrationResult, teamMemberResult] =
            await Promise.all([
              supabase
                .from("profiles")
                .select("*")
                .eq("id", fetchedUser.id)
                .single(),
              supabase
                .from("registrations")
                .select("*")
                .eq("event_id", event.id)
                .eq("user_id", fetchedUser.id)
                .maybeSingle(),
              // Check if they joined an existing team for this specific event
              supabase
                .from("team_members")
                .select(
                  "team_id, role, teams!inner(event_id, team_code, round2_qualified, leader_user_id)",
                )
                .eq("user_id", fetchedUser.id)
                .eq("teams.event_id", event.id)
                .maybeSingle(),
            ]);

          const fetchedProfile = profileResult.data;
          let fetchedRegistration = registrationResult.data;
          const teamMemberData = teamMemberResult.data as any;

          // Crucial Logic: User is registered if they have a direct registration OR they are a team member
          const userIsRegistered = !!fetchedRegistration || !!teamMemberData;
          setIsRegistered(userIsRegistered);
          setProfile(fetchedProfile);

          // NEW LOGIC: Fetch team-wide submission URL manually by checking Storage directly
          let teamSubmissionUrl = null;
          let tombstoneFound = false;
          const resolvedTeamId =
            teamMemberData?.team_id || fetchedRegistration?.team_id;
          const folderId = resolvedTeamId || fetchedUser.id;

          try {
            // Storage is the source of truth and bypasses DB RLS limitations
            const folderPath = `${event.id}/${folderId}`;
            const { data: files } = await supabase.storage
              .from("presentations")
              .list(folderPath);

            if (files && files.length > 0) {
              // Filter out standard empty folder placeholders
              const validFiles = files.filter(
                (f) =>
                  f.name !== ".emptyFolderPlaceholder" &&
                  f.name !== ".DS_Store" &&
                  f.id,
              );
              if (validFiles.length > 0) {
                // Sort by newest
                validFiles.sort(
                  (a, b) =>
                    new Date(b.created_at).getTime() -
                    new Date(a.created_at).getTime(),
                );
                const newestFile = validFiles[0];

                // If the newest action was a deletion, treat as null
                if (newestFile.name.includes("deleted_tombstone")) {
                  teamSubmissionUrl = null;
                  tombstoneFound = true;
                } else {
                  const {
                    data: { publicUrl },
                  } = supabase.storage
                    .from("presentations")
                    .getPublicUrl(`${folderPath}/${newestFile.name}`);
                  teamSubmissionUrl = publicUrl;
                }
              }
            }
          } catch (err) {
            console.error("Storage list error:", err);
          }

          // Fallback to DB if storage logic misses due to bucket anomalies (ONLY if we didn't explicitly find a tombstone)
          if (!teamSubmissionUrl && !tombstoneFound && resolvedTeamId) {
            const { data: teamRegData } = await supabase
              .from("registrations")
              .select("submission_url")
              .eq("event_id", event.id)
              .eq("team_id", resolvedTeamId)
              .not("submission_url", "is", null)
              .limit(1)
              .maybeSingle();

            if (teamRegData?.submission_url)
              teamSubmissionUrl = teamRegData.submission_url;
          }

          let leaderStatus = false;

          // Resolve team details
          if (teamMemberData && teamMemberData.teams) {
            setTeamCode(teamMemberData.teams.team_code);
            leaderStatus =
              teamMemberData.role === "leader" ||
              teamMemberData.teams.leader_user_id === fetchedUser.id;
            if (!fetchedRegistration) {
              fetchedRegistration = {
                team_id: teamMemberData.team_id,
                round2_qualified: teamMemberData.teams.round2_qualified,
                submission_url: teamSubmissionUrl || null,
              };
            } else {
              fetchedRegistration.round2_qualified =
                teamMemberData.teams.round2_qualified;
              if (teamSubmissionUrl)
                fetchedRegistration.submission_url = teamSubmissionUrl;
              else if (tombstoneFound)
                fetchedRegistration.submission_url = null;
            }
          } else if (fetchedRegistration?.team_id) {
            // Fallback for team creators that might have bypassed team_members (safety check)
            const { data: team } = await supabase
              .from("teams")
              .select("team_code, round2_qualified, leader_user_id")
              .eq("id", fetchedRegistration.team_id)
              .single();

            if (team) {
              setTeamCode(team.team_code);
              fetchedRegistration.round2_qualified = team.round2_qualified;
              if (teamSubmissionUrl)
                fetchedRegistration.submission_url = teamSubmissionUrl;
              else if (tombstoneFound)
                fetchedRegistration.submission_url = null;
              leaderStatus = team.leader_user_id === fetchedUser.id;
            } else {
              leaderStatus = true;
            }
          } else if (fetchedRegistration) {
            if (teamSubmissionUrl)
              fetchedRegistration.submission_url = teamSubmissionUrl;
            else if (tombstoneFound) fetchedRegistration.submission_url = null;
            leaderStatus = true; // Individual participants are effectively their own leaders
          }

          setIsLeader(leaderStatus);
          setRegistration(fetchedRegistration);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setIsLoadingUser(false);
      }
    };

    fetchData();
  }, [initialUser, event.id]);

  // --- DEBUG LOGS ---
  console.log("[DEBUG] EventDetails State:", {
    isRegistered,
    isLoadingUser,
    userId: user?.id,
  });
  // -------------------
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("about");
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleRegister = () => {
    if (isLoadingUser || isRegistered) return; // Prevent action while loading or if registered

    // 1. Not Logged In
    if (!user) {
      localStorage.setItem("postLoginRedirect", `/events/${event.id}/register`);
      router.push("/login");
      return;
    }

    // 2. Profile Incomplete
    const isProfileComplete =
      profile && profile.full_name && profile.phone && profile.college_name;

    if (!isProfileComplete) {
      localStorage.setItem("postLoginRedirect", `/events/${event.id}/register`);
      router.push("/onboarding");
      return;
    }

    // 3. Register
    router.push(`/events/${event.id}/register`);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert("File is too large. Max 10MB.");
      return;
    }
    setSelectedFile(file);
    e.target.value = "";
  };

  const handleUploadSubmission = async () => {
    if (!selectedFile) return;

    // ── Deadline guard — Round 1 PPT uses round1_end_datetime ──
    const _round2End = event.round1_end_datetime
      ? new Date(event.round1_end_datetime)
      : null;
    const _pptDeadlinePassed =
      (_round2End && new Date() > _round2End) ||
      event.current_round === "Round 3" ||
      event.current_round === "Ended";
    if (_pptDeadlinePassed) {
      alert("Submission deadline has passed. No further uploads are allowed.");
      return;
    }

    setUploading(true);
    try {
      const supabase = createClient();
      const folderId = registration?.team_id || user.id;
      const fileName = `${event.id}/${folderId}/${selectedFile.name}`;

      const { error: uploadError } = await supabase.storage
        .from("presentations")
        .upload(fileName, selectedFile, {
          upsert: true,
        });

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("presentations").getPublicUrl(fileName);

      // Update ALL registrations for this team if team exists
      // Ensure the uploading user's registration is explicitly upserted to guarantee the UI syncs for them
      const { data: userReg } = await supabase
        .from("registrations")
        .select("id")
        .eq("event_id", event.id)
        .eq("user_id", user.id)
        .maybeSingle();
      if (userReg) {
        await supabase
          .from("registrations")
          .update({ submission_url: publicUrl })
          .eq("id", userReg.id);
      } else {
        await supabase.from("registrations").insert({
          user_id: user.id,
          event_id: event.id,
          team_id: registration?.team_id || null,
          submission_url: publicUrl,
        });
      }

      // Try updating all team members
      let updateQuery = supabase
        .from("registrations")
        .update({ submission_url: publicUrl })
        .eq("event_id", event.id);
      if (registration?.team_id) {
        updateQuery = updateQuery.eq("team_id", registration.team_id);
      } else {
        updateQuery = updateQuery.eq("user_id", user.id);
      }

      await updateQuery;

      alert("Presentation uploaded successfully!");

      setRegistration((prev: any) => ({ ...prev, submission_url: publicUrl }));
      setSelectedFile(null);
    } catch (err: any) {
      console.error("Upload failed", err);
      alert(`Upload failed: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteSubmission = async () => {
    if (!isLeader) {
      alert("Only the team leader can delete the submission.");
      return;
    }

    // ── Deadline guard — Round 1 PPT uses round1_end_datetime ──
    const _round2End = event.round1_end_datetime
      ? new Date(event.round1_end_datetime)
      : null;
    const _pptDeadlinePassed =
      (_round2End && new Date() > _round2End) ||
      event.current_round === "Round 3" ||
      event.current_round === "Ended";
    if (_pptDeadlinePassed) {
      alert("Submission deadline has passed. Deletions are no longer allowed.");
      return;
    }

    if (
      !confirm(
        "Are you sure you want to delete your submission? This action cannot be undone.",
      )
    )
      return;

    setUploading(true);
    try {
      const supabase = createClient();

      const folderId = registration?.team_id || user.id;
      const folderPath = `${event.id}/${folderId}`;

      const { data: files, error: listError } = await supabase.storage
        .from("presentations")
        .list(folderPath);

      if (listError) {
        console.error("Error listing files:", listError);
      } else if (files && files.length > 0) {
        const filesToRemove = files.map((f) => `${folderPath}/${f.name}`);
        await supabase.storage.from("presentations").remove(filesToRemove);
      }

      // ── NEW LOGIC: Upload a Tombstone to bypass Storage DELETE RLS restrictions ──
      // If the bucket doesn't permit '.remove()' for this user, we can still use '.upload()' (upsert) to signal deletion.
      try {
        const tombstoneBlob = new Blob(["deleted"], {
          type: "application/pdf",
        });
        const tombstoneFile = new File(
          [tombstoneBlob],
          "deleted_tombstone.pdf",
          { type: "application/pdf" },
        );
        await supabase.storage
          .from("presentations")
          .upload(`${folderPath}/deleted_tombstone.pdf`, tombstoneFile, {
            upsert: true,
          });
      } catch (e) {
        console.error("Could not upload tombstone file:", e);
      }

      // Nullify the submission URL for the entire team in the database as a fallback
      let updateQuery = supabase
        .from("registrations")
        .update({ submission_url: null })
        .eq("event_id", event.id);
      if (registration?.team_id) {
        updateQuery = updateQuery.eq("team_id", registration.team_id);
      } else {
        updateQuery = updateQuery.eq("user_id", user.id);
      }

      // Attempt team-wide update, though RLS may restrict leaders from updating other members' rows.
      // If restricted, the physical file removal prevents access anyways.
      await updateQuery;

      setRegistration((prev: any) => ({ ...prev, submission_url: null }));
      alert("Submission deleted successfully.");
    } catch (error: any) {
      console.error("Delete error:", error);
      alert(error.message || "Failed to delete submission");
    } finally {
      setUploading(false);
    }
  };

  const now = new Date();

  const eventName = String(event?.name || "").toLowerCase();
  const eventId = String(event?.id || "").toLowerCase();
  const isSpecterEvent =
    eventName.includes("specter") ||
    eventName.includes("spector") ||
    eventId === "specter" ||
    eventId === "spector";

  /* --- ROUND LOGIC HELPERS --- */
  const round0End = event.round0_end_datetime
    ? new Date(event.round0_end_datetime)
    : null;
  const round1End = event.round1_end_datetime
    ? new Date(event.round1_end_datetime)
    : null;
  const round2End = event.round2_end_datetime
    ? new Date(event.round2_end_datetime)
    : null;
  const round3End = event.round3_end_datetime
    ? new Date(event.round3_end_datetime)
    : null;

  const isRound0Ended =
    (round0End && now > round0End) ||
    ["Round 1", "Round 2", "Round 3", "Ended"].includes(event.current_round);
  const isRound1Ended =
    (round1End && now > round1End) ||
    ["Round 2", "Round 3", "Ended"].includes(event.current_round);
  const isRound2Ended =
    (round2End && now > round2End) ||
    ["Round 3", "Ended"].includes(event.current_round);
  const isRound3Ended =
    (round3End && now > round3End) || event.current_round === "Ended";

  const isNexusEvent =
    event?.name?.toLowerCase().includes("nexus") ||
    event?.id === "72f6b954-f185-4277-a560-c2bf2800e3b0";

  // Both Registration and PPT submission deadlines are tied to Round 1 End
  const isRegistrationEnded = isRound1Ended;
  const isPPTDeadlinePassed = isRound1Ended;
  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans selection:bg-white/20">
      {/* 0. NAVIGATION */}
      <nav className="fixed top-6 left-0 right-0 z-50 flex items-center justify-center px-4">
        <div className="w-full max-w-5xl rounded-full border border-[#4f4f4f]/50 bg-black/60 backdrop-blur-md px-6 py-2.5 flex justify-between items-center shadow-2xl">
          <Link
            href="/"
            className="relative z-20 mr-4 flex items-center space-x-2 sm:space-x-3 px-2 py-1 text-sm font-normal text-white shrink-0"
          >
            <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-[#EDCBA8] flex items-center justify-center overflow-hidden shrink-0">
              <Image
                src="/images/icon.png"
                alt="DCG Logo"
                width={60}
                height={60}
                className="object-cover"
              />
            </div>
            <span
              className={`${merriweather.className} font-bold text-base sm:text-xl tracking-tighter text-white whitespace-nowrap`}
            >
              D C G
            </span>
          </Link>

          <Link
            href="/protected/dashboard"
            className="text-xs sm:text-sm font-semibold text-[#EDCBA8]/80 hover:text-[#EDCBA8] transition-all flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full hover:bg-white/5 active:scale-95 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <div className="relative w-full border-b border-[#EDCBA8]/10 pt-20 md:pt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 via-black to-black opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#EDCBA8]/8 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,_var(--tw-gradient-stops))] from-zinc-800/30 via-transparent to-transparent" />

        <div className="relative max-w-6xl mx-auto px-4 md:px-8 pt-8 md:pt-24 pb-12">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="relative group w-24 h-24 md:w-32 md:h-32 shrink-0">
              <div className="absolute -inset-1 bg-gradient-to-br from-[#EDCBA8]/20 to-transparent rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative w-full h-full bg-gradient-to-br from-zinc-800 to-zinc-950 rounded-2xl flex items-center justify-center border border-[#EDCBA8]/10 shadow-2xl">
                <Trophy className="w-10 h-10 md:w-12 md:h-12 text-[#EDCBA8]/70" />
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="gold">{event.mode}</Badge>
                <Badge variant="outline">
                  {event.participation_type} Participation
                </Badge>
                {event.registration_fee === 0 ? (
                  <Badge variant="success">Free</Badge>
                ) : (
                  <Badge variant="outline">₹{event.registration_fee}</Badge>
                )}
              </div>

              <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight drop-shadow-[0_2px_20px_rgba(237,203,168,0.15)]">
                {event.name}
              </h1>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-zinc-900 rounded-full border border-white/5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span>{event.college_name}</span>
                </div>
                <div className="hidden sm:block h-1 w-1 rounded-full bg-zinc-700" />
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-zinc-900 rounded-full border border-white/5">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <span>
                    Updated{" "}
                    <ClientDate date={event.updated_at || event.created_at} />
                  </span>
                </div>
              </div>
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex flex-col gap-3 min-w-[200px] items-end">
              {isRegistered ? (
                <div className="w-full flex flex-col gap-2">
                  <button
                    disabled
                    className="w-full px-6 py-4 bg-[#0D0D10] text-[#EDCBA8] border border-[#EDCBA8]/20 rounded-2xl font-bold cursor-not-allowed flex items-center justify-center gap-2 uppercase tracking-widest text-sm shadow-[0_0_20px_-10px_rgba(237,203,168,0.1)]"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Registered
                  </button>
                  {teamCode && (
                    <div className="text-center p-3 bg-[#EDCBA8]/5 border border-[#EDCBA8]/10 rounded-xl">
                      <p className="text-[9px] uppercase text-[#EDCBA8]/60 font-bold mb-1 tracking-widest">
                        Your Team Code
                      </p>
                      <p className="text-lg font-mono font-bold text-[#EDCBA8] tracking-[0.2em] select-all">
                        {teamCode}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={handleRegister}
                  disabled={isRegistrationEnded || isLoadingUser}
                  className="w-full px-6 py-4 bg-[#EDCBA8] text-black hover:bg-[#f2dbbe] disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl font-black uppercase tracking-widest transition-all shadow-[0_0_30px_-5px_rgba(237,203,168,0.3)] hover:shadow-[0_0_40px_-5px_rgba(237,203,168,0.5)] transform hover:-translate-y-0.5"
                >
                  {isLoadingUser ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="animate-spin w-4 h-4" /> Checking...
                    </span>
                  ) : isRegistrationEnded ? (
                    "Registration Closed"
                  ) : (
                    "Register Now"
                  )}
                </button>
              )}
              {new Date(event.round3_end_datetime).getFullYear() !== 2099 && (
                <p className="text-xs text-zinc-500 flex gap-1">
                  Ends by <ClientDate date={event.round3_end_datetime} />
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN CONTENT GRID */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-2 space-y-8">
          {/* Custom Tabs */}
          <div className="border-b border-white/5 flex gap-4 md:gap-8 bg-zinc-900/30 rounded-t-xl px-2 sm:px-4 pt-2 overflow-x-auto no-scrollbar">
            {["about", "schedule", "contact"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 px-2 sm:px-4 text-sm font-medium transition-all relative whitespace-nowrap ${
                  activeTab === tab
                    ? "text-white"
                    : "text-gray-500 hover:text-gray-300"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-[#EDCBA8]/80 via-[#EDCBA8] to-[#EDCBA8]/80 shadow-[0_0_12px_rgba(237,203,168,0.5)] rounded-full" />
                )}
              </button>
            ))}
          </div>

          <div className="min-h-[300px] animate-in fade-in slide-in-from-bottom-4 duration-500">
            {activeTab === "about" && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-3">
                  <div className="w-1 h-5 bg-gradient-to-b from-[#EDCBA8] to-[#EDCBA8]/30 rounded-full" />
                  About the Event
                </h3>
                <div className="prose prose-invert prose-p:text-gray-400 prose-headings:text-white max-w-none whitespace-pre-line leading-relaxed">
                  {event.description ||
                    "No description provided for this event."}
                </div>
              </div>
            )}

            {activeTab === "schedule" && (
              <div className="space-y-8">
                <h3 className="text-xl font-bold text-white">
                  Event Timeline & Rounds
                </h3>

                {/* Timeline with Glowing Segments */}
                {event.name?.toLowerCase().includes("nexus") ? (
                  <div className="relative ml-3 space-y-0">
                    <TimelineSection
                      isLast={false}
                      status={isRound0Ended ? "completed" : "upcoming"}
                    >
                      <div className="flex flex-col gap-2 w-full">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                          <div>
                            <p className="font-semibold text-white">
                              Registration
                            </p>
                            <p className="text-sm text-gray-500">
                              Opens for qualified teams after Round 0 results
                            </p>
                          </div>
                        </div>
                      </div>
                    </TimelineSection>

                    <TimelineSection
                      isLast={false}
                      status={
                        registration?.round2_qualified
                          ? isRound1Ended
                            ? "completed"
                            : "current"
                          : "upcoming"
                      }
                    >
                      <div className="flex flex-col gap-4">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="font-bold text-lg text-white">
                              Networking Activities
                            </h4>
                          </div>
                          <p className="text-sm text-gray-500">
                            First round networking. Identify the key players
                            early.
                          </p>
                        </div>
                      </div>
                    </TimelineSection>

                    <TimelineSection isLast={false} status="upcoming">
                      <div className="flex flex-col gap-4">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="font-bold text-lg text-white">
                              Shortlisting of Individuals
                            </h4>
                          </div>
                          <p className="text-sm text-gray-500">
                            Only the top-tier networkers get shortlisted.
                          </p>
                        </div>
                      </div>
                    </TimelineSection>

                    <TimelineSection isLast={false} status="upcoming">
                      <div className="flex flex-col gap-4">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="font-bold text-lg text-white">
                              Problem Statement
                            </h4>
                          </div>
                          <p className="text-sm text-gray-500">
                            Live problem from a guest startup given to the
                            shortlisted individuals.
                          </p>
                        </div>
                      </div>
                    </TimelineSection>

                    <TimelineSection
                      isLast={true}
                      status={
                        event.round3_end_datetime &&
                        new Date(event.round3_end_datetime) < now
                          ? "completed"
                          : "upcoming"
                      }
                      date={event.round3_end_datetime}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 w-full">
                        <div>
                          <h4 className="font-bold text-lg text-white">
                            Winner Announced
                          </h4>
                          <p className="text-sm text-gray-500">
                            Individual with the best solution wins!
                          </p>
                        </div>
                        <span className="text-xs text-zinc-500 font-mono min-w-[120px] text-right">
                          <ClientDate
                            date={event.round3_end_datetime}
                            options={{
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            }}
                          />
                        </span>
                      </div>
                    </TimelineSection>
                  </div>
                ) : (
                  <div className="relative ml-3 space-y-0">
                    {/* 1. Registration for Event */}
                    <TimelineSection
                      isLast={false}
                      status={isRegistrationEnded ? "completed" : "current"}
                      nextStatus={isRound0Ended ? "completed" : "current"}
                    >
                      <div className="flex flex-col gap-2 w-full">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                          <div>
                            <p className="font-semibold text-white">
                              Registration for Event
                            </p>
                            <p className="text-sm text-gray-500">
                              Secure your spot before the competition begins
                            </p>
                          </div>
                          <span className="text-xs text-zinc-500 font-mono shrink-0">
                            Starts:{" "}
                            <ClientDate
                              date={event.regi_event_start}
                              options={{
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              }}
                            />
                          </span>
                        </div>
                        {event.online_link && (
                          <a
                            href={event.online_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 self-start mt-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-semibold hover:bg-green-500/20 transition-all"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="w-3 h-3 fill-green-400"
                              viewBox="0 0 24 24"
                            >
                              <path d="M20.52 3.48A11.8 11.8 0 0012.05 0C5.52 0 .2 5.32.2 11.85c0 2.09.55 4.13 1.59 5.93L0 24l6.37-1.67a11.83 11.83 0 005.68 1.45h.01c6.53 0 11.85-5.32 11.85-11.85 0-3.17-1.23-6.14-3.39-8.45zM12.06 21.6c-1.79 0-3.54-.48-5.07-1.39l-.36-.21-3.78.99 1.01-3.68-.23-.38a9.72 9.72 0 01-1.48-5.19c0-5.39 4.38-9.77 9.77-9.77 2.61 0 5.06 1.02 6.9 2.86a9.69 9.69 0 012.86 6.91c0 5.39-4.38 9.76-9.77 9.76zm5.36-7.33c-.29-.14-1.71-.84-1.98-.94-.27-.1-.46-.14-.66.14-.19.29-.75.94-.92 1.13-.17.19-.34.21-.63.07-.29-.14-1.23-.45-2.34-1.43-.86-.76-1.44-1.69-1.61-1.98-.17-.29-.02-.45.12-.6.13-.13.29-.34.43-.51.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.66-1.59-.91-2.18-.24-.58-.48-.5-.66-.51h-.56c-.19 0-.5.07-.76.36-.26.29-1 1-1 2.43 0 1.43 1.02 2.81 1.16 3 .14.19 2 3.06 4.85 4.29.68.29 1.21.47 1.62.6.68.22 1.29.19 1.78.11.54-.08 1.71-.7 1.95-1.37.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.33z" />
                            </svg>
                            Join WhatsApp
                          </a>
                        )}
                      </div>
                    </TimelineSection>

                    {/* 2. Round 0: Screening Test */}
                    <TimelineSection
                      isLast={false}
                      status={isRound0Ended ? "completed" : "current"}
                      nextStatus={
                        isRound1Ended
                          ? "completed"
                          : isRound0Ended
                            ? "current"
                            : "upcoming"
                      }
                    >
                      <div className="flex flex-col gap-1 w-full">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                          <h4 className="font-bold text-lg text-white">
                            Round 0: Screening Test
                          </h4>
                          <span className="text-xs text-zinc-500 font-mono shrink-0">
                            Deadline:{" "}
                            <ClientDate
                              date={event.round0_end_datetime}
                              options={{
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              }}
                            />
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          MCQ-based elimination round testing business
                          fundamentals, logical reasoning, data interpretation,
                          and consulting frameworks.
                        </p>
                      </div>
                    </TimelineSection>

                    {/* 3. Registration for Round 1 — unlocks after round0_end_datetime */}
                    <TimelineSection
                      isLast={false}
                      status={
                        isRound1Ended
                          ? "completed"
                          : isRound0Ended
                            ? "current"
                            : "upcoming"
                      }
                      nextStatus={
                        registration?.round2_qualified
                          ? isRound1Ended
                            ? "completed"
                            : "current"
                          : "upcoming"
                      }
                    >
                      <div className="flex flex-col gap-2 w-full">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                          <div>
                            <p className="font-semibold text-white">
                              Registration for Round 1
                            </p>
                            <p className="text-sm text-gray-500">
                              Opens for qualified teams after Round 0 results.
                            </p>
                          </div>
                          <span className="text-xs text-zinc-500 font-mono shrink-0">
                            Starts:{" "}
                            <ClientDate
                              date={event.round0_end_datetime}
                              options={{
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              }}
                            />
                          </span>
                        </div>
                      </div>
                    </TimelineSection>

                    {/* 4. Round 1: Business Foundation */}
                    <TimelineSection
                      isLast={false}
                      status={
                        isRound0Ended && registration?.round2_qualified
                          ? isRound1Ended
                            ? "completed"
                            : "current"
                          : "upcoming"
                      }
                      nextStatus={
                        isRound2Ended
                          ? "completed"
                          : isRound0Ended &&
                              registration?.round2_qualified &&
                              !isRound1Ended
                            ? "current"
                            : "upcoming"
                      }
                    >
                      <div className="flex flex-col gap-4 w-full">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                          <h4 className="font-bold text-lg text-white">
                            Round 1: Business Foundation
                          </h4>
                          <span className="text-xs text-zinc-500 font-mono shrink-0">
                            Deadline:{" "}
                            <ClientDate
                              date={event.round1_end_datetime}
                              options={{
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              }}
                            />
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          Build a startup from scratch, define problem, target
                          market (TAM/SAM/SOM), and develop a business model.
                          <br />
                          Note: The file should be named in the following format
                          = TeamName_LeaderPhoneNumber
                        </p>

                        {/* PPT Submission Block — always visible */}
                        <div className="p-4 rounded-xl bg-zinc-900/60 border border-[#EDCBA8]/15 space-y-3">
                          <p className="text-xs font-semibold uppercase tracking-widest text-[#EDCBA8]/70">
                            PPT Submission
                          </p>

                          {/* CASE 1: Qualified team */}
                          {isRegistered && registration?.round2_qualified ? (
                            isRound0Ended ? (
                              <>
                                {isPPTDeadlinePassed ? (
                                  /* ── DEADLINE PASSED — read-only ── */
                                  <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-xs text-red-400/80 bg-red-500/5 border border-red-500/15 rounded-lg px-3 py-2">
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                      Submission deadline has passed. No changes
                                      allowed.
                                    </div>
                                    {registration?.submission_url &&
                                      registration.submission_url.includes(
                                        "/presentations/",
                                      ) && (
                                        <a
                                          href={registration.submission_url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EDCBA8]/10 border border-[#EDCBA8]/20 text-[#EDCBA8]/60 text-xs font-semibold pointer-events-auto"
                                        >
                                          <FileText className="w-3.5 h-3.5" />
                                          View Submitted File
                                        </a>
                                      )}
                                  </div>
                                ) : registration?.submission_url &&
                                  registration.submission_url.includes(
                                    "/presentations/",
                                  ) ? (
                                  /* Already uploaded — deadline still open */
                                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                    <a
                                      href={registration.submission_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EDCBA8]/10 border border-[#EDCBA8]/30 text-[#EDCBA8] text-xs font-semibold hover:bg-[#EDCBA8]/20 transition-all"
                                    >
                                      <FileText className="w-3.5 h-3.5" />
                                      View Submitted File
                                    </a>
                                    {isLeader && (
                                      <button
                                        onClick={handleDeleteSubmission}
                                        disabled={uploading}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold hover:bg-red-500/20 transition-all disabled:opacity-50"
                                      >
                                        {uploading ? (
                                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                        ) : (
                                          <Trash2 className="w-3.5 h-3.5" />
                                        )}
                                        Delete &amp; Re-upload
                                      </button>
                                    )}
                                  </div>
                                ) : (
                                  /* Upload area — deadline still open */
                                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                    <label className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EDCBA8]/10 border border-[#EDCBA8]/30 text-[#EDCBA8] text-xs font-bold hover:bg-[#EDCBA8]/20 transition-all">
                                      <Upload className="w-3.5 h-3.5" />
                                      {selectedFile
                                        ? selectedFile.name
                                        : "Submit PPT"}
                                      <input
                                        type="file"
                                        accept=".ppt,.pptx,.pdf"
                                        className="hidden"
                                        onChange={handleFileSelect}
                                      />
                                    </label>
                                    {selectedFile && (
                                      <button
                                        onClick={handleUploadSubmission}
                                        disabled={uploading}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EDCBA8] text-black text-xs font-black hover:bg-[#f2dbbe] transition-all shadow-[0_0_20px_-5px_rgba(237,203,168,0.4)] disabled:opacity-50"
                                      >
                                        {uploading ? (
                                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                        ) : (
                                          <Upload className="w-3.5 h-3.5" />
                                        )}
                                        {uploading
                                          ? "Uploading…"
                                          : "Upload Now"}
                                      </button>
                                    )}
                                  </div>
                                )}
                                {!isPPTDeadlinePassed && (
                                  <p className="text-[11px] text-zinc-600">
                                    Accepted: .ppt, .pptx, .pdf · Max 10 MB
                                  </p>
                                )}
                              </>
                            ) : (
                              /* CASE 1.5: Qualified but Round 0 is still active */
                              <div className="flex items-center gap-2.5 text-xs text-zinc-500">
                                <div className="p-1.5 rounded-full bg-zinc-800 border border-white/5">
                                  <Lock className="w-3 h-3" />
                                </div>
                                Round 1 submissions will open after Round 0
                                formally concludes.
                              </div>
                            )
                          ) : isRegistered &&
                            !registration?.round2_qualified ? (
                            /* CASE 2: Registered but not qualified */
                            <div className="flex items-center gap-2.5 text-xs text-zinc-500">
                              <div className="p-1.5 rounded-full bg-zinc-800 border border-white/5">
                                <Lock className="w-3 h-3" />
                              </div>
                              Your team is not yet qualified for Round 1.
                              Results will be announced after Round 0.
                            </div>
                          ) : (
                            /* CASE 3: Not logged in / not registered */
                            <div className="flex items-center gap-2.5 text-xs text-zinc-500">
                              <div className="p-1.5 rounded-full bg-zinc-800 border border-white/5">
                                <Lock className="w-3 h-3" />
                              </div>
                              Register &amp; qualify to unlock PPT submission.
                            </div>
                          )}
                        </div>
                      </div>
                    </TimelineSection>

                    {/* 5. Round 2: Crisis Adaptation */}
                    <TimelineSection
                      isLast={false}
                      status={
                        isRound2Ended
                          ? "completed"
                          : isRound1Ended
                            ? "current"
                            : "upcoming"
                      }
                      nextStatus={
                        isRound3Ended
                          ? "completed"
                          : isRound2Ended
                            ? "current"
                            : "upcoming"
                      }
                    >
                      <div className="flex flex-col gap-1 w-full">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                          <h4 className="font-bold text-lg text-white">
                            Round 2: Crisis Adaptation
                          </h4>
                          <span className="text-xs text-zinc-500 font-mono shrink-0">
                            Deadline:{" "}
                            <ClientDate
                              date={
                                event.round2_end_datetime ||
                                event.round3_end_datetime
                              }
                              options={{
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              }}
                            />
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          Adapt your startup strategy under market shocks,
                          competition, and regulatory changes.
                        </p>
                      </div>
                    </TimelineSection>

                    <TimelineSection
                      isLast={true}
                      status={
                        isRound3Ended
                          ? "completed"
                          : isRound2Ended
                            ? "current"
                            : "upcoming"
                      }
                    >
                      <div className="flex flex-col gap-1 w-full">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                          <h4 className="font-bold text-lg text-white">
                            Round 3: Fundraising Duel
                          </h4>
                          <span className="text-xs text-zinc-500 font-mono shrink-0">
                            Ends:{" "}
                            <ClientDate
                              date={event.round3_end_datetime}
                              options={{
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              }}
                            />
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">
                          Pitch to investors under pressure. Two teams compete —
                          only one secures funding.
                        </p>
                      </div>
                    </TimelineSection>

                    {/* NEXUS SPECIFIC TIMELINE */}
                    {isNexusEvent && (
                      <>
                        <TimelineSection
                          isLast={false}
                          status={
                            isRound1Ended
                              ? "completed"
                              : isRound0Ended && !isRound1Ended
                                ? "current"
                                : "upcoming"
                          }
                        >
                          <div className="flex flex-col gap-4">
                            <div>
                              <h4
                                className={`font-bold text-lg ${isRound0Ended && !isRound1Ended ? "text-indigo-400" : "text-white"}`}
                              >
                                Networking Activities
                              </h4>
                              <p className="text-sm text-gray-500">
                                First round networking. Identify the key players
                                early.
                              </p>
                            </div>
                          </div>
                        </TimelineSection>

                        <TimelineSection isLast={false} status="upcoming">
                          <div className="flex flex-col gap-4">
                            <div>
                              <h4 className="font-bold text-lg text-white">
                                Shortlisting of Teams
                              </h4>
                              <p className="text-sm text-gray-500">
                                Only the top-tier networkers get shortlisted.
                              </p>
                            </div>
                          </div>
                        </TimelineSection>

                        <TimelineSection isLast={false} status="upcoming">
                          <div className="flex flex-col gap-4">
                            <div>
                              <h4 className="font-bold text-lg text-white">
                                Problem Statement
                              </h4>
                              <p className="text-sm text-gray-500">
                                Live problem from a guest startup given to the
                                shortlisted factions.
                              </p>
                            </div>
                          </div>
                        </TimelineSection>

                        <TimelineSection
                          isLast={true}
                          status={
                            event.round3_end_datetime &&
                            new Date(event.round3_end_datetime) < now
                              ? "completed"
                              : "upcoming"
                          }
                          date={event.round3_end_datetime}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 w-full">
                            <div>
                              <p className="font-semibold text-gray-300">
                                Team Winner Announced
                              </p>
                              <p className="text-sm text-gray-500">
                                Team with the best solution wins!
                              </p>
                            </div>
                            <span className="text-xs text-zinc-500 font-mono min-w-[120px] text-right">
                              <ClientDate
                                date={event.round3_end_datetime}
                                options={{
                                  month: "short",
                                  day: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }}
                              />
                            </span>
                          </div>
                        </TimelineSection>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === "contact" && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white">Get in Touch</h3>
                <div className="grid gap-4">
                  {event.contact_phones?.map((phone: string, i: number) => {
                    let label = "Phone";
                    if (i === 0) label = "Vishva Shah (Chairperson)";
                    if (i === 1) label = "Shrutik Acharya (Vice Chairperson)";

                    return (
                      <ContactCard
                        key={i}
                        icon={<Phone className="w-4 h-4" />}
                        label={label}
                        value={phone}
                      />
                    );
                  })}
                  {event.contact_emails?.map((email: string, i: number) => (
                    <ContactCard
                      key={i}
                      icon={<Mail className="w-4 h-4" />}
                      label="Email"
                      value={email}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN (SIDEBAR) */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl border border-[#EDCBA8]/10 bg-gradient-to-b from-zinc-900/60 to-zinc-950/60 backdrop-blur-sm space-y-6 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
            <h4 className="text-white font-bold flex items-center gap-2.5 text-base">
              <div className="w-1 h-5 bg-gradient-to-b from-[#EDCBA8] to-[#EDCBA8]/30 rounded-full"></div>
              Event Details
            </h4>

            <div className="space-y-4">
              <SidebarRow
                label="Team Size"
                value={
                  event.min_team_size || event.max_team_size
                    ? `${event.min_team_size || 1} - ${event.max_team_size} Participants`
                    : event.participation_type === "individual"
                      ? "Individual"
                      : event.participation_type === "both"
                        ? "Individual or Team"
                        : capitalize(event.participation_type)
                }
                icon={<Users className="w-4 h-4" />}
              />
              <SidebarRow
                label="Venue"
                value={event.mode === "online" ? "Online" : event.venue_address}
                icon={<MapPin className="w-4 h-4" />}
              />
              <SidebarRow
                label="Max Participants"
                value={
                  event.max_participants
                    ? event.max_participants.toString()
                    : "Unlimited"
                }
                icon={
                  <div className="w-4 h-4 rounded-full border border-gray-600 flex items-center justify-center text-[10px]">
                    #
                  </div>
                }
              />
              <SidebarRow
                label="Registration Fee"
                value={
                  event.registration_fee === 0
                    ? "Free"
                    : `₹${event.registration_fee}`
                }
                icon={
                  <div className="w-4 h-4 rounded-full border border-gray-600 flex items-center justify-center text-[10px]">
                    ₹
                  </div>
                }
              />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-b from-zinc-900/60 to-zinc-950/80 border border-[#EDCBA8]/10 text-center space-y-4 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
            <div className="w-10 h-10 mx-auto bg-[#EDCBA8]/10 rounded-xl flex items-center justify-center mb-1">
              <Share2 className="w-5 h-5 text-[#EDCBA8]/70" />
            </div>
            <h4 className="text-white font-bold">Share this Event</h4>
            <p className="text-xs text-gray-500">
              Invite friends to participate
            </p>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(window.location.href);
                  const btn = document.getElementById("share-btn-text");
                  if (btn) {
                    btn.textContent = "Copied!";
                    setTimeout(() => {
                      btn.textContent = "Copy Link";
                    }, 2000);
                  }
                } catch {
                  const input = document.createElement("input");
                  input.value = window.location.href;
                  document.body.appendChild(input);
                  input.select();
                  document.execCommand("copy");
                  document.body.removeChild(input);
                }
              }}
              className="w-full py-2.5 rounded-xl border border-[#EDCBA8]/20 hover:bg-[#EDCBA8]/5 hover:border-[#EDCBA8]/30 transition-all text-sm text-[#EDCBA8]/80 hover:text-[#EDCBA8] flex items-center justify-center gap-2 group"
            >
              <Share2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span id="share-btn-text">Copy Link</span>
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE FIXED CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-black/90 backdrop-blur-xl border-t border-[#EDCBA8]/10 md:hidden z-50">
        {isRegistered ? (
          <button
            disabled
            className="w-full py-3.5 bg-[#0D0D10] text-[#EDCBA8] border border-[#EDCBA8]/20 rounded-xl font-bold cursor-not-allowed flex items-center justify-center gap-2 uppercase tracking-wider text-sm shadow-[0_0_20px_-10px_rgba(237,203,168,0.1)]"
          >
            <CheckCircle2 className="w-4 h-4" />
            Registered
          </button>
        ) : (
          <button
            onClick={handleRegister}
            disabled={isRegistrationEnded || isLoadingUser}
            className="w-full py-3.5 bg-[#EDCBA8] text-black font-black rounded-xl shadow-[0_0_30px_-5px_rgba(237,203,168,0.3)] disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-sm transition-all active:scale-[0.98]"
          >
            {isLoadingUser
              ? "Checking..."
              : isRegistrationEnded
                ? "Registration Closed"
                : "Register Now"}
          </button>
        )}
      </div>
    </div>
  );
}

/* --- COMPONENTS --- */

function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: "default" | "outline" | "success" | "gold";
  className?: string;
}) {
  const styles: Record<string, string> = {
    default: "bg-white/10 text-white border-transparent",
    outline: "bg-transparent text-gray-400 border-zinc-700",
    success: "bg-green-500/10 text-green-400 border-green-500/30",
    gold: "bg-[#EDCBA8]/10 text-[#EDCBA8] border-[#EDCBA8]/30",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold border capitalize backdrop-blur-sm ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

function Button({ children, className, asChild, ...props }: any) {
  const Comp = asChild ? "span" : "button";
  return (
    <Comp
      className={`inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
}

function TimelineSection({
  status,
  isLast,
  children,
  date,
  nextStatus,
}: {
  status: "upcoming" | "current" | "completed";
  isLast?: boolean;
  children: any;
  date?: string;
  nextStatus?: "upcoming" | "current" | "completed";
}) {
  const isCompleted = status === "completed";
  const isCurrent = status === "current";
  const isActive = isCompleted || isCurrent;

  // Line lights up only when BOTH this dot AND the next dot are active (green)
  const nextIsActive = nextStatus === "completed" || nextStatus === "current";
  const lineActive = isActive && nextIsActive;

  return (
    <div className="relative pl-8 pb-12 last:pb-0">
      {!isLast && (
        <div
          className={`absolute -left-[1px] top-3 bottom-0 w-[2px] ${
            lineActive
              ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"
              : "bg-zinc-800"
          }`}
        />
      )}

      <div
        className={`absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 z-10 ${
          isActive
            ? "bg-emerald-500 border-emerald-400 shadow-[0_0_10px_#10b981]"
            : "bg-black border-zinc-600"
        }`}
      />

      {children}
    </div>
  );
}

function ContactCard({
  icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-lg bg-zinc-900/50 border border-white/5">
      <div className="p-2 bg-black rounded-lg border border-white/10 text-gray-400">
        {icon}
      </div>
      <div>
        <p className="text-xs text-zinc-500 uppercase tracking-wider font-bold">
          {label}
        </p>
        <p className="text-gray-300 font-medium">{value}</p>
      </div>
    </div>
  );
}

function SidebarRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: any;
}) {
  return (
    <div className="flex items-start gap-3 group p-2 -mx-2 rounded-lg hover:bg-white/[0.02] transition-colors">
      <div className="text-[#EDCBA8]/40 mt-0.5 group-hover:text-[#EDCBA8]/60 transition-colors">
        {icon}
      </div>
      <div className="flex-1 flex justify-between items-start border-b border-white/5 pb-3 group-last:border-0">
        <span className="text-sm text-gray-500 shrink-0 mr-4">{label}</span>
        <span className="text-sm text-gray-200 font-semibold text-right break-words max-w-[60%]">
          {value}
        </span>
      </div>
    </div>
  );
}

function capitalize(value: string) {
  if (!value) return "";
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function formatParticipation(type: string) {
  if (!type) return "";
  return type.charAt(0).toUpperCase() + type.slice(1);
}

function ClientDate({
  date,
  options,
}: {
  date: string;
  options?: Intl.DateTimeFormatOptions;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <span>Loading...</span>;
  if (!date) return <span>TBA</span>;

  const d = new Date(date);
  if (isNaN(d.getTime())) return <span>TBA</span>;

  return <span>{d.toLocaleDateString("en-GB", options)}</span>;
}

import React, { useState, useEffect, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import { CONTACT, type Booking } from "@/data/portfolioData";
import { Link } from "react-router-dom";
import {
  CalendarDays, Clock, User, Phone, Mail, MapPin, Wrench,
  CheckCircle, XCircle, AlertCircle, ChevronRight,
  Search, Droplets, ArrowLeft, RefreshCw, FileText,
  Timer, Loader2,
} from "lucide-react";


const ADMIN_PIN = "2589";

const STATUS_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  pending:   { bg: "bg-yellow-500/10", text: "text-yellow-500", label: "Pending" },
  confirmed: { bg: "bg-blue-500/10",   text: "text-blue-500",   label: "Confirmed" },
  completed: { bg: "bg-green-500/10",  text: "text-green-500",  label: "Completed" },
  cancelled: { bg: "bg-red-500/10",    text: "text-red-400",    label: "Cancelled" },
};

const AdminPage: React.FC = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState(false);

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState<"upcoming" | "today" | "past" | "all">("upcoming");
  const [updating, setUpdating] = useState<string | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  // ── auth ──
  const handlePin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      setAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  // ── fetch bookings ──
  const fetchBookings = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("booking_date", { ascending: true })
      .order("time_slot", { ascending: true });

    if (!error && data) setBookings(data as Booking[]);
    setLoading(false);
  };

  useEffect(() => {
    if (authenticated) fetchBookings();
  }, [authenticated]);

  // ── update status ──
  const updateStatus = async (id: string, status: string) => {
    setUpdating(id);
    await supabase
      .from("bookings")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", id);
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: status as Booking["status"] } : b))
    );
    if (selectedBooking?.id === id) {
      setSelectedBooking({ ...selectedBooking, status: status as Booking["status"] });
    }
    setUpdating(null);
  };

  // ── filters ──
  const todayStr = new Date().toISOString().split("T")[0];

  const filtered = useMemo(() => {
    let result = bookings;

    // date filter
    if (dateFilter === "today") result = result.filter((b) => b.booking_date === todayStr);
    else if (dateFilter === "upcoming") result = result.filter((b) => b.booking_date >= todayStr);
    else if (dateFilter === "past") result = result.filter((b) => b.booking_date < todayStr);

    // status filter
    if (statusFilter !== "all") result = result.filter((b) => b.status === statusFilter);

    // search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (b) =>
          b.client_name.toLowerCase().includes(q) ||
          b.client_phone.includes(q) ||
          b.service_type.toLowerCase().includes(q) ||
          (b.location && b.location.toLowerCase().includes(q))
      );
    }

    return result;
  }, [bookings, dateFilter, statusFilter, searchQuery, todayStr]);

  // ── stats ──
  const stats = useMemo(() => {
    const upcoming = bookings.filter((b) => b.booking_date >= todayStr && b.status !== "cancelled");
    const todayBookings = bookings.filter((b) => b.booking_date === todayStr && b.status !== "cancelled");
    const pending = bookings.filter((b) => b.status === "pending");
    const completed = bookings.filter((b) => b.status === "completed");
    return { upcoming: upcoming.length, today: todayBookings.length, pending: pending.length, completed: completed.length };
  }, [bookings, todayStr]);

  // ── PIN screen ──
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-sm w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Droplets className="w-8 h-8 text-teal-400" />
            </div>
            <h1 className="text-2xl font-bold text-blue-900">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Enter your PIN to access bookings</p>
          </div>

          <form onSubmit={handlePin} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Admin PIN</label>
            <input
              type="password"
              value={pin}
              onChange={(e) => { setPin(e.target.value); setPinError(false); }}
              placeholder="Enter 4-digit PIN"
              maxLength={4}
              className={`w-full px-4 py-3 rounded-xl border-2 text-center text-2xl tracking-[0.5em] font-mono outline-none transition-colors ${
                pinError ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-teal-400"
              }`}
            />
            {pinError && <p className="text-red-500 text-sm text-center mt-2">Incorrect PIN</p>}
            <button type="submit"
              className="w-full mt-4 bg-blue-900 hover:bg-blue-800 text-white py-3 rounded-xl font-bold transition-colors">
              Access Dashboard
            </button>
          </form>

          <div className="text-center mt-4">
            <Link to="/" className="text-sm text-gray-400 hover:text-teal-600 flex items-center justify-center gap-1">
              <ArrowLeft className="w-3 h-3" /> Back to website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── main dashboard ──
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-blue-900 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline text-sm">Back</span>
            </Link>
            <div className="h-6 w-px bg-gray-200" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center">
                <Droplets className="w-4 h-4 text-teal-400" />
              </div>
              <div>
                <h1 className="font-bold text-blue-900 text-sm leading-tight">Booking Dashboard</h1>
                <p className="text-[10px] text-gray-400">{CONTACT.name}</p>
              </div>
            </div>
          </div>
          <button onClick={fetchBookings}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-medium transition-colors">
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Today", value: stats.today, icon: <CalendarDays className="w-5 h-5" />, color: "text-blue-600 bg-blue-50" },
            { label: "Upcoming", value: stats.upcoming, icon: <Clock className="w-5 h-5" />, color: "text-teal-600 bg-teal-50" },
            { label: "Pending", value: stats.pending, icon: <AlertCircle className="w-5 h-5" />, color: "text-yellow-600 bg-yellow-50" },
            { label: "Completed", value: stats.completed, icon: <CheckCircle className="w-5 h-5" />, color: "text-green-600 bg-green-50" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{s.label}</span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${s.color}`}>{s.icon}</div>
              </div>
              <div className="text-3xl font-extrabold text-blue-900">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Date filter */}
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
              {(["upcoming", "today", "past", "all"] as const).map((f) => (
                <button key={f} onClick={() => setDateFilter(f)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors ${
                    dateFilter === f ? "bg-white text-blue-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                  }`}>
                  {f}
                </button>
              ))}
            </div>

            {/* Status filter */}
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
              {["all", "pending", "confirmed", "completed", "cancelled"].map((s) => (
                <button key={s} onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors ${
                    statusFilter === s ? "bg-white text-blue-900 shadow-sm" : "text-gray-500 hover:text-gray-700"
                  }`}>
                  {s}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, phone, service..."
                className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm outline-none focus:border-teal-400 transition-colors" />
            </div>
          </div>
        </div>

        {/* Bookings list + detail */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* List */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold text-blue-900">{filtered.length} Booking{filtered.length !== 1 ? "s" : ""}</h2>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 text-teal-500 animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl border border-gray-100">
                <CalendarDays className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400 font-medium">No bookings found</p>
              </div>
            ) : (
              filtered.map((b) => {
                const st = STATUS_STYLES[b.status];
                const isSelected = selectedBooking?.id === b.id;
                return (
                  <button key={b.id} onClick={() => setSelectedBooking(b)}
                    className={`w-full text-left bg-white rounded-xl border-2 p-4 transition-all hover:shadow-md ${
                      isSelected ? "border-teal-400 shadow-md" : "border-gray-100"
                    }`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-blue-900 text-sm truncate">{b.client_name}</h3>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${st.bg} ${st.text}`}>
                            {st.label}
                          </span>
                        </div>
                        <p className="text-gray-500 text-xs mb-2">{b.service_type}</p>
                        <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <CalendarDays className="w-3 h-3" />
                            {new Date(b.booking_date + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {b.time_slot}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="w-3 h-3" /> {b.client_phone}
                          </span>
                          {b.location && (
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> {b.location}
                            </span>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0 mt-1" />
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-1">
            {selectedBooking ? (
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sticky top-24">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-blue-900">Booking Details</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${STATUS_STYLES[selectedBooking.status].bg} ${STATUS_STYLES[selectedBooking.status].text}`}>
                    {STATUS_STYLES[selectedBooking.status].label}
                  </span>
                </div>

                <div className="space-y-4 mb-6">
                  {[
                    { icon: <User className="w-4 h-4" />, label: "Client", value: selectedBooking.client_name },
                    { icon: <Phone className="w-4 h-4" />, label: "Phone", value: selectedBooking.client_phone, link: `tel:${selectedBooking.client_phone}` },
                    ...(selectedBooking.client_email ? [{ icon: <Mail className="w-4 h-4" />, label: "Email", value: selectedBooking.client_email, link: `mailto:${selectedBooking.client_email}` }] : []),
                    { icon: <Wrench className="w-4 h-4" />, label: "Service", value: selectedBooking.service_type },
                    { icon: <CalendarDays className="w-4 h-4" />, label: "Date", value: new Date(selectedBooking.booking_date + "T00:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) },
                    { icon: <Clock className="w-4 h-4" />, label: "Time", value: selectedBooking.time_slot },
                    { icon: <Timer className="w-4 h-4" />, label: "Duration", value: `${selectedBooking.duration_minutes} min` },
                    ...(selectedBooking.location ? [{ icon: <MapPin className="w-4 h-4" />, label: "Location", value: selectedBooking.location }] : []),
                    ...(selectedBooking.notes ? [{ icon: <FileText className="w-4 h-4" />, label: "Notes", value: selectedBooking.notes }] : []),
                  ].map((row, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="text-teal-500 mt-0.5">{row.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] text-gray-400 uppercase tracking-wider">{row.label}</div>
                        {"link" in row && row.link ? (
                          <a href={row.link} className="text-sm font-medium text-blue-600 hover:underline break-all">{row.value}</a>
                        ) : (
                          <div className="text-sm font-medium text-gray-800 break-words">{row.value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-[10px] text-gray-300 mb-4">
                  Ref: {selectedBooking.id.slice(0, 8).toUpperCase()} &middot; Created {new Date(selectedBooking.created_at).toLocaleString()}
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-gray-500 mb-1">Update Status</p>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedBooking.status !== "confirmed" && (
                      <button onClick={() => updateStatus(selectedBooking.id, "confirmed")}
                        disabled={updating === selectedBooking.id}
                        className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-semibold transition-colors">
                        {updating === selectedBooking.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <CheckCircle className="w-3 h-3" />}
                        Confirm
                      </button>
                    )}
                    {selectedBooking.status !== "completed" && (
                      <button onClick={() => updateStatus(selectedBooking.id, "completed")}
                        disabled={updating === selectedBooking.id}
                        className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-green-50 hover:bg-green-100 text-green-600 text-xs font-semibold transition-colors">
                        {updating === selectedBooking.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <CheckCircle className="w-3 h-3" />}
                        Complete
                      </button>
                    )}
                    {selectedBooking.status !== "cancelled" && (
                      <button onClick={() => updateStatus(selectedBooking.id, "cancelled")}
                        disabled={updating === selectedBooking.id}
                        className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 text-xs font-semibold transition-colors">
                        {updating === selectedBooking.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <XCircle className="w-3 h-3" />}
                        Cancel
                      </button>
                    )}
                    {selectedBooking.status !== "pending" && (
                      <button onClick={() => updateStatus(selectedBooking.id, "pending")}
                        disabled={updating === selectedBooking.id}
                        className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-yellow-50 hover:bg-yellow-100 text-yellow-600 text-xs font-semibold transition-colors">
                        {updating === selectedBooking.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <AlertCircle className="w-3 h-3" />}
                        Pending
                      </button>
                    )}
                  </div>

                  {/* Quick WhatsApp */}
                  <a
                    href={`https://wa.me/${selectedBooking.client_phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                      `Hi ${selectedBooking.client_name}, this is Geoffrey from Geoffrey Plumbing. Your booking for ${selectedBooking.service_type} on ${new Date(selectedBooking.booking_date + "T00:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} at ${selectedBooking.time_slot} has been confirmed. See you then!`
                    )}`}
                    target="_blank" rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 mt-3 px-4 py-2.5 rounded-lg bg-green-500 hover:bg-green-600 text-white text-sm font-semibold transition-colors">
                    <Phone className="w-4 h-4" />
                    WhatsApp Client
                  </a>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-10 text-center sticky top-24">
                <FileText className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">Select a booking to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;

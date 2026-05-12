import React, { useState, useEffect, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import {
    CONTACT, SERVICES, SERVICE_DURATIONS, TIME_SLOTS, SATURDAY_SLOTS,
    SERVICE_AREAS, type Booking,
} from "@/data/portfolioData";
import {
    CalendarDays, Clock, ChevronLeft, ChevronRight, MapPin,
    CheckCircle, User, Phone, Mail, FileText, Wrench, Timer,
    DollarSign, MessageCircle, AlertCircle,
} from "lucide-react";

// ── helpers ──────────────────────────────────────────────────────────
const pad = (n: number) => String(n).padStart(2, "0");

const fmtDate = (d: Date) =>
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

const isSameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

const isToday = (d: Date) => isSameDay(d, new Date());

// ── types ────────────────────────────────────────────────────────────
interface BookingForm {
    name: string;
    phone: string;
    email: string;
    service: string;
    location: string;
    notes: string;
}

const INIT_FORM: BookingForm = {
    name: "", phone: "", email: "", service: "", location: "", notes: "",
};

// ── component ────────────────────────────────────────────────────────
const BookingSection: React.FC = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
    const [calMonth, setCalMonth] = useState(today.getMonth());
    const [calYear, setCalYear] = useState(today.getFullYear());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
    const [form, setForm] = useState<BookingForm>(INIT_FORM);
    const [errors, setErrors] = useState<Partial<Record<keyof BookingForm, string>>>({});
    const [bookedSlots, setBookedSlots] = useState<string[]>([]);
    const [submitting, setSubmitting] = useState(false);
    const [confirmationId, setConfirmationId] = useState<string | null>(null);

    // fetch booked slots when date changes
    useEffect(() => {
        if (!selectedDate) return;
        const dateStr = fmtDate(selectedDate);
        (async () => {
            const { data } = await supabase
                .from("bookings")
                .select("time_slot")
                .eq("booking_date", dateStr)
                .in("status", ["pending", "confirmed"]);
            setBookedSlots((data || []).map((b: any) => b.time_slot));
        })();
    }, [selectedDate]);

    // calendar grid
    const calendarDays = useMemo(() => {
        const first = new Date(calYear, calMonth, 1);
        const startDay = first.getDay();
        const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
        const cells: (Date | null)[] = [];
        for (let i = 0; i < startDay; i++) cells.push(null);
        for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(calYear, calMonth, d));
        return cells;
    }, [calMonth, calYear]);

    const prevMonth = () => {
        if (calMonth === 0) { setCalMonth(11); setCalYear(calYear - 1); }
        else setCalMonth(calMonth - 1);
    };
    const nextMonth = () => {
        if (calMonth === 11) { setCalMonth(0); setCalYear(calYear + 1); }
        else setCalMonth(calMonth + 1);
    };

    const isDateDisabled = (d: Date) => {
        if (d < today) return true;
        if (d.getDay() === 0) return true; // Sunday
        return false;
    };

    const availableSlots = useMemo(() => {
        if (!selectedDate) return [];
        const dayOfWeek = selectedDate.getDay();
        const slots = dayOfWeek === 6 ? SATURDAY_SLOTS : TIME_SLOTS;
        return slots;
    }, [selectedDate]);

    const serviceDuration = useMemo(() => {
        return SERVICE_DURATIONS.find((s) => s.service === form.service);
    }, [form.service]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm((p) => ({ ...p, [name]: value }));
        if (errors[name as keyof BookingForm]) setErrors((p) => ({ ...p, [name]: undefined }));
    };

    const validateStep2 = () => {
        const errs: Partial<Record<keyof BookingForm, string>> = {};
        if (!form.name.trim()) errs.name = "Required";
        if (!form.phone.trim()) errs.phone = "Required";
        if (!form.service) errs.service = "Select a service";
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = async () => {
        if (!selectedDate || !selectedSlot || !serviceDuration) return;
        setSubmitting(true);

        const bookingData = {
            client_name: form.name,
            client_phone: form.phone,
            client_email: form.email || null,
            service_type: form.service,
            booking_date: fmtDate(selectedDate),
            time_slot: selectedSlot,
            duration_minutes: serviceDuration.durationMinutes,
            location: form.location || null,
            notes: form.notes || null,
            status: "pending" as const,
        };

        const { data, error } = await supabase
            .from("bookings")
            .insert(bookingData)
            .select()
            .single();

        setSubmitting(false);

        if (error) {
            alert("Something went wrong. Please try again or call directly.");
            return;
        }

        setConfirmationId(data.id);
        setStep(4);

        // open WhatsApp confirmation
        const msg = encodeURIComponent(
            `Hi Geoffrey, I just booked an appointment!\n\nBooking #${data.id.slice(0, 8)}\nService: ${form.service}\nDate: ${selectedDate.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}\nTime: ${selectedSlot}\nName: ${form.name}\nPhone: ${form.phone}\nLocation: ${form.location || "N/A"}\n\nPlease confirm. Thank you!`
        );
        window.open(`https://wa.me/${CONTACT.whatsapp}?text=${msg}`, "_blank");
    };

    const resetBooking = () => {
        setStep(1);
        setSelectedDate(null);
        setSelectedSlot(null);
        setForm(INIT_FORM);
        setErrors({});
        setConfirmationId(null);
    };

    // ── render ───────────────────────────────────────────────────────
    return (
        <section id="booking" className="py-20 lg:py-28 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-96 h-96 bg-teal-400/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-400/5 rounded-full blur-3xl" />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <span className="inline-block text-teal-400 font-semibold text-sm uppercase tracking-widest mb-3">
                        Online Booking
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5">
                        Book an Appointment
                    </h2>
                    <p className="text-blue-200/60 text-lg">
                        Choose your preferred date, time, and service. I'll confirm your booking via WhatsApp within minutes.
                    </p>
                </div>

                {/* Steps indicator */}
                <div className="flex items-center justify-center gap-2 mb-10">
                    {[
                        { n: 1, label: "Date & Time" },
                        { n: 2, label: "Your Details" },
                        { n: 3, label: "Review" },
                        { n: 4, label: "Confirmed" },
                    ].map((s, i) => (
                        <React.Fragment key={s.n}>
                            <div className="flex items-center gap-2">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= s.n ? "bg-teal-500 text-white" : "bg-white/10 text-white/40"
                                    }`}>
                                    {step > s.n ? (
                                        <CheckCircle className="w-4 h-4" />
                                    ) : s.n}
                                </div>
                                <span className={`hidden sm:inline text-sm font-medium ${step >= s.n ? "text-teal-300" : "text-white/30"
                                    }`}>{s.label}</span>
                            </div>
                            {i < 3 && (
                                <div className={`w-8 sm:w-16 h-0.5 ${step > s.n ? "bg-teal-500" : "bg-white/10"}`} />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* ─── STEP 1: Date & Time ─── */}
                {step === 1 && (
                    <div className="grid lg:grid-cols-2 gap-8">
                        {/* Calendar */}
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                            <div className="flex items-center justify-between mb-5">
                                <button onClick={prevMonth} className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors">
                                    <ChevronLeft className="w-4 h-4" />
                                </button>
                                <h3 className="text-lg font-bold text-white">
                                    {MONTHS[calMonth]} {calYear}
                                </h3>
                                <button onClick={nextMonth} className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors">
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="grid grid-cols-7 gap-1 mb-2">
                                {DAYS.map((d) => (
                                    <div key={d} className="text-center text-xs font-semibold text-blue-300/50 py-2">{d}</div>
                                ))}
                            </div>

                            <div className="grid grid-cols-7 gap-1">
                                {calendarDays.map((day, i) => {
                                    if (!day) return <div key={`e-${i}`} />;
                                    const disabled = isDateDisabled(day);
                                    const selected = selectedDate && isSameDay(day, selectedDate);
                                    const todayMark = isToday(day);
                                    return (
                                        <button
                                            key={i}
                                            disabled={disabled}
                                            onClick={() => { setSelectedDate(day); setSelectedSlot(null); }}
                                            className={`relative aspect-square rounded-xl text-sm font-medium transition-all flex items-center justify-center ${disabled
                                                    ? "text-white/15 cursor-not-allowed"
                                                    : selected
                                                        ? "bg-teal-500 text-white shadow-lg shadow-teal-500/30"
                                                        : "text-white hover:bg-white/10"
                                                }`}
                                        >
                                            {day.getDate()}
                                            {todayMark && !selected && (
                                                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-orange-400 rounded-full" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            {selectedDate && (
                                <div className="mt-4 p-3 bg-teal-500/10 border border-teal-500/20 rounded-xl">
                                    <div className="flex items-center gap-2 text-teal-300 text-sm font-medium">
                                        <CalendarDays className="w-4 h-4" />
                                        {selectedDate.toLocaleDateString("en-GB", {
                                            weekday: "long", day: "numeric", month: "long", year: "numeric",
                                        })}
                                    </div>
                                    {selectedDate.getDay() === 0 && (
                                        <p className="text-orange-300 text-xs mt-1">Sundays are for emergencies only. Please select another day.</p>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Time Slots */}
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                                <Clock className="w-5 h-5 text-teal-400" />
                                Available Time Slots
                            </h3>
                            <p className="text-blue-200/50 text-sm mb-5">
                                {selectedDate
                                    ? `Showing slots for ${selectedDate.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}`
                                    : "Select a date first to see available times"}
                            </p>

                            {selectedDate ? (
                                <div className="grid grid-cols-3 gap-2">
                                    {availableSlots.map((slot) => {
                                        const booked = bookedSlots.includes(slot);
                                        const selected = selectedSlot === slot;
                                        return (
                                            <button
                                                key={slot}
                                                disabled={booked}
                                                onClick={() => setSelectedSlot(slot)}
                                                className={`py-3 px-2 rounded-xl text-sm font-semibold transition-all ${booked
                                                        ? "bg-red-500/10 text-red-300/50 cursor-not-allowed line-through"
                                                        : selected
                                                            ? "bg-teal-500 text-white shadow-lg shadow-teal-500/30"
                                                            : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                                                    }`}
                                            >
                                                {slot}
                                                {booked && <span className="block text-[10px] mt-0.5 no-underline">Booked</span>}
                                            </button>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-16 text-white/20">
                                    <CalendarDays className="w-12 h-12 mb-3" />
                                    <p className="text-sm">Pick a date on the calendar</p>
                                </div>
                            )}

                            {selectedDate && selectedSlot && (
                                <button
                                    onClick={() => setStep(2)}
                                    className="mt-6 w-full bg-teal-500 hover:bg-teal-600 text-white py-3.5 rounded-xl font-bold text-lg transition-all shadow-lg shadow-teal-500/25"
                                >
                                    Continue
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* ─── STEP 2: Details ─── */}
                {step === 2 && (
                    <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                        <h3 className="text-xl font-bold text-white mb-6">Your Details</h3>

                        <div className="space-y-5">
                            <div className="grid sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="flex items-center gap-1.5 text-sm font-semibold text-blue-200 mb-1.5">
                                        <User className="w-3.5 h-3.5" /> Full Name *
                                    </label>
                                    <input name="name" value={form.name} onChange={handleChange}
                                        placeholder="Your full name"
                                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border-2 text-white placeholder-white/30 outline-none text-sm transition-colors ${errors.name ? "border-red-400" : "border-white/10 focus:border-teal-400"
                                            }`} />
                                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className="flex items-center gap-1.5 text-sm font-semibold text-blue-200 mb-1.5">
                                        <Phone className="w-3.5 h-3.5" /> Phone *
                                    </label>
                                    {/* Updated to Nigeria Dialing code format */}
                                    <input name="phone" value={form.phone} onChange={handleChange}
                                        placeholder="+234 8XX XXX XXXX"
                                        className={`w-full px-4 py-3 rounded-xl bg-white/5 border-2 text-white placeholder-white/30 outline-none text-sm transition-colors ${errors.phone ? "border-red-400" : "border-white/10 focus:border-teal-400"
                                            }`} />
                                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="flex items-center gap-1.5 text-sm font-semibold text-blue-200 mb-1.5">
                                    <Mail className="w-3.5 h-3.5" /> Email (optional)
                                </label>
                                <input name="email" value={form.email} onChange={handleChange}
                                    placeholder="your@email.com"
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border-2 border-white/10 focus:border-teal-400 text-white placeholder-white/30 outline-none text-sm transition-colors" />
                            </div>

                            <div>
                                <label className="flex items-center gap-1.5 text-sm font-semibold text-blue-200 mb-1.5">
                                    <Wrench className="w-3.5 h-3.5" /> Service Type *
                                </label>
                                <select name="service" value={form.service} onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border-2 text-white outline-none text-sm transition-colors ${errors.service ? "border-red-400" : "border-white/10 focus:border-teal-400"
                                        }`}>
                                    <option value="" className="bg-blue-900">Select a service</option>
                                    {SERVICES.map((s) => (
                                        <option key={s.id} value={s.title} className="bg-blue-900">{s.title}</option>
                                    ))}
                                </select>
                                {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service}</p>}
                            </div>

                            {serviceDuration && (
                                <div className="flex gap-4 p-4 bg-teal-500/10 border border-teal-500/20 rounded-xl">
                                    <div className="flex items-center gap-2 text-teal-300 text-sm">
                                        <Timer className="w-4 h-4" />
                                        <span>~{serviceDuration.durationMinutes} min</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-orange-300 text-sm">
                                        <DollarSign className="w-4 h-4" />
                                        <span>{serviceDuration.priceRange}</span>
                                    </div>
                                </div>
                            )}

                            <div>
                                <label className="flex items-center gap-1.5 text-sm font-semibold text-blue-200 mb-1.5">
                                    {/* Updated to Nigeria */}
                                    <MapPin className="w-3.5 h-3.5" /> Location in Nigeria
                                </label>
                                <select name="location" value={form.location} onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border-2 border-white/10 focus:border-teal-400 text-white outline-none text-sm transition-colors">
                                    <option value="" className="bg-blue-900">Select area</option>
                                    {SERVICE_AREAS.map((a) => (
                                        <option key={a} value={a} className="bg-blue-900">{a}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="flex items-center gap-1.5 text-sm font-semibold text-blue-200 mb-1.5">
                                    <FileText className="w-3.5 h-3.5" /> Additional Notes
                                </label>
                                <textarea name="notes" value={form.notes} onChange={handleChange} rows={3}
                                    placeholder="Describe the issue or any special instructions..."
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border-2 border-white/10 focus:border-teal-400 text-white placeholder-white/30 outline-none text-sm resize-none transition-colors" />
                            </div>
                        </div>

                        <div className="flex gap-3 mt-8">
                            <button onClick={() => setStep(1)}
                                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors">
                                Back
                            </button>
                            <button onClick={() => { if (validateStep2()) setStep(3); }}
                                className="flex-1 bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-xl font-bold text-lg transition-all shadow-lg shadow-teal-500/25">
                                Review Booking
                            </button>
                        </div>
                    </div>
                )}

                {/* ─── STEP 3: Review ─── */}
                {step === 3 && selectedDate && selectedSlot && serviceDuration && (
                    <div className="max-w-2xl mx-auto bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
                        <h3 className="text-xl font-bold text-white mb-6">Review Your Booking</h3>

                        <div className="space-y-4">
                            {[
                                { icon: <CalendarDays className="w-4 h-4" />, label: "Date", value: selectedDate.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) },
                                { icon: <Clock className="w-4 h-4" />, label: "Time", value: selectedSlot },
                                { icon: <Wrench className="w-4 h-4" />, label: "Service", value: form.service },
                                { icon: <Timer className="w-4 h-4" />, label: "Est. Duration", value: `${serviceDuration.durationMinutes} minutes` },
                                { icon: <DollarSign className="w-4 h-4" />, label: "Price Range", value: serviceDuration.priceRange },
                                { icon: <User className="w-4 h-4" />, label: "Name", value: form.name },
                                { icon: <Phone className="w-4 h-4" />, label: "Phone", value: form.phone },
                                ...(form.email ? [{ icon: <Mail className="w-4 h-4" />, label: "Email", value: form.email }] : []),
                                ...(form.location ? [{ icon: <MapPin className="w-4 h-4" />, label: "Location", value: form.location }] : []),
                                ...(form.notes ? [{ icon: <FileText className="w-4 h-4" />, label: "Notes", value: form.notes }] : []),
                            ].map((row, i) => (
                                <div key={i} className="flex items-start gap-3 py-3 border-b border-white/5 last:border-0">
                                    <div className="text-teal-400 mt-0.5">{row.icon}</div>
                                    <div>
                                        <div className="text-xs text-blue-200/50 uppercase tracking-wider">{row.label}</div>
                                        <div className="text-white font-medium text-sm">{row.value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                            <p className="text-orange-200 text-sm">
                                After booking, a WhatsApp message will be sent to Geoffrey for confirmation. You'll receive a response within 30 minutes during business hours.
                            </p>
                        </div>

                        <div className="flex gap-3 mt-8">
                            <button onClick={() => setStep(2)}
                                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors">
                                Back
                            </button>
                            <button onClick={handleSubmit} disabled={submitting}
                                className="flex-1 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-400 text-white py-3.5 rounded-xl font-bold text-lg transition-all shadow-lg shadow-orange-500/25">
                                {submitting ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <MessageCircle className="w-5 h-5" />
                                )}
                                {submitting ? "Booking..." : "Confirm & Send WhatsApp"}
                            </button>
                        </div>
                    </div>
                )}

                {/* ─── STEP 4: Confirmation ─── */}
                {step === 4 && (
                    <div className="max-w-lg mx-auto text-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-10">
                        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="w-10 h-10 text-green-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h3>
                        {confirmationId && (
                            <p className="text-teal-300 text-sm font-mono mb-4">
                                Ref: #{confirmationId.slice(0, 8).toUpperCase()}
                            </p>
                        )}
                        <p className="text-blue-200/60 mb-8">
                            Your appointment has been submitted. Geoffrey will confirm via WhatsApp shortly. Check your messages!
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <button onClick={resetBooking}
                                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors">
                                Book Another
                            </button>
                            <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-semibold transition-colors">
                                <MessageCircle className="w-4 h-4" />
                                Open WhatsApp
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default BookingSection;
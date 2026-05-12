export const CONTACT = {
    name: "Oluwaseun Adeyemi",
    title: "Professional Plumber",
    email: "oluwaseun.plumbing@gmail.com",
    phone: "+2348030000000", // Replace with your actual Nigerian number
    whatsapp: "2348030000000", // Replace with your actual WhatsApp number (no plus sign)
    location: "Lagos, Nigeria",
    experience: 2,
    tagline: "Expert Plumbing Solutions in Lagos & Beyond",
    bio: "With 2 years of dedicated plumbing experience across Nigeria, I deliver reliable, high-quality plumbing solutions for homes and businesses. From emergency repairs to full installations, I bring professionalism and precision to every job.",
};

export const IMAGES = {
    hero: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856498461_269a8da3.jpg",
    profile: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856659625_96c8b6de.jpg",
};

export interface Service {
    id: number;
    title: string;
    description: string;
    icon: string;
}

export const SERVICES: Service[] = [
    { id: 1, title: "Pipe Installation", description: "New pipe installations for residential and commercial properties using quality materials.", icon: "pipe" },
    { id: 2, title: "Leak Repair", description: "Fast detection and repair of water leaks to prevent damage and save water bills.", icon: "leak" },
    { id: 3, title: "Drain Cleaning", description: "Professional unclogging and cleaning of drains, sinks, and sewer lines.", icon: "drain" },
    { id: 4, title: "Water Heater Services", description: "Installation, repair, and maintenance of water heaters and boilers.", icon: "heater" },
    { id: 5, title: "Bathroom Plumbing", description: "Complete bathroom plumbing including toilets, showers, bathtubs, and vanities.", icon: "bathroom" },
    { id: 6, title: "Kitchen Plumbing", description: "Sink installations, garbage disposals, dishwasher connections, and faucet repairs.", icon: "kitchen" },
    { id: 7, title: "Emergency Repairs", description: "24/7 emergency plumbing services for burst pipes, flooding, and urgent issues.", icon: "emergency" },
    { id: 8, title: "Water Tank Installation", description: "Overhead and underground water tank (e.g., Geepee, Storex) installation and plumbing connections.", icon: "tank" },
    { id: 9, title: "Sewer Line Repair", description: "Diagnosis and repair of sewer line blockages and damage.", icon: "sewer" },
    { id: 10, title: "Fixture Replacement", description: "Upgrade and replace old faucets, valves, toilets, and other plumbing fixtures.", icon: "fixture" },
];

export interface Project {
    id: number;
    title: string;
    category: string;
    description: string;
    location: string;
    image: string;
}

export const PROJECTS: Project[] = [
    { id: 1, title: "Modern Bathroom Renovation", category: "Bathroom", description: "Complete bathroom plumbing overhaul with new fixtures and piping.", location: "Ikeja", image: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856514794_2a67cf88.jpg" },
    { id: 2, title: "Luxury Shower Installation", category: "Bathroom", description: "High-pressure shower system with thermostatic mixer valve.", location: "Lekki", image: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856516330_d62c679e.jpg" },
    { id: 3, title: "Apartment Bathroom Refit", category: "Bathroom", description: "Full plumbing refit for a 3-bedroom apartment bathroom.", location: "Victoria Island", image: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856555259_172d96d2.png" },
    { id: 4, title: "Water Heater Setup", category: "Installation", description: "Solar water heater installation with backup electric system.", location: "Ikoyi", image: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856539408_55aefef4.png" },
    { id: 5, title: "Emergency Pipe Repair", category: "Repair", description: "Burst pipe emergency repair preventing major water damage.", location: "Surulere", image: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856554586_e4a81f9d.png" },
    { id: 6, title: "Commercial Restroom", category: "Commercial", description: "Full plumbing installation for a commercial office restroom.", location: "Lagos Island", image: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856522147_8209d935.jpg" },
    { id: 7, title: "Kitchen Sink Installation", category: "Kitchen", description: "Double basin stainless steel sink with modern faucet installation.", location: "Yaba", image: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856571285_9b268ed9.jpg" },
    { id: 8, title: "Under-Sink Plumbing", category: "Kitchen", description: "Complete under-sink pipe replacement and garbage disposal setup.", location: "Gbagada", image: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856571763_5620279d.jpg" },
    { id: 9, title: "Water Filtration System", category: "Installation", description: "Whole-house water filtration and purification system installation.", location: "Banana Island", image: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856641842_badfa1fd.png" },
    { id: 10, title: "Dishwasher Connection", category: "Kitchen", description: "Professional dishwasher plumbing connection with anti-flood valve.", location: "Magodo", image: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856574505_eeeea50d.jpg" },
    { id: 11, title: "Outdoor Plumbing", category: "Installation", description: "Garden irrigation system and outdoor tap installations.", location: "Festac Town", image: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856575787_a481d40d.jpg" },
    { id: 12, title: "Water Tank Plumbing", category: "Installation", description: "10,000L overhead tank installation with automatic pump system.", location: "Maryland", image: "https://d64gsuwffb70l.cloudfront.net/699c622af87b2f6aec61e9cc_1771856577008_80b8644e.jpg" },
];

export interface Testimonial {
    id: number;
    name: string;
    location: string;
    rating: number;
    text: string;
    service: string;
}

export const TESTIMONIALS: Testimonial[] = [
    { id: 1, name: "Amina Bello", location: "Ikeja", rating: 5, text: "Oluwaseun fixed our burst pipe within an hour of calling. Very professional and clean work. Highly recommended!", service: "Emergency Repair" },
    { id: 2, name: "Chukwudi Okafor", location: "Lekki", rating: 5, text: "Excellent bathroom renovation work. He was punctual, organized, and the quality of work exceeded our expectations.", service: "Bathroom Renovation" },
    { id: 3, name: "Fatima Abubakar", location: "Surulere", rating: 5, text: "Our kitchen sink had been leaking for weeks. Oluwaseun diagnosed and fixed the problem quickly. Fair pricing too!", service: "Leak Repair" },
    { id: 4, name: "Babatunde Ojo", location: "Ikoyi", rating: 4, text: "Great job installing our water heater. He explained everything clearly and left the workspace spotless.", service: "Water Heater" },
    { id: 5, name: "Ngozi Eze", location: "Victoria Island", rating: 5, text: "I've used Oluwaseun twice now for different plumbing needs. Consistent quality and very reliable. My go-to plumber!", service: "General Plumbing" },
    { id: 6, name: "Olayinka Johnson", location: "Maryland", rating: 5, text: "Installed a new water tank system for our apartment building. Professional work and completed on schedule.", service: "Tank Installation" },
    { id: 7, name: "Zainab Usman", location: "Yaba", rating: 4, text: "Quick response time and honest assessment. Didn't try to upsell unnecessary services. Very trustworthy.", service: "Drain Cleaning" },
    { id: 8, name: "Emeka Nwosu", location: "Lagos Island", rating: 5, text: "Oluwaseun handled our office restroom plumbing perfectly. Minimal disruption to our business operations.", service: "Commercial Plumbing" },
];

export const SERVICE_AREAS = [
    "Ikeja", "Lekki", "Victoria Island", "Ikoyi", "Surulere",
    "Yaba", "Gbagada", "Festac Town", "Magodo", "Maryland",
    "Lagos Island", "Ajah", "Oshodi", "Agege", "Apapa",
    "Ikorodu", "Badagry", "Epe", "Ogba", "Ojodu",
];

export const BUSINESS_HOURS = [
    { day: "Monday - Friday", hours: "7:00 AM - 7:00 PM" },
    { day: "Saturday", hours: "8:00 AM - 5:00 PM" },
    { day: "Sunday", hours: "Emergency Only" },
];

export const STATS = [
    { label: "Years Experience", value: "2+" },
    { label: "Projects Completed", value: "150+" },
    { label: "Happy Clients", value: "120+" },
    { label: "Areas Covered", value: "20+" },
];


export interface ServiceDuration {
    service: string;
    durationMinutes: number;
    priceRange: string;
}

export const SERVICE_DURATIONS: ServiceDuration[] = [
    { service: "Pipe Installation", durationMinutes: 120, priceRange: "₦15,000 - ₦50,000" },
    { service: "Leak Repair", durationMinutes: 60, priceRange: "₦10,000 - ₦25,000" },
    { service: "Drain Cleaning", durationMinutes: 60, priceRange: "₦10,000 - ₦20,000" },
    { service: "Water Heater Services", durationMinutes: 120, priceRange: "₦20,000 - ₦60,000" },
    { service: "Bathroom Plumbing", durationMinutes: 180, priceRange: "₦25,000 - ₦80,000" },
    { service: "Kitchen Plumbing", durationMinutes: 120, priceRange: "₦15,000 - ₦50,000" },
    { service: "Emergency Repairs", durationMinutes: 90, priceRange: "₦15,000 - ₦35,000" },
    { service: "Water Tank Installation", durationMinutes: 240, priceRange: "₦40,000 - ₦100,000" },
    { service: "Sewer Line Repair", durationMinutes: 150, priceRange: "₦30,000 - ₦80,000" },
    { service: "Fixture Replacement", durationMinutes: 60, priceRange: "₦10,000 - ₦30,000" },
];

export const TIME_SLOTS = [
    "07:00 AM", "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
    "05:00 PM", "06:00 PM",
];

export const SATURDAY_SLOTS = [
    "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
    "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
];

export interface Booking {
    id: string;
    client_name: string;
    client_phone: string;
    client_email?: string;
    service_type: string;
    booking_date: string;
    time_slot: string;
    duration_minutes: number;
    location?: string;
    notes?: string;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    created_at: string;
    updated_at: string;
}
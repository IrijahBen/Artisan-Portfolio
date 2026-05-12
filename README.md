

```markdown
# 🛠️ Oluwaseun Plumbing Services - Professional Portfolio

A modern, high-converting digital storefront and booking platform built for a professional plumbing business based in Lagos, Nigeria. This web application highlights the plumber's expertise, showcases completed projects, and provides a seamless, interactive way for clients to book appointments or request 24/7 emergency services.

## ✨ Key Features

* **High-Impact Hero Section:** Striking landing area with quick access to emergency services and a dynamic profile card displaying live business statistics.
* **Smart Booking System:** A custom multi-step booking engine connected to a Supabase backend. Users can select available dates, choose time slots, input locations, and trigger automated WhatsApp confirmations.
* **Dynamic Project Gallery:** Interactive portfolio gallery with category filtering and lightbox features to showcase high-quality images of past work.
* **Nationwide Coverage Map:** Visually engaging coverage area section detailing service locations across major Nigerian cities.
* **Floating Emergency Contact:** A persistent, animated WhatsApp chat widget ensuring users can instantly reach the business for emergencies.
* **Centralized Data Architecture:** All business data (pricing, services, testimonials, locations) is managed via a single TypeScript data file (`portfolioData.ts`), making the site incredibly easy to maintain and scale without touching UI components.

## 💻 Tech Stack

* **Frontend:** React, Next.js (App/Pages Router), TypeScript
* **Styling:** Tailwind CSS (Custom gradients, glassmorphism, animations)
* **Backend & Database:** Supabase (PostgreSQL)
* **Icons:** Lucide React
* **Deployment Ready:** Optimized for Vercel or Netlify

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites
Make sure you have Node.js installed on your machine.
* [Node.js](https://nodejs.org/en/) (v16.0 or higher recommended)

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/IrijahBen/Artisan-Portfolio.git](https://github.com/IrijahBen/Artisan-Portfolio.git)
   cd Artisan-Portfolio

```

2. **Install dependencies:**
```bash
npm install
# or
yarn install

```


3. **Set up Environment Variables:**
Create a `.env.local` file in the root directory and add your Supabase credentials (required for the booking system to work):
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

```


4. **Run the development server:**
```bash
npm run dev
# or
yarn dev

```


5. **Open your browser:**
Navigate to [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000) to see the application running.

## 📝 Customization Guide

This project is designed to be easily customized for any service-based artisan (Electricians, Carpenters, Cleaners, etc.).

To change the core details of the website, simply navigate to:
`src/data/portfolioData.ts`

From this single file, you can update:

* Contact Information (Name, Phone, WhatsApp, Email)
* Pricing & Service Durations
* Available Booking Time Slots
* Business Hours
* Client Testimonials
* Portfolio Images and Projects

## 📄 License

This project is open-source and available under the [MIT License](https://www.google.com/search?q=LICENSE).

```

```

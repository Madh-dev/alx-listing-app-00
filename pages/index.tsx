import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Head from "next/head";
import { PROPERTYLISTINGSAMPLE } from "@/constants";
import { PropertyProps } from "@/interfaces";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const filters = ["Top Villa", "Self Checkin", "Pet Friendly", "Luxury", "Countryside"];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="bg-cover bg-center h-[400px] flex flex-col justify-center items-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1505691938895-1758d7feb511')",
        }}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Find your favorite place here!
        </h1>
        <p className="text-lg md:text-xl">
          The best prices for over 2 million properties worldwide.
        </p>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto py-6 flex flex-wrap gap-3">
        {filters.map((filter) => (
          <span
            key={filter}
            className="px-4 py-2 bg-gray-100 rounded-full text-gray-700 cursor-pointer hover:bg-blue-100"
          >
            {filter}
          </span>
        ))}
      </section>

      {/* Property Listings */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-6">
        {PROPERTYLISTINGSAMPLE.map((property: PropertyProps, idx) => (
          <div
            key={idx}
            className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition"
          >
            <img
              src={property.image}
              alt={property.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold">{property.name}</h2>
              <p className="text-gray-500">
                {property.address.city}, {property.address.country}
              </p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-blue-600 font-bold">
                  ${property.price}/night
                </span>
                <span className="text-yellow-500">⭐ {property.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

// components/layout/Footer.tsx
import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 py-6 mt-10">
      <div className="max-w-7xl mx-auto text-center text-gray-500">
        <p>© {new Date().getFullYear()} StayFinder. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

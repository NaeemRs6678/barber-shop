"use client";
import React, { useState } from "react";

export default function EasypaisaQRPayment() {
  const [isOpen, setIsOpen] = useState(false);
 
  return (
    <>
      {/* ✅ Fixed Button (Bottom Left) */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 left-5 px-5 py-3 bg-green-600 text-white font-semibold rounded-full shadow-lg hover:bg-green-700 transition z-50"
      >
        Pay with Easypaisa
      </button>

      {/* ✅ Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-96 p-6 relative">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
            >
              ✕
            </button>

            {/* Title */}
            <h2 className="text-2xl font-bold text-center text-green-700 mb-2">
              Easypaisa Payment
            </h2>
            <p className="text-center text-gray-600 mb-5">
              Scan the QR code below to complete your payment
            </p>

            {/* Amount Input */}
        
            {/* QR Code (Dummy Image) */}
            <div className="flex justify-center mb-4">
              <img
                src="/images/qr-code.jpeg"
                alt="Easypaisa QR"
                className="w-60 rounded-lg border"
              />
            </div>

            {/* Scan Text */}
            <p className="text-center text-gray-700">
              Scan this QR using your{" "}
              <span className="font-semibold">Easypaisa App</span> to pay
            </p>

            {/* Footer */}
            <div className="text-center mt-5">
              <button
                onClick={() => setIsOpen(false)}
                className="mt-2 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

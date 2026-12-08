"use client";
import Image from "next/image";
import React, { useState } from "react";

const clients = [
  // { id: 8, name: "Anzara", image: "/client/anzara.png" },
  {
    id: 1,
    name: "J&H Holdings",
    image: "/client/24.jandhholdings-limited-logo.png",
  },
  {
    id: 2,
    name: "Aran Properties",
    image: "/client/25.Aran-Properties-logo.jpg",
  },
  { id: 3, name: "KDC", image: "/client/KDC-Logo.png" },
  { id: 4, name: "Sadakalo", image: "/client/Sadakalo.png" },
  { id: 5, name: "Shirtex", image: "/client/Shirtex.png" },
  // { id: 6, name: "The ICT Hub", image: "/client/The-ICT-hub-logo.png" },
  { id: 7, name: "Aesthetic Events", image: "/client/aesthetic_events.jpg" },

  { id: 9, name: "BD Patient Care", image: "/client/bd_patientcare.jpg" },
  { id: 10, name: "CDB Contracting LLC", image: "/client/cdbblack.png" },
  { id: 11, name: "Cotton Club", image: "/client/cottonclubiconlogo.png" },
  { id: 12, name: "Dally Shopping", image: "/client/ds-logo.png" },
  { id: 13, name: "Jameela Homes Spa", image: "/client/jameela.png" },
  { id: 14, name: "Manzar", image: "/client/manzar.png" },
  { id: 15, name: "Mithai", image: "/client/mithai_logo.png" },
  {
    id: 16,
    name: "Moonflower Tailoring",
    image: "/client/moonflowertailoring.png",
  },
  { id: 17, name: "Panshir Resort", image: "/client/panshiresort.png" },
  { id: 18, name: "Rongroop", image: "/client/rongroop.png" },
  {
    id: 19,
    name: "Splash Men Salon",
    image: "/client/splash-men-salon-logo.jpeg",
  },
  { id: 20, name: "Unicert Global", image: "/client/unicertglobal.png" },
  { id: 21, name: "ZSK Solution", image: "/client/zsksolution.png" },
];

function Client_list() {
  const [showAll, setShowAll] = useState(false);
  const visibleClients = showAll ? clients : clients.slice(0, 30);

  return (
    <div className="global-container mx-auto py-16 sm:py-24 lg:py-32 px-0 sm:px-0 lg:px-0">
      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4 sm:gap-6 md:gap-8 justify-items-center">
        {visibleClients.map((client, idx) => (
          <div
            key={client.id}
            className="flex flex-col items-center justify-center w-full max-w-[145px] sm:max-w-[180px] md:max-w-[200px] bg-white dark:bg-zinc-900 rounded-xl shadow p-2.5 sm:p-4"
          >
            <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full border border-[#e5e5e5] shadow bg-white flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-hidden mb-2 sm:mb-3">
              <Image
                src={client.image}
                alt={client.name}
                width={160}
                height={160}
                sizes="(max-width: 640px) 96px, (max-width: 768px) 128px, 160px"
                className="w-full h-full object-contain"
                priority={idx === 0}
              />
            </div>
            <h3 className="text-xs sm:text-sm md:text-md text-zinc-900 dark:text-white mb-0.5 sm:mb-1 paragraph text-center">
              {client.name}
            </h3>
          </div>
        ))}
      </div>

      {!showAll && clients.length > 30 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowAll(true)}
            className="px-6 py-2 bg-primary text-white rounded-lg font-semibold shadow hover:bg-primary/90 transition"
          >
            Show More Clients
          </button>
        </div>
      )}
    </div>
  );
}

export default Client_list;

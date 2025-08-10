// 'use client';
// import { useSearchParams } from 'next/navigation';
// import React from 'react';
// import { Button } from "@/components/ui/button";


// const DoctorCard = ({ doctor }) => {
//   if (!doctor) return null;

//   return (
//     <div className="flex flex-col sm:flex-row bg-white border border-gray-200 rounded-lg shadow-sm p-4 mb-6">
//       <img
//         src={doctor.image}
//         alt={doctor.name}
//         className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border border-gray-300"
//       />
//       <div className="ml-4 flex-1">
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between">
//           <div>
//             <h3 className="text-lg font-semibold text-gray-900">
//               {doctor.name}
//             </h3>
//             <p className="text-sm text-gray-700">{doctor.specialty}</p>
//             <p className="text-sm text-gray-500 mt-0.5">{doctor.location}</p>
//             <p className="text-sm text-gray-600 mt-0.5">
//               {doctor.experience} years experience overall
//             </p>
//             <p className="text-sm text-gray-600">
//               ₹{doctor.consultation_fee} Consultation fee at clinic
//             </p>
//    ,                        </div>

//           <div className="mt-2 sm:mt-0 flex flex-col sm:items-end">
//             {doctor.available_today && (
//               <span className="text-sm text-green-600 flex items-center gap-1 mb-1">
//                 📅 Available Today
//               </span>
//             )}
//             <button className="bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700 text-sm mb-1">
//               Book Clinic Visit
//             </button>
//             <button className="border border-blue-600 text-blue-600 px-4 py-1.5 rounded hover:bg-blue-50 text-sm">
//               Contact Clinic
//             </button>
//           </div>
//         </div>

//         <div className="flex items-center mt-3 text-sm text-gray-600">
//           <span className="bg-green-100 text-green-800 font-medium px-2 py-0.5 rounded mr-2">
//             👍 {doctor.rating}%
//           </span>
//           <span className="text-blue-600 underline cursor-pointer hover:text-blue-800">
//             {doctor.patientStories} Patient Stories
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// const DoctorCardPage = () => {
//   const searchParams = useSearchParams();
//   const query = searchParams.get('search')?.toLowerCase();

 
//   const doctors = [
//     {
//       name: 'Dr. Sheelavathi Natraj',
//       specialty: 'Dermatologist',
//       location: 'JP Nagar, Bangalore • Sapphire Skin And Aesthetics Clinic',
//       experience: 21,
//       consultation_fee: 800,
//       rating: 94,
//       patientStories: 1506,
//       available_today: true,
//       image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e'
//     },
//     {
//       name: 'Dr. Iswarya',
//       specialty: 'Dermatologist',
//       location: 'Jayanagar',
//       experience: 13,
//       consultation_fee: 800,
//       rating: 97,
//       patientStories: 159,
//       available_today: false,
//       image: 'https://thumbs.dreamstime.com/b/smiling-medical-doctor-woman-stethoscope-isolated-over-white-background-35552912.jpg' 
//     },
//     {
//       name: "Dr. Ravi Kumar",
//       specialty: "Neurologist", 
//       location: "Whitefield, Bangalore",
//       experience: 12,
//       consultation_fee: 1200, 
//       rating: 88,
//       patientStories: 950,    
//       available_today: true,  
//       image: "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small_2x/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg"
//     }
//   ];

  
//   const filteredDoctors = query
//     ? doctors.filter(
//         (doctor) =>
//           doctor.name?.toLowerCase().includes(query) ||
//           doctor.specialty?.toLowerCase().includes(query)
//       )
//     : doctors;

//   return (
//     <div className="max-w-5xl mx-auto px-4 py-6">
//       <header className="bg-white text-black px-8 py-4 flex items-center justify-between shadow-md">
//         <img
//           className="h-6"
//           src="https://www.peakxv.com/wp-content/uploads/sites/2/2022/03/logo_practo.png"
//           alt="Practo Logo"
//         />
//         <nav className="hidden sm:flex items-center space-x-12">
//           <a href="#" className="font-semibold text-blue-900 relative">
//             Find Doctors
//             <span className="absolute left-0 -bottom-1 w-full h-1 bg-blue-500 rounded-sm"></span>
//           </a>
//           <a href="#" className="font-semibold text-black hover:text-blue-800">Video Consult</a>
//           <a href="#" className="font-semibold text-black hover:text-blue-800">Surgeries</a>
//         </nav>
//         <Button variant="outline">Login / Signup</Button>
//       </header>

//       <h2 className="text-xl sm:text-2xl font-bold text-gray-800 my-6">
//         {query && filteredDoctors
//           ? `${filteredDoctors.length} Doctor${filteredDoctors.length !== 1 ? 's' : ''} available for "${query}"`
//           : '29 Dermatologists available in JP Nagar, Bangalore'}
//       </h2>

//       {filteredDoctors.length > 0 ? (
//         filteredDoctors.map((doctor, index) => (
//           <DoctorCard key={index} doctor={doctor} />
//         ))
//       ) : (
//         <p className="text-gray-500">No doctors found matching your search.</p>
//       )}
//     </div>
//   );
// };

// export default DoctorCardPage;

"use client";

import React, { useEffect, useState } from "react";

const DoctorCard = ({ doctor }) => (
  <div className="flex flex-col sm:flex-row bg-white border border-gray-200 rounded-lg shadow-sm p-4 mb-6">
    <img
      src={doctor.image}
      alt={doctor.name}
      className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border border-gray-300"
    />
    <div className="ml-4 flex-1">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
          <p className="text-sm text-gray-700">{doctor.specialty}</p>
          <p className="text-sm text-gray-500 mt-0.5">{doctor.location}</p>
          <p className="text-sm text-gray-600 mt-0.5">
            {doctor.experience} years experience overall
          </p>
          <p className="text-sm text-gray-600">
            ₹{doctor.consultation_fee} Consultation fee at clinic
          </p>
        </div>

        <div className="mt-2 sm:mt-0 flex flex-col sm:items-end">
          {doctor.available_today && (
            <span className="text-sm text-green-600 flex items-center gap-1 mb-1">
              📅 Available Today
            </span>
          )}
          <button className="bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700 text-sm mb-1">
            Book Clinic Visit
          </button>
          <button className="border border-blue-600 text-blue-600 px-4 py-1.5 rounded hover:bg-blue-50 text-sm">
            Contact Clinic
          </button>
        </div>
      </div>

      <div className="flex items-center mt-3 text-sm text-gray-600">
        <span className="bg-green-100 text-green-800 font-medium px-2 py-0.5 rounded mr-2">
          👍 {doctor.rating}%
        </span>
        <span className="text-blue-600 underline cursor-pointer hover:text-blue-800">
          {doctor.patientStories} Patient Stories
        </span>
      </div>
    </div>
  </div>
);

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("http://localhost:9090/DoctorDetails", {
          cache: "no-store",
        });
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        const data = await res.json();
        setDoctors(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <header className="bg-white text-black px-8 py-4 flex items-center justify-between shadow-md">
        <img
          className="h-6"
          src="https://www.peakxv.com/wp-content/uploads/sites/2/2022/03/logo_practo.png"
          alt="Practo Logo"
        />
        <nav className="hidden sm:flex items-center space-x-12">
          <a href="#" className="font-semibold text-blue-900 relative">
            Find Doctors
            <span className="absolute left-0 -bottom-1 w-full h-1 bg-blue-500 rounded-sm"></span>
          </a>
          <a href="#" className="font-semibold text-black hover:text-blue-800">
            Video Consult
          </a>
          <a href="#" className="font-semibold text-black hover:text-blue-800">
            Surgeries
          </a>
        </nav>
        <button className="border border-gray-300 px-4 py-1.5 rounded hover:bg-gray-100 text-sm">
          Login / Signup
        </button>
      </header>

      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 my-6">
        {loading
          ? "Loading doctors..."
          : `${doctors.length} Doctor${doctors.length !== 1 ? "s" : ""} available`}
      </h2>

      {error && <p className="text-red-500">Error: {error}</p>}

      {!loading &&
        !error &&
        doctors.map((doctor, index) => (
          <DoctorCard key={index} doctor={doctor} />
        ))}

      {!loading && !error && doctors.length === 0 && (
        <p className="text-gray-500">No doctors found.</p>
      )}
    </div>
  );
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/doctors',
        destination: 'http://localhost:9090/DoctorDetails', // Your backend API
      },
    ];
  },
};

export default nextConfig;

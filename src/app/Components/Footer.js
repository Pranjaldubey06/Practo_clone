import { FaComments, FaShoppingCart, FaNotesMedical, FaFlask, FaBookOpen, FaBriefcase } from "react-icons/fa";

const services = [
  { icon: <FaComments size={24} />, label: "Consult with a doctor" },
  { icon: <FaShoppingCart size={24} />, label: "Order Medicines" },
  { icon: <FaNotesMedical size={24} />, label: "View medical records" },
  {
    icon: (
      <div className="relative flex items-center gap-1">
        <FaFlask size={24} />
        <span className="absolute top-[-8px] right-[-32px] bg-green-500 text-white text-xs px-1 rounded">New</span>
      </div>
    ),
    label: "Book test",
  },
  { icon: <FaBookOpen size={24} />, label: "Read articles" },
  { icon: <FaBriefcase size={24} />, label: "For healthcare providers" },
];

const Footer= () => {
  return (
    <div className="bg-[#1e236a] text-gray-500 py-10">
      <div className="max-w-7xl mx-auto flex justify-between items-center ">
        {services.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center px-10 border-r border-gray-400 last:border-none text-sm text-center"
          >
            {item.icon}
            <span className="mt-2">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Footer;

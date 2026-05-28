import React from "react";
import contactUs from "../assets/contactus.jpg";

function ContactPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <img src={contactUs} alt="contact" />
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              DS SPICECO PVT. LTD.
            </h2>
            <p className="text-gray-600 mb-2">
              DS Headquarters, C, 6-10, Dharampal Satyapal (DS) Road, Sector -
              67, Noida - 201309
            </p>
            <p className="text-red-500 font-medium">Office</p>
            <p className="text-gray-600 mb-4">0120-4032200</p>
            <p className="text-red-500 font-medium">Email</p>
            <p className="text-gray-600">foods@dsgroup.com</p>
          </div>

          {/* Consumer Care Info */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Consumer Care Helpline No.
            </h2>
            <p className="text-gray-600 mb-2">0120-4832860</p>
            <p className="text-red-500 font-medium">Google Map</p>
            <a href="#" className="text-red-500 underline">
              Click Here
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">CPC</h2>
            <p className="text-red-500 font-medium">Helpline No.</p>
            <p className="text-gray-600 mb-4">9717399616</p>
            <p className="text-red-500 font-medium">Email</p>
            <p className="text-gray-600">chandra.srivastav@dsgroup.com</p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">CSD</h2>
            <p className="text-red-500 font-medium">Helpline No.</p>
            <p className="text-gray-600 mb-4">8800988225</p>
            <p className="text-red-500 font-medium">Email</p>
            <p className="text-gray-600">ravi.upreti@dsgroup.com</p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6 flex flex-col justify-between">
            <button className="border border-red-500 text-red-500 px-4 py-2 rounded hover:bg-red-500 hover:text-white transition">
              BULK BUY →
            </button>
            <p className="text-gray-600 mt-4 text-sm">
              *bulk order is equal to 10kg or more
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;

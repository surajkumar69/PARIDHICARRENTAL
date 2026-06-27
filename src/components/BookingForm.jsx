import { useState } from 'react';
import { Send, MessageSquare } from 'lucide-react';

const VEHICLES = [
  "Maruti Dzire",
  "Toyota Innova Crysta",
  "Maruti Ertiga",
  "Tempo Traveller 17 Seater",
  "Tempo Traveller 20 Seater",
  "Tempo Traveller 26 Seater",
  "Force Urbania"
];

export default function BookingForm({ initialVehicle = '', onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickupLocation: '',
    dropLocation: '',
    pickupDate: '',
    pickupTime: '',
    vehicle: initialVehicle || VEHICLES[0],
    message: ''
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Validate fields
    if (!formData.name || !formData.phone || !formData.pickupLocation || !formData.pickupDate) {
      alert("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    // Format WhatsApp message
    const whatsappMessage = `🚗 New Booking Request
Name: ${formData.name}
Phone: ${formData.phone}
Pickup Location: ${formData.pickupLocation}
Drop Location: ${formData.dropLocation || 'Not Specified'}
Pickup Date: ${formData.pickupDate}
Pickup Time: ${formData.pickupTime || 'Not Specified'}
Vehicle: ${formData.vehicle}
Message: ${formData.message || 'No additional message'}`;

    // Target WhatsApp link (owner phone: +91 9340590019)
    const formattedPhone = "919340590019";
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${formattedPhone}&text=${encodeURIComponent(whatsappMessage)}`;

    // Delay slightly to show visual submission state, then open in new window
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setLoading(false);
      if (onSuccess) onSuccess();
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Full Name <span className="text-luxury-gold">*</span>
          </label>
          <input
            type="text"
            name="name"
            required
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl focus:border-luxury-gold focus:outline-none text-white text-sm placeholder:text-slate-600 transition-colors"
          />
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Phone Number <span className="text-luxury-gold">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            required
            placeholder="Enter 10-digit number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl focus:border-luxury-gold focus:outline-none text-white text-sm placeholder:text-slate-600 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Pickup Location */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Pickup Location <span className="text-luxury-gold">*</span>
          </label>
          <input
            type="text"
            name="pickupLocation"
            required
            placeholder="e.g. Indore Airport, Vijay Nagar"
            value={formData.pickupLocation}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl focus:border-luxury-gold focus:outline-none text-white text-sm placeholder:text-slate-600 transition-colors"
          />
        </div>

        {/* Drop Location */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Drop Location
          </label>
          <input
            type="text"
            name="dropLocation"
            placeholder="e.g. Ujjain, Bhopal, Indore local"
            value={formData.dropLocation}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl focus:border-luxury-gold focus:outline-none text-white text-sm placeholder:text-slate-600 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Pickup Date */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Pickup Date <span className="text-luxury-gold">*</span>
          </label>
          <input
            type="date"
            name="pickupDate"
            required
            value={formData.pickupDate}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl focus:border-luxury-gold focus:outline-none text-white text-sm transition-colors"
          />
        </div>

        {/* Pickup Time */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Pickup Time
          </label>
          <input
            type="time"
            name="pickupTime"
            value={formData.pickupTime}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl focus:border-luxury-gold focus:outline-none text-white text-sm transition-colors"
          />
        </div>

        {/* Vehicle Selection */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Select Vehicle
          </label>
          <select
            name="vehicle"
            value={formData.vehicle}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl focus:border-luxury-gold focus:outline-none text-white text-sm transition-colors"
          >
            {VEHICLES.map((vehicleName) => (
              <option key={vehicleName} value={vehicleName} className="bg-slate-900 text-white">
                {vehicleName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
          Special Notes / Message
        </label>
        <textarea
          name="message"
          rows="3"
          placeholder="e.g. Wedding booking details, luggage requirement, baby seat..."
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl focus:border-luxury-gold focus:outline-none text-white text-sm placeholder:text-slate-600 transition-colors resize-none"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full mt-2 py-4 px-6 rounded-xl bg-gradient-to-r from-yellow-500 via-luxury-gold to-yellow-300 hover:from-yellow-400 hover:to-yellow-300 text-luxury-black font-bold text-sm tracking-wider uppercase flex items-center justify-center space-x-2 transition-all hover:shadow-lg hover:shadow-luxury-gold/20 duration-300 active:scale-[0.99] disabled:opacity-60"
      >
        {loading ? (
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-luxury-black border-t-transparent" />
        ) : (
          <>
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Book via WhatsApp Now</span>
          </>
        )}
      </button>
    </form>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();

  // --- Customer form state ---
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    city: "",
  });

  const [loading, setLoading] = useState(false);
  const [paymentType, setPaymentType] = useState("BOOKING_AMOUNT");

  // --- Property (auto-filled) ---
  const property = {
    propertyId: "amber-1bhk-101",
    propertyType: "1 BHK Apartment",
    price: 60000,
    currency: "AED",
    bookingAmount: 10000,
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckout = async () => {
    setLoading(true);

    const payload = {
      customerName: form.name,
      email: form.email,
      phone: form.phone,
      country: form.country,
      city: form.city,

      propertyId: property.propertyId,
      propertyType: property.propertyType,
      price: property.price,
      currency: property.currency,

      paymentType,
      bookingAmount: property.bookingAmount,
    };

    try {
      const res = await fetch("https://your-backend.com/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      // Backend should return a payment URL
      window.location.href = data.paymentUrl;
    } catch (error) {
      alert("Payment failed. Try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* LEFT: FORM */}
        <div>
          <h2 className="text-2xl font-bold text-[#002262] mb-4">
            Checkout Details
          </h2>

          <input
            name="name"
            placeholder="Full Name"
            className="w-full border p-3 rounded-lg mb-3"
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email"
            type="email"
            className="w-full border p-3 rounded-lg mb-3"
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            className="w-full border p-3 rounded-lg mb-3"
            onChange={handleChange}
          />

          <input
            name="country"
            placeholder="Country"
            className="w-full border p-3 rounded-lg mb-3"
            onChange={handleChange}
          />

          <input
            name="city"
            placeholder="City"
            className="w-full border p-3 rounded-lg mb-3"
            onChange={handleChange}
          />

          <h3 className="font-semibold mt-4 mb-2">Payment Type</h3>

          <label className="block mb-2">
            <input
              type="radio"
              checked={paymentType === "BOOKING_AMOUNT"}
              onChange={() => setPaymentType("BOOKING_AMOUNT")}
            />
            <span className="ml-2">Pay Booking Amount (AED 10,000)</span>
          </label>

          <label className="block mb-4">
            <input
              type="radio"
              checked={paymentType === "FULL_PAYMENT"}
              onChange={() => setPaymentType("FULL_PAYMENT")}
            />
            <span className="ml-2">Pay Full Amount (AED 60,000)</span>
          </label>

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full bg-[#0F2C59] hover:bg-[#FCBA01] text-white py-3 rounded-full font-semibold"
          >
            {loading ? "Processing..." : "Proceed to Payment"}
          </button>
        </div>

        {/* RIGHT: ORDER SUMMARY */}
        <div className="bg-gray-50 p-6 rounded-lg border">
          <h3 className="text-xl font-bold mb-4">Order Summary</h3>

          <p><strong>Property:</strong> Amber Tower</p>
          <p><strong>Unit Type:</strong> {property.propertyType}</p>
          <p><strong>Price:</strong> {property.price} {property.currency}</p>

          <hr className="my-4" />

          {paymentType === "BOOKING_AMOUNT" ? (
            <p className="text-lg font-bold text-[#002262]">
              Pay Now: AED {property.bookingAmount}
            </p>
          ) : (
            <p className="text-lg font-bold text-[#002262]">
              Pay Now: AED {property.price}
            </p>
          )}
        </div>

      </div>
    </div>
  );
}

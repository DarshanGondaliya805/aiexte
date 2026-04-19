import { useCart } from "../../components/userside/cart/CartContext";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CartPage() {
  const { cart, clearCart } = useCart();

  // ✅ Dummy fallback (for testing UI)
  const dummyPlan = {
    id: 999,
    name: "AiX Ready",
    price: 1986,
    description: "Level Up: Implement AI",
    features: [
      "Hands-on Practical Workshop",
      "Prompt strategy for best output",
      "Claude",
    ],
    highlight: "Most Popular plan with implementation focus",
  };

  const plan = cart || dummyPlan;

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    const res = await loadRazorpay();

    if (!res) {
      alert("Razorpay failed");
      return;
    }

    const options = {
      key: "rzp_test_xxxxxxxx",
      amount: plan.price * 100,
      currency: "INR",
      name: "Ai Extensive",
      description: plan.name,

      handler: function (response: any) {
        console.log("Payment success:", response);
        alert("Payment Successful 🎉");
        clearCart();
      },

      theme: {
        color: "#265D85",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-10 text-[#265D85]">
        Your Cart
      </h1>

      <div className="max-w-md mx-auto">
        
        {/* PLAN CARD */}
        <div className="relative bg-white rounded-3xl shadow-xl border overflow-hidden">

          {/* Highlight Badge */}
          {plan.highlight && (
            <div className="absolute top-4 right-4 bg-orange-100 text-orange-600 text-xs px-3 py-1 rounded-full">
              🎁 {plan.highlight}
            </div>
          )}

          {/* Header */}
          <div className="bg-gradient-to-br from-[#265D85] to-[#1e4b6b] text-white p-6 rounded-t-3xl">
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="text-sm opacity-90 mt-1">{plan.description}</p>

            <p className="text-4xl font-bold mt-4">
              ₹{plan.price}/-
            </p>
          </div>

          {/* Features */}
          <div className="p-6 space-y-3">
            {plan.features.map((feature: string, index: number) => (
              <div key={index} className="flex items-start gap-2 text-gray-700">
                <span className="text-green-500 mt-1">✔</span>
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="p-6 pt-0">
            <button
              onClick={handlePayment}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#FC8818] to-[#265D85] text-white font-semibold shadow hover:shadow-lg transition"
            >
              Pay Now →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
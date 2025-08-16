import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Camera, MessageCircle, Music, Video, Lock, DollarSign, Image, Settings, Upload, BarChart, User, ShieldCheck } from "lucide-react";

export default function MyCelebAppMockup() {
  const [role, setRole] = React.useState("manager"); // "manager" | "alisha"
  const [bookingStage, setBookingStage] = React.useState<"form" | "payment" | "success">("form");
  const [paymentMethod, setPaymentMethod] = React.useState<"mtn" | "airtel" | "bank" | "paypal" | "">("");
  const [bookedDates, setBookedDates] = React.useState<string[]>(["2025-08-25", "2025-09-07"]);
  const [selectedDate, setSelectedDate] = React.useState<string>("");

  // Helpers
  const pad = (n: number) => n.toString().padStart(2, "0");
  const iso = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;
  const isBooked = (dIso: string) => bookedDates.includes(dIso);

  const handleConfirmPayment = () => {
    if (selectedDate && !bookedDates.includes(selectedDate)) {
      setBookedDates(prev => [...prev, selectedDate]);
    }
    setBookingStage("success");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-black to-purple-800 text-white p-4">
      {/* Splash Screen */}
      <div className="flex flex-col items-center justify-center h-screen text-center">
        <h1 className="text-4xl font-extrabold mb-6">✨ MyCelebApp ✨</h1>
        <p className="text-lg mb-8">Follow DJ Alisha – Your Exclusive Backstage Pass</p>
        <div className="flex gap-4">
          <Button className="bg-purple-600 hover:bg-purple-700 rounded-2xl px-6 py-3 text-lg">Enter as Fan</Button>
          <Button className="bg-yellow-500 hover:bg-yellow-600 rounded-2xl px-6 py-3 text-lg text-black">Enter as Manager</Button>
        </div>
      </div>

      {/* Fan Side */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Home Feed</h2>
        <Card className="bg-purple-700 rounded-2xl mb-6 shadow-xl">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <Camera className="text-yellow-400" />
              <p className="font-semibold">Morning Gym Session 💪🏽</p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1599058917212-d750089bc07c?auto=format&fit=crop&w=800&q=80"
              alt="Gym"
              className="rounded-xl mb-3"
            />
            <p className="text-sm opacity-80">DJ Alisha putting in work before tonight’s gig! 🔥</p>
          </CardContent>
        </Card>
      </div>

      {/* Events & Gigs */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Upcoming Gigs</h2>
        <Card className="bg-purple-700 rounded-2xl mb-6 shadow-xl">
          <CardContent className="p-4">
            <Calendar className="text-pink-400 mb-2" />
            <p className="font-semibold">Sat, 25th August – Guvnor Kampala</p>
            <Button className="mt-3 bg-yellow-500 text-black rounded-xl">Book Now</Button>
            <div className="mt-4 text-xs opacity-80">Legend: <span className="text-green-300">■ Free</span> • <span className="text-yellow-300">■ Selected</span> • <span className="text-red-300">■ Booked</span></div>
          </CardContent>
        </Card>
      </div>

      {/* Booking Flow */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Book DJ Alisha</h2>
        <Card className="bg-purple-700 rounded-2xl shadow-xl">
          <CardContent className="p-4 space-y-4">
            {bookingStage === "form" && (
              <>
                {/* Availability Calendar for Aug 2025 (1–31) */}
                <div className="bg-black/40 rounded-2xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">August 2025</h3>
                    <p className="text-xs opacity-70">Tap a free day to select</p>
                  </div>
                  <div className="grid grid-cols-7 gap-2">
                    {[...Array(31)].map((_, i) => {
                      const day = i + 1;
                      const dIso = iso(2025, 8, day);
                      const booked = isBooked(dIso);
                      const selected = selectedDate === dIso;
                      const cls = booked
                        ? "bg-red-600/70 cursor-not-allowed"
                        : selected
                        ? "bg-yellow-400 text-black"
                        : "bg-green-700 hover:bg-green-600";
                      return (
                        <button
                          key={dIso}
                          className={`rounded-xl px-2 py-3 text-center text-sm transition ${cls}`}
                          disabled={booked}
                          onClick={() => setSelectedDate(dIso)}
                          title={booked ? "Booked" : "Free"}
                        >
                          <div className="text-[10px] opacity-80">Aug</div>
                          <div className="text-lg font-bold leading-none">{day}</div>
                          <div className="text-[10px] opacity-80">{booked ? "Booked" : selected ? "Selected" : "Free"}</div>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs opacity-80 mt-2">Booked: {bookedDates.join(", ") || "None"}</p>
                </div>

                {/* Basic Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input type="text" placeholder="Your Name" className="w-full rounded-lg p-2 text-black" />
                  <input type="text" placeholder="Event Type (Club / Wedding / Corporate)" className="w-full rounded-lg p-2 text-black" />
                  <input type="text" value={selectedDate} readOnly placeholder="Selected Date" className="w-full rounded-lg p-2 text-black opacity-80" />
                  <input type="text" placeholder="Budget (UGX / USD)" className="w-full rounded-lg p-2 text-black" />
                </div>
                <Button onClick={() => setBookingStage("payment")} disabled={!selectedDate} className={`w-full rounded-xl ${selectedDate ? "bg-green-500" : "bg-gray-500 cursor-not-allowed"}`}>Proceed to Payment</Button>
                <p className="text-xs opacity-80">Note: After confirmation, the selected date is automatically blocked.</p>
              </>
            )}

            {bookingStage === "payment" && (
              <>
                <h3 className="font-semibold mb-3">Choose Payment Method</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <Button onClick={() => setPaymentMethod("mtn")} className={`rounded-xl ${paymentMethod==='mtn'?'bg-yellow-500 text-black':'bg-black/40'}`}>MTN MoMo</Button>
                  <Button onClick={() => setPaymentMethod("airtel")} className={`rounded-xl ${paymentMethod==='airtel'?'bg-yellow-500 text-black':'bg-black/40'}`}>Airtel Money</Button>
                  <Button onClick={() => setPaymentMethod("bank")} className={`rounded-xl ${paymentMethod==='bank'?'bg-yellow-500 text-black':'bg-black/40'}`}>Bank Transfer</Button>
                  <Button onClick={() => setPaymentMethod("paypal")} className={`rounded-xl ${paymentMethod==='paypal'?'bg-yellow-500 text-black':'bg-black/40'}`}>PayPal / Card</Button>
                </div>
                {paymentMethod && (
                  <div className="bg-black/40 rounded-xl p-3 text-sm mt-3">
                    {paymentMethod==='mtn' && (
                      <>
                        <p className="font-semibold mb-1">MTN MoMo</p>
                        <p>Send to: <span className="font-semibold">0787602360 (Peter Wacha)</span></p>
                        <p>Ref: <span className="font-semibold">ALISHA-{new Date().getTime().toString().slice(-6)}</span></p>
                      </>
                    )}
                    {paymentMethod==='airtel' && (
                      <>
                        <p className="font-semibold mb-1">Airtel Money</p>
                        <p>Send to: <span className="font-semibold">0704650600 (Peter Wacha)</span></p>
                        <p>Ref: <span className="font-semibold">ALISHA-{new Date().getTime().toString().slice(-6)}</span></p>
                      </>
                    )}
                    {paymentMethod==='bank' && (
                      <>
                        <p className="font-semibold mb-1">Bank Transfer</p>
                        <p>Account Name: <span className="font-semibold">TAGU (Talent-Group-U-Ltd)</span></p>
                        <p>Proof to: <span className="font-semibold">peter.wacha@yellowhaven.com</span></p>
                      </>
                    )}
                    {paymentMethod==='paypal' && (
                      <>
                        <p className="font-semibold mb-1">PayPal / Card</p>
                        <p>Use the button below for secure checkout.</p>
                        <Button className="mt-2 bg-blue-500 rounded-xl">Open Checkout</Button>
                      </>
                    )}
                  </div>
                )}
                <div className="flex gap-2">
                  <Button onClick={()=>setBookingStage("form")} variant="ghost" className="rounded-xl">Back</Button>
                  <Button onClick={handleConfirmPayment} className="bg-green-500 flex-1 rounded-xl">Confirm Payment</Button>
                </div>
              </>
            )}

            {bookingStage === "success" && (
              <div className="text-center">
                <h3 className="text-xl font-bold mb-2">🎉 Booking Received!</h3>
                <p className="opacity-90 mb-3">Your selected date <span className="font-semibold">{selectedDate}</span> has been reserved and blocked.</p>
                <Button onClick={()=>{setBookingStage("form"); setPaymentMethod(""); setSelectedDate("");}} className="bg-purple-600 rounded-xl">Make Another Booking</Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* VIP Membership */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">VIP Membership ✨</h2>
        <Card className="bg-purple-700 rounded-2xl shadow-xl">
          <CardContent className="p-4">
            <Lock className="text-red-400 mb-2" />
            <p className="mb-4">Backstage videos, live chats, exclusive drops & mixes only for VIPs.</p>
            <Button className="bg-yellow-500 text-black rounded-xl w-full">Subscribe Now</Button>
          </CardContent>
        </Card>
      </div>

      {/* Gallery */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Gallery</h2>
        <div className="grid grid-cols-2 gap-3">
          <img src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=400&q=80" alt="Fashion" className="rounded-xl" />
          <img src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80" alt="Lifestyle" className="rounded-xl" />
          <img src="https://images.unsplash.com/photo-1485579149621-3123dd979885?auto=format&fit=crop&w=400&q=80" alt="DJ Booth" className="rounded-xl" />
          <img src="https://images.unsplash.com/photo-1515169067865-5387ec356754?auto=format&fit=crop&w=400&q=80" alt="Backstage" className="rounded-xl" />
        </div>
      </div>

      {/* AI Fan Chat */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Chat with Alisha (AI Mode)</h2>
        <Card className="bg-purple-700 rounded-2xl shadow-xl">
          <CardContent className="p-4">
            <MessageCircle className="text-blue-400 mb-2" />
            <div className="bg-black/50 rounded-xl p-3 mb-3 text-sm">Fan: Hey Alisha, are you excited for Guvnor?</div>
            <div className="bg-yellow-500/90 text-black rounded-xl p-3 text-sm">Alisha (AI): Always excited for my Guvnor fam 🔥 Kampala, get ready!</div>
            <input type="text" placeholder="Type your message…" className="w-full mt-3 rounded-lg p-2 text-black" />
          </CardContent>
        </Card>
      </div>

      {/* Manager/Admin Dashboard */}
      <div className="mt-16">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-3xl font-bold text-yellow-400">Dashboard</h2>
          {/* Role Toggle */}
          <div className="bg-black/40 rounded-2xl p-1 flex gap-1 border border-purple-700">
            <Button
              onClick={() => setRole("alisha")}
              className={`rounded-2xl px-4 py-2 text-sm ${role === "alisha" ? "bg-yellow-500 text-black" : "bg-transparent"}`}
            >
              View as Alisha
            </Button>
            <Button
              onClick={() => setRole("manager")}
              className={`rounded-2xl px-4 py-2 text-sm ${role === "manager" ? "bg-purple-600" : "bg-transparent"}`}
            >
              View as Manager
            </Button>
          </div>
        </div>
        <p className="opacity-80 mb-6 flex items-center gap-2 text-sm">
          <ShieldCheck className="text-green-400" />
          Currently viewing as <span className="font-semibold">{role === "manager" ? "Manager (Peter)" : "DJ Alisha"}</span>
        </p>

        {/* Shared: Bookings Overview */}
        <Card className="bg-black/50 rounded-2xl shadow-xl mb-6">
          <CardContent className="p-4">
            <Calendar className="text-pink-400 mb-2" />
            <h3 className="font-semibold mb-3">Bookings Overview</h3>
            <ul className="space-y-2 text-sm">
              <li>✔ Confirmed: 3 (This Week)</li>
              <li>⏳ Pending: 2</li>
              <li>❌ Declined: 1</li>
            </ul>
            {role === "alisha" && (
              <p className="text-xs mt-3 opacity-75">Tip: Tap a booking to see call sheets, dress code & arrival times.</p>
            )}
          </CardContent>
        </Card>

        {/* Content Manager (Alisha + Manager) */}
        <Card className="bg-black/50 rounded-2xl shadow-xl mb-6">
          <CardContent className="p-4">
            <Upload className="text-green-400 mb-2" />
            <h3 className="font-semibold mb-3">Content Manager</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button className="bg-purple-600 rounded-xl w-full">Upload Post</Button>
              <Button className="bg-purple-600 rounded-xl w-full">Schedule Post</Button>
            </div>
            {role === "manager" && (
              <p className="text-xs mt-3 opacity-75">Manager note: Scheduled posts auto-crosspost to website & socials.</p>
            )}
          </CardContent>
        </Card>

        {/* Finance Tracker (Manager only) OR Insights (Alisha) */}
        {role === "manager" ? (
          <Card className="bg-black/50 rounded-2xl shadow-xl mb-6">
            <CardContent className="p-4">
              <BarChart className="text-yellow-400 mb-2" />
              <h3 className="font-semibold mb-3">Finance Tracker</h3>
              <p className="text-sm mb-1">Total Revenue: UGX 25,000,000</p>
              <p className="text-sm mb-1">TAGU Share (30%): UGX 7,500,000</p>
              <Button className="bg-yellow-500 text-black rounded-xl w-full mt-3">Export Report (PDF)</Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-black/50 rounded-2xl shadow-xl mb-6">
            <CardContent className="p-4">
              <BarChart className="text-green-400 mb-2" />
              <h3 className="font-semibold mb-3">Performance Insights</h3>
              <ul className="text-sm space-y-1">
                <li>🔥 Top city this week: Kampala</li>
                <li>👗 Most saved post: Friday fashion look</li>
                <li>🎟️ Most requested: Corporate events</li>
              </ul>
              <Button className="bg-purple-600 rounded-xl w-full mt-3">View Fan Messages</Button>
            </CardContent>
          </Card>
        )}

        {/* User Control - Only Alisha & Manager */}
        <Card className="bg-black/50 rounded-2xl shadow-xl">
          <CardContent className="p-4">
            <User className="text-blue-300 mb-2" />
            <h3 className="font-semibold mb-3">User Access Control</h3>
            <p className="text-sm mb-2">Active Users:</p>
            <ul className="text-sm space-y-1">
              <li>👩 DJ Alisha – Artist Access</li>
              <li>👨 Manager (Peter) – Full Admin Access</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/70 backdrop-blur-lg border-t border-purple-700 flex justify-around p-3">
        <Button variant="ghost" className="flex flex-col items-center text-white">
          <Video />
          <span className="text-xs">Feed</span>
        </Button>
        <Button variant="ghost" className="flex flex-col items-center text-white">
          <Calendar />
          <span className="text-xs">Gigs</span>
        </Button>
        <Button variant="ghost" className="flex flex-col items-center text-white">
          <DollarSign />
          <span className="text-xs">Book</span>
        </Button>
        <Button variant="ghost" className="flex flex-col items-center text-white">
          <Lock />
          <span className="text-xs">VIP</span>
        </Button>
        <Button variant="ghost" className="flex flex-col items-center text-white">
          <Image />
          <span className="text-xs">Gallery</span>
        </Button>
        <Button variant="ghost" className="flex flex-col items-center text-white">
          <MessageCircle />
          <span className="text-xs">Chat</span>
        </Button>
        <Button variant="ghost" className="flex flex-col items-center text-white">
          <Settings />
          <span className="text-xs">Admin</span>
        </Button>
      </div>
    </div>
  );
}

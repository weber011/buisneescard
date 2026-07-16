"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Share2,
  Download,
  Calendar,
  X,
  User,
  ChevronRight,
  QrCode,
  Baby,
  Smile,
  Heart
} from "lucide-react";

const doctorInfo = {
  name: "Dr. Shilpa Gupta",
  clinic: "Gupta child n dental clinic",
  phone: "9414260695",
  phoneDisplay: "+91 94142 60695",
  email: "drguptashilpa@gmail.com",
  address: "473 Shanti Nagar, Durgapura, Jaipur",
  timings: "Morning 9:00 AM to 1:00 PM | Evening 5:00 PM to 8:00 PM",
  mapUrl: "https://maps.google.com/?q=473+Shanti+Nagar,+Durgapura,+Jaipur",
};

const services = [
  "Pediatric Dentistry",
  "Child Healthcare",
  "Dental Checkups",
  "Vaccinations",
  "Braces & Aligners",
  "Root Canal Therapy",
  "Tooth Extraction",
  "Smile Design"
];

const generateVCard = () => {
  const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${doctorInfo.name}
ORG:${doctorInfo.clinic}
TEL;TYPE=WORK,VOICE:+91${doctorInfo.phone}
EMAIL;TYPE=PREF,INTERNET:${doctorInfo.email}
ADR;TYPE=WORK:;;${doctorInfo.address}
URL:${window.location.origin}
END:VCARD`;

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `${doctorInfo.name.replace(/ /g, "_")}.vcf`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default function CuteDigitalCard() {
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [currentUrl, setCurrentUrl] = useState("");
  
  const [bookingForm, setBookingForm] = useState({
    patientName: "",
    date: "",
    time: "Morning",
    message: ""
  });

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: doctorInfo.name,
          text: `Check out ${doctorInfo.name}'s clinic!`,
          url: currentUrl,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      navigator.clipboard.writeText(currentUrl);
      alert("Link copied to clipboard!");
    }
  };

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Dr. Shilpa, I would like to book an appointment.
Name: ${bookingForm.patientName}
Date: ${bookingForm.date}
Time Slot: ${bookingForm.time}
Message: ${bookingForm.message}`;
    
    const whatsappUrl = `https://wa.me/91${doctorInfo.phone}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
    setIsBookingModalOpen(false);
  };

  return (
    <main className="relative min-h-screen pb-28 max-w-md mx-auto bg-pink-50 shadow-2xl overflow-hidden font-sans">
      {/* Playful Gradient Background */}
      <div className="absolute top-0 left-0 w-full h-80 bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-400 rounded-b-[3rem] z-0 shadow-lg"></div>
      
      <div className="relative z-10 px-5 pt-8">
        
        {/* Top Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center mb-6 text-white"
        >
          <button 
            onClick={() => setIsQRModalOpen(true)} 
            className="p-3 bg-white/20 rounded-full backdrop-blur-md hover:bg-white/40 transition shadow-sm border border-white/30 animate-pulse flex items-center justify-center"
          >
            <QrCode size={24} className="text-white drop-shadow-md" />
          </button>
          
          <h2 className="text-lg font-extrabold tracking-wide uppercase text-white drop-shadow-md text-center leading-tight mx-2">
            {doctorInfo.clinic}
          </h2>
          
          <button onClick={handleShare} className="p-3 bg-white/20 rounded-full backdrop-blur-md hover:bg-white/40 transition shadow-sm border border-white/30">
            <Share2 size={24} className="text-white drop-shadow-md" />
          </button>
        </motion.div>

        {/* Profile Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] p-6 text-center shadow-2xl relative overflow-hidden border-2 border-pink-100"
        >
          <div className="mx-auto w-32 h-32 relative rounded-full border-4 border-pink-300 shadow-xl overflow-hidden mb-4 bg-pink-50 flex items-center justify-center">
             <Baby size={64} className="text-pink-400" />
          </div>

          <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 mb-2 drop-shadow-sm">
            {doctorInfo.name}
          </h1>
          <p className="text-sm font-bold text-purple-500 uppercase tracking-widest mb-4 bg-purple-50 inline-block px-4 py-1.5 rounded-full border border-purple-100">
            Child & Dental Care
          </p>

          <div className="flex justify-center items-center gap-2 mb-6 text-pink-500">
            <Heart size={16} fill="currentColor" />
            <Smile size={16} fill="currentColor" />
            <Heart size={16} fill="currentColor" />
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-4 gap-3">
            <a href={`tel:+91${doctorInfo.phone}`} className="flex flex-col items-center gap-2 group">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm border border-blue-100">
                <Phone size={22} />
              </div>
              <span className="text-[11px] font-bold text-slate-600">Call</span>
            </a>
            
            <button onClick={() => setIsBookingModalOpen(true)} className="flex flex-col items-center gap-2 group">
              <div className="w-14 h-14 rounded-2xl bg-green-50 text-green-500 flex items-center justify-center group-hover:scale-110 transition-transform shadow-md border-2 border-green-200 animate-bounce">
                <MessageCircle size={24} />
              </div>
              <span className="text-[11px] font-extrabold text-green-600">WhatsApp</span>
            </button>

            <a href={doctorInfo.mapUrl} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 group">
              <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm border border-red-100">
                <MapPin size={22} />
              </div>
              <span className="text-[11px] font-bold text-slate-600">Map</span>
            </a>

            <button onClick={generateVCard} className="flex flex-col items-center gap-2 group">
              <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm border border-purple-100">
                <Download size={22} />
              </div>
              <span className="text-[11px] font-bold text-slate-600">Save</span>
            </button>
          </div>
        </motion.div>

        {/* Big WhatsApp Booking Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <button 
            onClick={() => setIsBookingModalOpen(true)}
            className="w-full py-4 bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white rounded-3xl font-black text-lg shadow-xl shadow-green-500/30 flex items-center justify-center gap-3 transform hover:scale-105 transition-all"
          >
            <MessageCircle size={28} />
            Book Appointment via WhatsApp
          </button>
        </motion.div>

        {/* Services Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-white rounded-3xl p-6 shadow-sm border border-pink-100"
        >
          <h2 className="text-xl font-black text-purple-900 mb-4 flex items-center gap-2">
            <Smile className="text-pink-500" /> Our Services
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {services.map((service, idx) => (
              <div key={idx} className="bg-pink-50/50 p-3 rounded-2xl border border-pink-100 flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-purple-400"></div>
                <span className="text-xs font-bold text-purple-900 leading-tight">{service}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact Info Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-white rounded-3xl shadow-sm border border-pink-100 p-6"
        >
          <h2 className="text-xl font-black text-purple-900 mb-5">Contact Details</h2>
          
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-pink-50 text-pink-500 rounded-2xl">
                <Phone size={20} />
              </div>
              <div className="pt-1">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Mobile</p>
                <a href={`tel:+91${doctorInfo.phone}`} className="text-base font-bold text-purple-900 block">{doctorInfo.phoneDisplay}</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-pink-50 text-pink-500 rounded-2xl">
                <Mail size={20} />
              </div>
              <div className="pt-1">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Email</p>
                <a href={`mailto:${doctorInfo.email}`} className="text-sm font-bold text-purple-900 block break-all">{doctorInfo.email}</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-pink-50 text-pink-500 rounded-2xl">
                <Clock size={20} />
              </div>
              <div className="pt-1">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Timings</p>
                <p className="text-sm font-bold text-purple-900 leading-relaxed">{doctorInfo.timings}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-pink-50 text-pink-500 rounded-2xl">
                <MapPin size={20} />
              </div>
              <div className="pt-1">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Address</p>
                <p className="text-sm font-bold text-purple-900 leading-snug mb-1.5">{doctorInfo.address}</p>
                <a href={doctorInfo.mapUrl} target="_blank" rel="noreferrer" className="text-xs text-pink-500 font-bold inline-flex items-center hover:text-pink-600">
                  Get Directions <ChevronRight size={14} className="ml-0.5"/>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Sticky Bottom Action Bar */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 20 }}
        className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto bg-white/95 backdrop-blur-xl border-t-2 border-pink-100 shadow-[0_-10px_40px_rgba(236,72,153,0.15)] z-40 px-5 py-4 flex justify-between items-center rounded-t-3xl"
      >
        <button onClick={generateVCard} className="flex flex-col items-center text-purple-400 hover:text-pink-500 transition-colors w-16">
          <Download size={22} className="mb-1" />
          <span className="text-[10px] font-extrabold uppercase tracking-wide">Save</span>
        </button>
        
        <button onClick={() => setIsBookingModalOpen(true)} className="flex-1 mx-3">
          <div className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white py-3.5 rounded-2xl flex items-center justify-center font-black text-sm shadow-lg shadow-pink-500/30 transform transition active:scale-95">
            <Calendar size={18} className="mr-2" />
            BOOK NOW
          </div>
        </button>

        <a href={`tel:+91${doctorInfo.phone}`} className="flex flex-col items-center text-purple-400 hover:text-pink-500 transition-colors w-16">
          <Phone size={22} className="mb-1" />
          <span className="text-[10px] font-extrabold uppercase tracking-wide">Call</span>
        </a>
      </motion.div>

      {/* Appointment Booking Modal */}
      <AnimatePresence>
        {isBookingModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-purple-900/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white rounded-t-[2.5rem] sm:rounded-[2.5rem] p-6 w-full max-w-sm shadow-2xl relative"
            >
              <button 
                onClick={() => setIsBookingModalOpen(false)}
                className="absolute top-5 right-5 p-2 bg-pink-50 rounded-full text-pink-500 hover:bg-pink-100 transition"
              >
                <X size={20} />
              </button>
              
              <h3 className="text-2xl font-black text-purple-900 mb-1">Book Appointment</h3>
              <p className="text-sm font-medium text-slate-500 mb-6">Fill this form to instantly send a WhatsApp booking request.</p>
              
              <form onSubmit={handleWhatsAppBooking} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-purple-900 uppercase tracking-wider mb-1.5 ml-1">Patient Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Enter full name"
                    value={bookingForm.patientName}
                    onChange={(e) => setBookingForm({...bookingForm, patientName: e.target.value})}
                    className="w-full px-4 py-3 bg-pink-50/50 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 font-medium text-purple-900"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-purple-900 uppercase tracking-wider mb-1.5 ml-1">Date</label>
                    <input 
                      required
                      type="date" 
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({...bookingForm, date: e.target.value})}
                      className="w-full px-4 py-3 bg-pink-50/50 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 font-medium text-purple-900 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-purple-900 uppercase tracking-wider mb-1.5 ml-1">Time Slot</label>
                    <select 
                      value={bookingForm.time}
                      onChange={(e) => setBookingForm({...bookingForm, time: e.target.value})}
                      className="w-full px-4 py-3 bg-pink-50/50 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 font-medium text-purple-900 text-sm"
                    >
                      <option value="Morning">Morning (9am - 1pm)</option>
                      <option value="Evening">Evening (5pm - 8pm)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-purple-900 uppercase tracking-wider mb-1.5 ml-1">Message (Optional)</label>
                  <textarea 
                    placeholder="Any specific problem?"
                    rows={2}
                    value={bookingForm.message}
                    onChange={(e) => setBookingForm({...bookingForm, message: e.target.value})}
                    className="w-full px-4 py-3 bg-pink-50/50 border border-pink-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-400 font-medium text-purple-900"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full mt-2 py-4 bg-green-500 hover:bg-green-600 text-white rounded-2xl font-black text-base shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle size={20} /> Send via WhatsApp
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* QR Code Modal */}
      <AnimatePresence>
        {isQRModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-purple-900/60 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[2.5rem] p-6 w-full max-w-sm shadow-2xl relative overflow-hidden border-2 border-pink-100"
            >
              {/* Premium Gradient Header for Modal */}
              <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-pink-400 to-purple-500 rounded-t-[2.5rem] -z-10"></div>
              
              <button 
                onClick={() => setIsQRModalOpen(false)}
                className="absolute top-4 right-4 p-2 bg-black/10 backdrop-blur-sm rounded-full text-white hover:bg-black/20 transition"
              >
                <X size={20} />
              </button>
              
              <div className="text-center mt-6">
                <div className="mx-auto w-16 h-16 relative rounded-full border-[3px] border-white shadow-lg overflow-hidden mb-3 bg-pink-50 flex items-center justify-center">
                  <Baby size={32} className="text-pink-400" />
                </div>
                
                <h3 className="text-xl font-black text-purple-900 mb-1">{doctorInfo.name}</h3>
                <p className="text-xs text-pink-500 font-bold mb-6 uppercase tracking-wider">{doctorInfo.clinic}</p>
                
                <div className="bg-white p-4 rounded-3xl shadow-[0_10px_40px_rgba(236,72,153,0.15)] border-2 border-pink-50 inline-block mx-auto transform hover:scale-105 transition-transform duration-300">
                  {currentUrl ? (
                    <QRCodeSVG 
                      value={currentUrl} 
                      size={180} 
                      level="H" 
                      includeMargin={false} 
                      fgColor="#4a044e"
                    />
                  ) : (
                    <div className="w-[180px] h-[180px] bg-pink-50 animate-pulse rounded-2xl"></div>
                  )}
                </div>

                <p className="text-xs font-bold text-slate-400 mt-6 mb-4 px-4 leading-relaxed">
                  Scan this QR code from any camera to view my card.
                </p>

                <div className="mt-2">
                  <button onClick={handleShare} className="w-full py-3.5 bg-pink-50 text-pink-600 rounded-2xl font-black text-sm flex items-center justify-center gap-2 hover:bg-pink-100 transition shadow-sm border border-pink-100">
                    <Share2 size={16} /> Share My Link
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

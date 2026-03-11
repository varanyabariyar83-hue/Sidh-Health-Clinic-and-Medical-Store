export async function onRequestGet() {
  const info = {
    name: "Sidh Health Care Clinic & Medical Store",
    tagline: "Always here when you need us most.",
    phone: "+91 98765 15646",
    whatsapp: "https://wa.me/919876515646",
    doctor: { name: "Dr. Yogesh", role: "Resident Physician", available: "24 hours" },
    address: {
      line1: "Gali No. 6, Panchi Vihar, Pink City",
      line2: "Devla, Greater Noida",
      state: "Uttar Pradesh", pincode: "201306", country: "India",
    },
    hours: { everyday: "Open 24 hours, 7 days a week, 365 days a year" },
    services: ["Emergency Care","General Consultation","Fever & Infections","Injections & IV Drip","Diabetes & BP Care","Dressings & Wound Care","Medical Store (24hr Pharmacy)","Family & Child Health"],
    areas_served: ["Panchi Vihar","Pink City","Devla","Greater Noida","Nearby areas"],
  };
  return new Response(JSON.stringify(info, null, 2), {
    status: 200,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" },
  });
}

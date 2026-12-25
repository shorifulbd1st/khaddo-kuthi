// SAMPLE RATES: replace with the shop's real delivery charges before launch.
export const deliveryRates = {
  insideDhaka: 80,
  outsideDhaka: 150,
  /** Weight covered by the base charge. */
  includedGrams: 2000,
  /** Added for every started kilogram above that. */
  extraPerKg: 20,
};

export function deliveryCharge(district: string, grams: number) {
  const base =
    district === "Dhaka" ? deliveryRates.insideDhaka : deliveryRates.outsideDhaka;
  const extraKg = Math.ceil(
    Math.max(0, grams - deliveryRates.includedGrams) / 1000,
  );
  return base + extraKg * deliveryRates.extraPerKg;
}

export function formatWeight(grams: number) {
  return grams < 1000 ? `${grams} g` : `${grams / 1000} kg`;
}

export const districts = [
  "Bagerhat", "Bandarban", "Barguna", "Barishal", "Bhola", "Bogura",
  "Brahmanbaria", "Chandpur", "Chapainawabganj", "Chattogram", "Chuadanga",
  "Cox's Bazar", "Cumilla", "Dhaka", "Dinajpur", "Faridpur", "Feni",
  "Gaibandha", "Gazipur", "Gopalganj", "Habiganj", "Jamalpur", "Jashore",
  "Jhalokathi", "Jhenaidah", "Joypurhat", "Khagrachhari", "Khulna",
  "Kishoreganj", "Kurigram", "Kushtia", "Lakshmipur", "Lalmonirhat",
  "Madaripur", "Magura", "Manikganj", "Meherpur", "Moulvibazar", "Munshiganj",
  "Mymensingh", "Naogaon", "Narail", "Narayanganj", "Narsingdi", "Natore",
  "Netrokona", "Nilphamari", "Noakhali", "Pabna", "Panchagarh", "Patuakhali",
  "Pirojpur", "Rajbari", "Rajshahi", "Rangamati", "Rangpur", "Satkhira",
  "Shariatpur", "Sherpur", "Sirajganj", "Sunamganj", "Sylhet", "Tangail",
  "Thakurgaon",
];

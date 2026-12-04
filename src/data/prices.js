export const rates = {
  standard: 2000,    // PKR per hour
  discount: 1500,    // PKR per hour with eligible discounts
  pkrPerUsd: 286,    // used for the "About USD" estimate
  minHours: 1,
  maxHours: 60,
  defaultHours: 10,
};

export const priceFactors = [
  { title: "Course format", text: "Online or in person." },
  { title: "Lesson type", text: "Individual or group lessons." },
  { title: "Total hours", text: "The number of hours you book." },
];
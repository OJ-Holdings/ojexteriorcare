// Google reviews, word for word.
export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps?cid=12482320190004739793";
export const REVIEW_COUNT = 21; // Google showed 5.0 from 21 reviews on Dec 22, 2026

export type ReviewKind = "house" | "windows" | "concrete" | "any";
export const REVIEWS: { name: string; text: string; kind: ReviewKind }[] = [
  { name: "Andrew Capobianco", kind: "concrete", text: "I highly recommend OJ Exterior Care. They did an extraordinary job on my back patio and my side walkway. Both look cleaner and brighter than they ever have. These are hard working young men and they deliver a quality product at a reasonable price." },
  { name: "Katherine Smith", kind: "windows", text: "Oscar and Jacob are organized, responsive and a pleasure to work with. They did an excellent job of cleaning all my windows and I would not hesitate to hire them again." },
  { name: "Richard Green", kind: "house", text: "These two gentlemen were professional from the start. Not pushy like some of the other people coming to our door. Explained what they saw as the problem, and what they could do to fix it. They gave me a fair price, and I scheduled for them to come the next morning. They texted us before arriving, and when they arrived, they were efficient, and did a great job. I would definitely use them for other jobs around the house and recommend them to anyone who asked me." },
  { name: "Chris Statema", kind: "house", text: "This is the first time I had my house and driveway power washed. Extremely happy with the results. They even washed my garbage bins!" },
  { name: "Daisy Genz", kind: "windows", text: "We had a great experience using OJ Exterior Care to clean our exterior windows, walkways, and front porch steps. Their communication was excellent from start to finish, and the quality of their work was outstanding. Everything looks so much cleaner and refreshed. I would definitely recommend them!" },
  { name: "Karla Piehl", kind: "house", text: "We had our house power washed and our windows cleaned. They were fast and efficient and did a great job in a small amount of time. They were also very friendly and courteous." },
  { name: "Amy Adamson", kind: "windows", text: "OJ Exterior Care is recommended 100%! We had the exterior windows of our home washed, as well as the siding on our addition. The staff was completely professional and did amazing work! What more can you ask? :)" },
  { name: "Chris Honey", kind: "windows", text: "These guys did a spectacular job! My windows look great. I highly recommend them." },
  { name: "Michele Young", kind: "house", text: "Thank you to Oscar and Jacob for job well done on power washing our house. Looks great!" },
  { name: "Troy Buck", kind: "any", text: "Did a great job, very professional, and would hire them again." },
  { name: "Dave", kind: "any", text: "Nice job. On time. Good communication." },
  { name: "Kathy Jurgens", kind: "any", text: "Great experience and great results!" },
];

/** The longest review about this kind of job */
export const reviewFor = (kind: ReviewKind) => REVIEWS.filter((r) => r.kind === kind).sort((a, b) => b.text.length - a.text.length)[0].name;

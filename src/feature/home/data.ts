import type { Subscription } from "./subscription-row";

export const subscriptions: Subscription[] = [
{ id: "spotify", name: "Spotify", cost: "₦3,500", daysLeft: 6, icon: "musical-notes", color: "#1DB954", status: "active",billingCycle: "Monthly",category: "Music",nextRenewalDate:"in 4 days" },
  { id: "youtube", name: "YouTube Premium", cost: "₦5,900", daysLeft: 9, icon: "play", color: "#FF3B30", status: "active", billingCycle: "Monthly",category: "Video",nextRenewalDate:"in 4 days" },
  { id: "microsoft", name: "Microsoft 365", cost: "₦8,000", daysLeft: 14, icon: "grid", color: "#0A73D9", status: "active", billingCycle: "Monthly",category: "Productivity",nextRenewalDate:"in 4 days" },
  { id: "microsoft2", name: "Microsoft 365", cost: "₦3,500", daysLeft: 6, icon: "musical-notes", color: "#1DB954", status: "active", billingCycle: "Monthly",category: "Productivity",nextRenewalDate:"in 4 days" },
  { id: "icloud", name: "iCloud", cost: "₦5,900", daysLeft: 9, icon: "cloud", color: "#FF3B30", status: "active", billingCycle: "Monthly",category: "Storage",nextRenewalDate:"in 4 days" },
];


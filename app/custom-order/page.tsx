import type { Metadata } from "next";
import CustomOrderForm from "./CustomOrderForm";

export const metadata: Metadata = {
  title: "Custom Art Order — Commission Your Unique Piece",
  description:
    "Commission a one-of-a-kind handcrafted art piece from Pradnya Barwade. Submit your idea and receive a personalised quote within 48 hours.",
};

export default function CustomOrderPage() {
  return <CustomOrderForm />;
}

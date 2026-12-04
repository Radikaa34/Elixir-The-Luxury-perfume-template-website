import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
export const metadata: Metadata = { title: "Terms & Conditions — ÉLIXIR" };
export default function Page() {
  return <LegalPage title="Terms & Conditions" sections={[
    ["Use of this website", "This is a brand preview. No products are offered for sale and no order or contract is created by adding a fragrance to the bag."],
    ["Before launch", "Set out your terms of sale, delivery, returns, intellectual property and governing law."],
  ]} />;
}

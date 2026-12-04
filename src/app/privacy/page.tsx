import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
export const metadata: Metadata = { title: "Privacy Policy — ÉLIXIR" };
export default function Page() {
  return <LegalPage title="Privacy Policy" sections={[
    ["What this preview collects", "The newsletter form and shopping bag run entirely in your browser. Nothing you enter is sent to or stored by ÉLIXIR."],
    ["Before launch", "Describe what data you collect, why, how long you keep it, who processes it and how visitors can ask for access or deletion."],
  ]} />;
}

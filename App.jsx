import React from "react";
import Navbar from "./components/Navbar";
import ChatBox from "./components/ChatBox";
import UploadPDF from "./components/UploadPDF";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: "20px" }}>
        <h1>🚀 AI Career Navigator</h1>
        <p>Ask career-related questions and upload PDFs for analysis.</p>
        <ChatBox />
        <UploadPDF />
      </main>
      <Footer />
    </div>
  );
}

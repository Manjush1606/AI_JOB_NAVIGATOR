import React from "react";

export default function UploadPDF() {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>📂 Upload PDF</h3>
      <input type="file" accept="application/pdf" />
    </div>
  );
}


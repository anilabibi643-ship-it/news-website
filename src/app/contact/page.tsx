export default function ContactPage() {
  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        background: "#fff",
        border: "5px solid #06d6a0",
        borderRadius: "15px",
      }}
    >
      <h1 style={{ fontSize: "30px", fontWeight: "bold", color: "#118ab2" }}>
        📞 Contact Us
      </h1>
      <p style={{ marginTop: "15px", fontSize: "18px" }}>
        Have questions or feedback? Reach out to us anytime!
      </p>

      <ul style={{ marginTop: "20px", fontSize: "18px", lineHeight: "1.8" }}>
        <li>Email: contact@newsportal.com</li>
        <li>Phone: +123 456 7890</li>
        <li>Address: News Street, City Center</li>
      </ul>
    </main>
  );
}

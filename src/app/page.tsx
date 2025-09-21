export default function HomePage() {
  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        padding: "40px",
        background: "#f9f9f9",
        border: "5px solid #0077b6",
        borderRadius: "15px",
      }}
    >
      <h1 style={{ fontSize: "32px", fontWeight: "bold", color: "#023e8a" }}>
        📰 Latest News Updates
      </h1>

      <p style={{ marginTop: "10px", fontSize: "18px" }}>
        Stay informed with the latest news, trends, and stories worldwide.
      </p>

      {/* Floating Icons */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div
          style={{
            padding: "20px",
            borderRadius: "50%",
            background: "#90e0ef",
            textAlign: "center",
            fontSize: "20px",
            fontWeight: "bold",
          }}
        >
          🌍
        </div>
        <div
          style={{
            padding: "20px",
            borderRadius: "50%",
            background: "#caf0f8",
            textAlign: "center",
            fontSize: "20px",
            fontWeight: "bold",
          }}
        >
          📺
        </div>
        <div
          style={{
            padding: "20px",
            borderRadius: "50%",
            background: "#ade8f4",
            textAlign: "center",
            fontSize: "20px",
            fontWeight: "bold",
          }}
        >
          📱
        </div>
      </div>

      {/* Features Section */}
      <section style={{ marginTop: "40px" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "#03045e" }}>
          🔥 Key Features
        </h2>
        <ul style={{ fontSize: "18px", lineHeight: "1.8" }}>
          <li>✔ Real-time news updates</li>
          <li>✔ User-friendly interface</li>
          <li>✔ Reliable and verified sources</li>
          <li>✔ Coverage of multiple categories</li>
        </ul>
      </section>

      {/* News Categories Section */}
      <section style={{ marginTop: "50px" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "#03045e" }}>
          📂 News Categories
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          <div
            style={{
              padding: "20px",
              border: "3px solid #ef476f",
              borderRadius: "12px",
              background: "#fff",
            }}
          >
            <h3 style={{ fontSize: "20px", fontWeight: "bold" }}>🏛 Politics</h3>
            <p style={{ fontSize: "16px" }}>
              Latest government and world politics news.
            </p>
          </div>
          <div
            style={{
              padding: "20px",
              border: "3px solid #06d6a0",
              borderRadius: "12px",
              background: "#fff",
            }}
          >
            <h3 style={{ fontSize: "20px", fontWeight: "bold" }}>⚽ Sports</h3>
            <p style={{ fontSize: "16px" }}>
              Live sports updates and match highlights.
            </p>
          </div>
          <div
            style={{
              padding: "20px",
              border: "3px solid #118ab2",
              borderRadius: "12px",
              background: "#fff",
            }}
          >
            <h3 style={{ fontSize: "20px", fontWeight: "bold" }}>
              💻 Technology
            </h3>
            <p style={{ fontSize: "16px" }}>
              Tech trends, gadgets, and innovations.
            </p>
          </div>
          <div
            style={{
              padding: "20px",
              border: "3px solid #ffb703",
              borderRadius: "12px",
              background: "#fff",
            }}
          >
            <h3 style={{ fontSize: "20px", fontWeight: "bold" }}>
              🎬 Entertainment
            </h3>
            <p style={{ fontSize: "16px" }}>
              Celebrity gossip, movies, and lifestyle.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

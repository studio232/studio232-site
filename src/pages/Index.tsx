const Index = () => (
  <main
    style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem",
      backgroundColor: "#ffffff",
      color: "#000000",
    }}
  >
    <div style={{ maxWidth: "34rem" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: 500, marginBottom: "2rem" }}>
        Two Three Two
      </h1>
      <p style={{ fontSize: "1.125rem", lineHeight: 1.6, marginBottom: "1.25rem" }}>
        <strong>For businesses.</strong> We automate the tedious work, so your
        team can do more with less.
      </p>
      <p style={{ fontSize: "1.125rem", lineHeight: 1.6 }}>
        <strong>For ourselves.</strong> We build and launch our own ideas:
        things we're curious about, and things we think should exist.
      </p>
    </div>
  </main>
);

export default Index;

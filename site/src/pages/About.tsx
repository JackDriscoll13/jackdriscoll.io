const pStyle: React.CSSProperties = {
  fontSize: "0.9rem",
  color: "var(--text-secondary)",
  lineHeight: 1.65,
};

export default function About() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <p style={pStyle}>
        I'm a product-oriented software engineer building AI systems at
        Glidepath.
      </p>
      <p style={pStyle}>
        I work across the stack on customer products, designing data
        pipelines, our agent harness, and user experiences.
      </p>
      <p style={pStyle}>
        Previously, I ran a{" "}
        <a
          href="https://umako.co"
          target="_blank"
          rel="noopener noreferrer"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          software agency
        </a>{" "}
        building custom applications for clients. Before that, I worked on
        data systems at Spectrum, including an{" "}
        <a
          href="/projects/spectrum-analytics"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          analytics tool
        </a>{" "}
        that product teams used to explore viewership data.
      </p>
      <p style={pStyle}>
        Sometimes I go on side quests. A recent one is a{" "}
        <a
          href="/projects/black-horse-reserve"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          distributed booking system
        </a>{" "}
        for hard-to-get restaurant tables.
      </p>
      <p style={pStyle}>
        I studied data science, business, and psychology at the
        University of Colorado, where I did{" "}
        <a
          href="https://www.colorado.edu/lab/shine/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          HCI research
        </a>{" "}
        and co-authored a{" "}
        <a
          href="https://www.tandfonline.com/doi/full/10.1080/1463922X.2022.2086644"
          target="_blank"
          rel="noopener noreferrer"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          paper
        </a>{" "}
        on AI collaboration and trust.
      </p>
      <p style={pStyle}>I live in lower Manhattan.</p>
    </div>
  );
}

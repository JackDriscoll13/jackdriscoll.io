const pStyle: React.CSSProperties = {
  fontSize: "0.9rem",
  color: "var(--text-secondary)",
  lineHeight: 1.65,
};

const linkStyle: React.CSSProperties = {
  borderBottom: "1px solid var(--border)",
};

export default function About() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
      <p style={pStyle}>
        I’m Jack. I love to build things and to learn things.
      </p>
      <p style={pStyle}>
        Currently, I’m building AI systems at{" "}
        <a
          href="https://glidepath.com"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          Glidepath
        </a>
        , where I work across the stack on customer products. Most of my work
        here is centered around our agent harness.
      </p>
      <p style={pStyle}>
        Previously, I ran a{" "}
        <a
          href="https://umako.co"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          software agency
        </a>{" "}
        building custom applications for clients. Before that, I worked on
        data systems at Spectrum, including leading development on an{" "}
        <a href="/projects/spectrum-analytics" style={linkStyle}>
          internal analytics tool
        </a>{" "}
        that supported product teams across the country.
      </p>
      <p style={pStyle}>
        Sometimes I side quest and build side projects. Recently these have
        included a{" "}
        <a href="/projects/black-horse-reserve" style={linkStyle}>
          service that uses a fleet of cloud workers
        </a>{" "}
        to snipe dinner reservations, and a{" "}
        <a
          href="https://apps.apple.com/us/app/kettlebell-interval-timer/id6759739598"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          native iOS workout timer
        </a>
        .
      </p>
      <p style={pStyle}>
        I studied data science and psychology at the University of Colorado,
        where I did{" "}
        <a
          href="https://www.colorado.edu/lab/shine/"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          HCI research
        </a>{" "}
        and co-authored a{" "}
        <a
          href="https://www.tandfonline.com/doi/full/10.1080/1463922X.2022.2086644"
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          paper
        </a>{" "}
        on AI collaboration and trust.
      </p>
      <p style={pStyle}>I live in lower Manhattan.</p>
    </div>
  );
}

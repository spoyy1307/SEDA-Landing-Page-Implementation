"use client";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        Copyright © 2025 |{" "}
        <a
          href="https://www.facebook.com/SUT.SEDA/"
          target="_blank"
          rel="noopener noreferrer"
          suppressHydrationWarning
          onClick={(e) => {
            e.preventDefault();
            window.open("https://www.facebook.com/SUT.SEDA/", "_blank");
          }}
          style={{
            textDecoration: "underline",
            color: "#f5f5f7",
            cursor: "pointer",
          }}
        >
          SEDA
        </a>
      </p>
    </footer>
  );
}

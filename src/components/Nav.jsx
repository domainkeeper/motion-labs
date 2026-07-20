import "./Nav.css";

const chapters = [
  { title: "Chapter 1", href: "#chapter-1" },
  { title: "Chapter 2", href: "#chapter-2" },
  { title: "Chapter 3", href: "#chapter-3" },
  { title: "Chapter 4", href: "#chapter-4" },
  { title: "Chapter 5", href: "#chapter-5" },
];

const TextWave = ({ text }) => (
  <span className="wave-text">
    {text.split("").map((char, i) => (
      <span
        key={i}
        className="wave-letter"
        style={{
            transitionDelay: `${i * 25}ms`,
            "--i": i,
            }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ))}
  </span>
);


export default function Nav({ show }) {
  return (
    <nav className={`site-nav ${show ? "site-nav-visible" : ""}`}>
      {chapters.map((chapter, index) => (
        <a
          key={chapter.title}
          href={chapter.href}
          className={`nav-link nav-link-${index + 1}`}
        >
          <TextWave text={chapter.title} />
        </a>
      ))}
    </nav>
  );
}
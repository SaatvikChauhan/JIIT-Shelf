const flakes = Array.from({ length: 36 }, (_, index) => ({
  left: ((index * 73 + 11) % 101) + "%",
  "--snow-size": (index % 5 === 0 ? 4 : 1 + index % 3) + "px",
  "--snow-drift": ((index * 17) % 100 - 50) + "px",
  "--snow-opacity": 0.16 + (index % 4) * 0.07,
  animationDuration: (15 + index % 13) + "s",
  animationDelay: -(index * 7 % 29) + "s",
}));

export default function Snowfall() {
  return <div className="holiday-snow" aria-hidden="true">
    {flakes.map((style, index) => <span key={index} style={style} />)}
  </div>;
}
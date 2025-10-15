export default function FeatureChips() {
  const items = [
    { icon: "⚡", text: "سريع وخفيف" },
    { icon: "🛡️", text: "بدون وسيط" },
    { icon: "🎁", text: "ميزة الهدايا" },
   
  ];
  return (
    <div className="chips">
      {items.map((x) => (
        <span key={x.text} className="chip">
          <span>{x.icon}</span>
          <span>{x.text}</span>
        </span>
      ))}
    </div>
  );
}

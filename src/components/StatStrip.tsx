export default function StatStrip() {
  const stats = [
    { k: "+50K", v: "مستخدم" },
    { k: "120K", v: "إعلان" },
    { k: "14",   v: "محافظة" },
  ];
  return (
    <div className="grid grid-cols-3 gap-2 mt-8 md:gap-4">
      {stats.map((s) => (
        <div key={s.v} className="px-4 py-3 text-center card">
          <div className="text-xl font-extrabold md:text-2xl">{s.k}</div>
          <div className="text-xs md:text-sm text-textSecondary">{s.v}</div>
        </div>
      ))}
    </div>
  );
}

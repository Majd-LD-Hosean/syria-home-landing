import { memo } from "react";
type Props = { className?: string; onIOSClick?: () => void; onAndroidClick?: () => void };

function StoreButtons({ className, onIOSClick, onAndroidClick }: Props) {
  const base = "h-10 inline-flex items-center justify-center px-4 rounded-xl text-sm md:text-base transition shadow-sm";
  return (
    <div className={`flex items-center gap-3 ${className ?? ""}`}>
      <a href="#" onClick={onIOSClick} className={`${base} bg-black text-white hover:opacity-90`} aria-label="تحميل iOS">
        تحميل iOS
      </a>
      <a href="#" onClick={onAndroidClick} className={`${base} bg-primary text-white hover:brightness-110`} aria-label="تحميل Android">
        تحميل Android
      </a>
    </div>
  );
}
export default memo(StoreButtons);

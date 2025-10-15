import React, { useState } from "react";

type Props = {
  src?: string;          // مسار الصورة (شعار أو لقطة شاشة)
  alt?: string;
  className?: string;
  contain?: boolean;     // <-- عند true نستخدم object-contain + padding
};

const PhoneMock: React.FC<Props> = ({ src, alt = "شاشة التطبيق", className, contain }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative phone-compact mx-auto lg:ml-auto float-y ${className ?? ""}`}>
      {/* إطار زجاجي خفيف */}
      <div className="relative rounded-[40px] border border-black/10 shadow-soft bg-white overflow-hidden">
        <div className="pointer-events-none absolute inset-0 rounded-[40px] shadow-[inset_0_1px_0_rgba(255,255,255,.6),inset_0_-2px_8px_rgba(0,0,0,.06)]" />
        {/* النوتش */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 bg-black/80 rounded-[14px] z-10" />

        {/* الشاشة بنسبة أقصر قليلاً */}
        <div className="relative rounded-[40px] overflow-hidden" style={{ aspectRatio: "9 / 19.5" }}>
          {src && !failed ? (
            <img
              src={src}
              alt={alt}
              className={`absolute inset-0 w-full h-full ${contain ? "object-contain p-8 bg-white" : "object-cover"}`}
              loading="lazy"
              onError={() => setFailed(true)}
            />
          ) : (
            <div
              className="absolute inset-0 grid place-items-center"
              style={{ background: "radial-gradient(700px 380px at 50% 20%, rgba(226,41,42,.10), #fff 70%)" }}
            >
              <div className="text-center select-none">
                <div className="mb-1 text-2xl">📱</div>
                <div className="text-sm text-textSecondary">أضف لقطة شاشة أو شعار</div>
                <div className="text-xs text-textSecondary/60">public/images/app-screen1.webp</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhoneMock;

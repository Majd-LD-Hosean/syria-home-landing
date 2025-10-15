import { memo } from "react";
import QRCode from "react-qr-code";

type Props = {
  url: string;
  label?: string;
  className?: string;
};

function QRDownload({ url, label = "حمّل التطبيق", className }: Props) {
  return (
    <div className={`flex items-center gap-3 ${className ?? ""}`}>
      <div className="p-2 bg-white border border-gray-200 shadow-sm rounded-xl">
        <QRCode value={url} size={96} />
      </div>
      <div className="text-sm md:text-base">
        <div className="font-semibold">{label}</div>
        <div className="text-textSecondary">امسح الـQR وحمّل مباشرة</div>
      </div>
    </div>
  );
}

export default memo(QRDownload);

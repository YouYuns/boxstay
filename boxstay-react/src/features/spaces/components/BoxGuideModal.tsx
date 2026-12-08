import { X, Package } from "lucide-react";
import { BOX_SPECS } from "@/shared/constants/boxSpecs";
import "./BoxGuideModal.scss";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function BoxGuideModal({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div className="bs-modal-overlay" onClick={onClose}>
      <div className="bs-guide-modal" onClick={(e) => e.stopPropagation()}>
        <div className="bs-guide-modal__header">
          <button type="button" onClick={onClose} className="bs-guide-modal__close">
            <X size={18} />
          </button>
          <h3>박스스테이 표준 규격 박스 가이드</h3>
        </div>
        <div className="bs-guide-modal__body">
          <p className="bs-guide-modal__desc">
            호스트의 가정 빈 공간에 안전하고 깔끔하게 적재할 수 있도록
            모든 물품은 아래 3가지 규격 박스에 담아 보관합니다.
          </p>
          <div className="bs-guide-grid">
            {BOX_SPECS.map((spec) => (
              <div key={spec.size} className="bs-guide-card">
                <div className="bs-guide-card__top">
                  <span className="bs-guide-card__size">{spec.size}</span>
                  <Package size={spec.size === "S" ? 20 : spec.size === "M" ? 26 : 32} />
                </div>
                <h4>{spec.label}</h4>
                <div className="bs-guide-card__dim">{spec.dimensions}</div>
                <div className="bs-guide-card__weight">{spec.maxWeight}</div>
                <p>{spec.examples}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

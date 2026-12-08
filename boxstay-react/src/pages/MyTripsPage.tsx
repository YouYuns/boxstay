import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Package } from "lucide-react";
import { reservationService } from "@/services/reservationService";
import type { ReservationDto } from "@/shared/types/api";
import { STATUS_LABELS, formatKRW } from "@/shared/constants/boxSpecs";
import useAuthStore from "@/shared/stores/useAuthStore";
import "./Dashboard.scss";

export default function MyTripsPage() {
  const { user, openLoginModal } = useAuthStore();
  const [items, setItems] = useState<ReservationDto[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    reservationService
      .getMyReservations()
      .then((list) => setItems(list || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (user) {
      load();
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleCancel = async (id: number) => {
    if (!window.confirm("이 보관 예약을 취소하시겠습니까?")) return;
    await reservationService.updateStatus(id, "CANCELLED");
    load();
  };

  if (!user) {
    return (
      <div className="detail-container bs-dash-empty">
        <h2>내 보관 예약을 보려면 로그인해주세요</h2>
        <button type="button" className="btn-primary" onClick={openLoginModal}>
          로그인 / 체험하기
        </button>
      </div>
    );
  }

  return (
    <div className="detail-container bs-dash">
      <div className="bs-dash__head">
        <div>
          <h1>내 보관 예약</h1>
          <p>{user.name} 님이 신청하거나 이용 중인 박스 보관 내역입니다.</p>
        </div>
        <Link to="/" className="btn-outline">
          다른 공간 둘러보기
        </Link>
      </div>

      {loading ? (
        <p className="bs-dash__loading">불러오는 중...</p>
      ) : items.length === 0 ? (
        <div className="bs-dash-empty">
          <h3>아직 신청한 박스 보관 예약이 없습니다</h3>
          <p>우리 동네의 쾌적한 빈 공간을 찾아 규격 박스를 맡겨보세요.</p>
          <Link to="/" className="btn-primary">
            공간 찾아보기
          </Link>
        </div>
      ) : (
        <div className="bs-res-list">
          {items.map((item) => {
            const st = STATUS_LABELS[item.status] || { label: item.status, color: "pending" };
            return (
              <div key={item.id} className="bs-res-card">
                <Link to={`/spaces/${item.spaceId}`} className="bs-res-card__thumb">
                  <img
                    src={
                      item.spaceThumbnail ||
                      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80"
                    }
                    alt={item.spaceTitle}
                  />
                </Link>

                <div className="bs-res-card__body">
                  <div className="bs-res-card__top">
                    <span className={`status-badge ${st.color}`}>{st.label}</span>
                    <span className="bs-res-card__district">{item.spaceDistrict}</span>
                  </div>
                  <Link to={`/spaces/${item.spaceId}`} className="bs-res-card__title">
                    {item.spaceTitle}
                  </Link>
                  <div className="bs-res-card__meta">
                    {item.boxCode && <span className="bs-box-code">번호표 {item.boxCode}</span>}
                    <span>
                      <Package size={14} /> {item.boxSize}박스 {item.boxCount}개
                    </span>
                    {item.visitTimeSlot && <span>방문시간 {item.visitTimeSlot}</span>}
                    {item.deposit > 0 && <span>보증금 {formatKRW(item.deposit)} (출고 시 환급)</span>}
                    <span>
                      <Calendar size={14} /> {item.startDate} ~ {item.endDate} ({item.months}개월)
                    </span>
                    <span>호스트: {item.hostName}</span>
                  </div>
                  {item.memo && <p className="bs-res-card__memo">메모: {item.memo}</p>}
                </div>

                <div className="bs-res-card__right">
                  <strong>{formatKRW(item.totalPrice)}</strong>
                  {(item.status === "PENDING" || item.status === "APPROVED") && (
                    <button
                      type="button"
                      className="bs-mini-btn danger"
                      onClick={() => handleCancel(item.id)}
                    >
                      예약 취소
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

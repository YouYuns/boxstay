import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Check, Package, Plus, Trash2, X } from "lucide-react";
import { reservationService } from "@/services/reservationService";
import { spaceService } from "@/services/spaceService";
import type { ReservationDto, SpaceDto } from "@/shared/types/api";
import { STATUS_LABELS, formatKRW } from "@/shared/constants/boxSpecs";
import useAuthStore from "@/shared/stores/useAuthStore";
import "./Dashboard.scss";

export default function HostDashboardPage() {
  const { user, openLoginModal } = useAuthStore();
  const [tab, setTab] = useState<"reservations" | "spaces">("reservations");
  const [reservations, setReservations] = useState<ReservationDto[]>([]);
  const [mySpaces, setMySpaces] = useState<SpaceDto[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [resList, spaceList] = await Promise.all([
        reservationService.getHostReservations(),
        spaceService.getMySpaces(),
      ]);
      setReservations(resList || []);
      setMySpaces(spaceList || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadAll();
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleStatus = async (id: number, status: "APPROVED" | "REJECTED") => {
    await reservationService.updateStatus(id, status);
    loadAll();
  };

  const handleDeleteSpace = async (id: number) => {
    if (!window.confirm("이 공간을 목록에서 삭제하시겠습니까?")) return;
    await spaceService.deleteSpace(id);
    loadAll();
  };

  if (!user) {
    return (
      <div className="detail-container bs-dash-empty">
        <h2>호스트 관리는 로그인이 필요합니다</h2>
        <p>호스트 체험 계정(김민수)으로 로그인하면 등록된 공간과 예약 승인 기능을 바로 테스트할 수 있습니다.</p>
        <button type="button" className="btn-primary" onClick={openLoginModal}>
          호스트 체험 로그인
        </button>
      </div>
    );
  }

  return (
    <div className="detail-container bs-dash">
      <div className="bs-dash__head">
        <div>
          <h1>호스트 대시보드</h1>
          <p>{user.name} 님의 등록 공간과 들어온 박스 보관 요청을 관리하세요.</p>
        </div>
        <Link to="/host/new" className="btn-primary bs-dash__add-btn">
          <Plus size={16} /> 새 공간 등록
        </Link>
      </div>

      <div className="bs-dash__tabs">
        <button
          type="button"
          className={tab === "reservations" ? "is-active" : ""}
          onClick={() => setTab("reservations")}
        >
          들어온 예약 요청 · 보관 장부 ({reservations.length})
        </button>
        <button
          type="button"
          className={tab === "spaces" ? "is-active" : ""}
          onClick={() => setTab("spaces")}
        >
          내가 등록한 공간 ({mySpaces.length})
        </button>
      </div>

      {loading ? (
        <p className="bs-dash__loading">불러오는 중...</p>
      ) : tab === "reservations" ? (
        reservations.length === 0 ? (
          <div className="bs-dash-empty">
            <h3>아직 들어온 예약 요청이 없습니다</h3>
            <p>빈 공간을 등록하면 동네 이웃들의 박스 보관 요청이 여기에 표시됩니다.</p>
          </div>
        ) : (
          <div className="bs-res-list">
            {reservations.map((item) => {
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
                      <span className="bs-res-card__district">
                        신청 게스트: {item.guestName} ({item.guestEmail})
                      </span>
                    </div>
                    <Link to={`/spaces/${item.spaceId}`} className="bs-res-card__title">
                      {item.spaceTitle}
                    </Link>
                    <div className="bs-res-card__meta">
                      {item.boxCode && <span className="bs-box-code">번호표 {item.boxCode}</span>}
                      <span>
                        <Package size={14} /> {item.boxSize}박스 {item.boxCount}개
                      </span>
                      <span>
                        <Calendar size={14} /> {item.startDate} ~ {item.endDate} ({item.months}개월)
                      </span>
                      {item.guestPhone && <span>연락처 {item.guestPhone}</span>}
                      {item.visitTimeSlot && <span>방문시간 {item.visitTimeSlot}</span>}
                      {item.inspectionAgreed && <span>🔍 개봉확인·봉인 동의</span>}
                      {item.sealRequested && <span>🔒 봉인 씰</span>}
                    </div>
                    {item.memo && <p className="bs-res-card__memo">보관 메모: {item.memo}</p>}
                  </div>

                  <div className="bs-res-card__right">
                    <strong>{formatKRW(item.totalPrice)}</strong>
                    {item.status === "PENDING" && (
                      <div className="bs-res-card__actions">
                        <button
                          type="button"
                          className="bs-mini-btn approve"
                          onClick={() => handleStatus(item.id, "APPROVED")}
                        >
                          <Check size={14} /> 승인
                        </button>
                        <button
                          type="button"
                          className="bs-mini-btn danger"
                          onClick={() => handleStatus(item.id, "REJECTED")}
                        >
                          <X size={14} /> 거절
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : mySpaces.length === 0 ? (
        <div className="bs-dash-empty">
          <h3>등록된 공간이 없습니다</h3>
          <Link to="/host/new" className="btn-primary">
            첫 번째 빈 공간 등록하기
          </Link>
        </div>
      ) : (
        <div className="bs-res-list">
          {mySpaces.map((sp) => (
            <div key={sp.id} className="bs-res-card">
              <Link to={`/spaces/${sp.id}`} className="bs-res-card__thumb">
                <img
                  src={
                    sp.imageUrls?.[0] ||
                    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80"
                  }
                  alt={sp.title}
                />
              </Link>
              <div className="bs-res-card__body">
                <div className="bs-res-card__top">
                  <span className="bs-res-card__district">
                    {sp.city} {sp.district}
                  </span>
                </div>
                <Link to={`/spaces/${sp.id}`} className="bs-res-card__title">
                  {sp.title}
                </Link>
                <div className="bs-res-card__meta">
                  <span>
                    잔여: S {sp.availableBoxesS}/{sp.maxBoxesS} · M {sp.availableBoxesM}/{sp.maxBoxesM} · L{" "}
                    {sp.availableBoxesL}/{sp.maxBoxesL}
                  </span>
                </div>
              </div>
              <div className="bs-res-card__right">
                <strong>{formatKRW(sp.pricePerMonthM)}/월</strong>
                <button
                  type="button"
                  className="bs-mini-btn danger"
                  onClick={() => handleDeleteSpace(sp.id)}
                >
                  <Trash2 size={14} /> 삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

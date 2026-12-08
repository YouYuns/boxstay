import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  Star,
} from "lucide-react";
import { spaceService } from "@/services/spaceService";
import { reservationService } from "@/services/reservationService";
import type { SpaceDto } from "@/shared/types/api";
import { BOX_SPECS, CATEGORY_LABELS, formatKRW } from "@/shared/constants/boxSpecs";
import useAuthStore from "@/shared/stores/useAuthStore";
import "./SpaceDetailPage.scss";

export default function SpaceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, openLoginModal } = useAuthStore();

  const [space, setSpace] = useState<SpaceDto | null>(null);
  const [loading, setLoading] = useState(true);

  const [boxSize, setBoxSize] = useState<"S" | "M" | "L">("M");
  const [boxCount, setBoxCount] = useState(1);
  const [months, setMonths] = useState(1);
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  });
  const [memo, setMemo] = useState("");
  const [visitTimeSlot, setVisitTimeSlot] = useState("");
  const [sealRequested, setSealRequested] = useState(true);
  const [inspectionAgreed, setInspectionAgreed] = useState(true);
  const [termsAgreed, setTermsAgreed] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    spaceService
      .getSpace(id)
      .then((data) => setSpace(data))
      .catch(() => setSpace(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="detail-container bs-detail-loading">
        공간 정보를 불러오는 중입니다...
      </div>
    );
  }

  if (!space) {
    return (
      <div className="detail-container bs-detail-loading">
        <p>존재하지 않는 공간입니다.</p>
        <Link to="/" className="btn-outline">
          목록으로 돌아가기
        </Link>
      </div>
    );
  }

  const availableMap = {
    S: space.availableBoxesS,
    M: space.availableBoxesM,
    L: space.availableBoxesL,
  };

  const priceMap = {
    S: space.pricePerMonthS,
    M: space.pricePerMonthM,
    L: space.pricePerMonthL,
  };

  const currentAvailable = availableMap[boxSize];
  const isMySpace = Boolean(user && space && user.id === space.hostId);
  const unitPrice = priceMap[boxSize];
  const subtotal = unitPrice * boxCount * months;
  const deposit = 10000 * boxCount;
  const serviceFee = Math.round(subtotal * 0.08);
  const totalPrice = subtotal + serviceFee + deposit;

  const images = space.imageUrls?.length
    ? space.imageUrls
    : ["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80"];

  const handleSizeChange = (size: "S" | "M" | "L") => {
    setBoxSize(size);
    const maxAvail = availableMap[size];
    if (boxCount > maxAvail) {
      setBoxCount(Math.max(1, maxAvail));
    }
  };

  const handleReserve = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!user) {
      openLoginModal();
      return;
    }

    if (currentAvailable < 1) {
      setFeedback({ type: "err", text: "선택한 규격 박스의 잔여 보관 공간이 없습니다." });
      return;
    }

    if (!termsAgreed || !inspectionAgreed) {
      setFeedback({
        type: "err",
        text: "금지 품목 특약 및 입고 시 개봉 확인·봉인 절차에 모두 동의해주세요.",
      });
      return;
    }

    setSubmitting(true);
    try {
      await reservationService.create({
        spaceId: space.id,
        boxSize,
        boxCount,
        startDate,
        months,
        sealRequested,
        inspectionAgreed,
        termsAgreed,
        visitTimeSlot: visitTimeSlot || space.availableHours,
        memo,
      });
      setFeedback({ type: "ok", text: "예약 요청이 완료되었습니다! 내 보관 예약 페이지로 이동합니다." });
      setTimeout(() => navigate("/trips"), 1000);
    } catch (err: any) {
      setFeedback({ type: "err", text: err?.message || "예약 요청 중 오류가 발생했습니다." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="detail-container bs-detail">
      <Link to="/" className="bs-detail__back">
        <ArrowLeft size={16} /> 전체 공간으로 돌아가기
      </Link>

      <div className="bs-detail__header">
        <h1>{space.title}</h1>
        <div className="bs-detail__meta">
          <span className="bs-detail__rating">
            <Star size={14} fill="#222222" stroke="#222222" />
            <strong>{space.rating.toFixed(2)}</strong>
            <span>(후기 {space.reviewCount}개)</span>
          </span>
          <span>·</span>
          <span className="bs-detail__loc">
            <MapPin size={14} /> {space.city} {space.district}
            {space.addressDetail ? ` · ${space.addressDetail}` : ""}
          </span>
        </div>
      </div>

      {/* Airbnb 5-Photo Bento Gallery */}
      <div className={`bs-gallery bs-gallery--count-${Math.min(images.length, 5)}`}>
        <div className="bs-gallery__main">
          <img src={images[0]} alt={space.title} />
        </div>
        {images.length > 1 && (
          <div className="bs-gallery__sub">
            {images.slice(1, 5).map((url, idx) => (
              <div key={idx} className="bs-gallery__sub-item">
                <img src={url} alt={`${space.title} ${idx + 2}`} />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bs-detail__content">
        <div className="bs-detail__left">
          <section className="bs-detail__host-bar">
            <div>
              <h2>
                {space.hostName} 님이 호스팅하는 {CATEGORY_LABELS[space.category] || "보관 공간"}
              </h2>
              <p>
                S박스 최대 {space.maxBoxesS}개 · M박스 최대 {space.maxBoxesM}개 · L박스 최대 {space.maxBoxesL}개
              </p>
            </div>
            <div className="bs-detail__host-avatar">
              {space.hostAvatarUrl ? (
                <img src={space.hostAvatarUrl} alt={space.hostName} />
              ) : (
                <span>{space.hostName.slice(0, 1)}</span>
              )}
            </div>
          </section>

          <section className="bs-detail__section">
            <h3>규격 박스별 잔여 수량 및 월 요금</h3>
            <div className="bs-spec-list">
              {BOX_SPECS.map((spec) => {
                const avail = availableMap[spec.size];
                const price = priceMap[spec.size];
                return (
                  <div
                    key={spec.size}
                    className={`bs-spec-item ${boxSize === spec.size ? "is-selected" : ""}`}
                    onClick={() => handleSizeChange(spec.size)}
                  >
                    <div className="bs-spec-item__left">
                      <span className="bs-spec-item__badge">{spec.size}</span>
                      <div>
                        <strong>{spec.label}</strong>
                        <p>
                          {spec.dimensions} ({spec.maxWeight}) · {spec.examples}
                        </p>
                      </div>
                    </div>
                    <div className="bs-spec-item__right">
                      <strong>{formatKRW(price)}/월</strong>
                      <span className={avail > 0 ? "avail" : "soldout"}>
                        {avail > 0 ? `잔여 ${avail}박스` : "마감"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bs-detail__section">
            <h3>공간 소개</h3>
            <p className="bs-detail__desc">{space.description}</p>
          </section>

          <section className="bs-detail__section">
            <h3>보관 환경 및 편의시설</h3>
            <div className="bs-amenities">
              {space.amenities.map((item) => (
                <div key={item} className="bs-amenities__item">
                  <CheckCircle2 size={18} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bs-detail__section">
            <h3>보관 이용 규칙 · 안심 운영 정책</h3>
            <div className="bs-rules-box">
              <ShieldCheck size={20} />
              <div>
                <p>{space.rules}</p>
                <ul className="bs-safety-list">
                  <li>
                    <strong>공간 적법성 · 소유 구분:</strong>{" "}
                    {space.ownershipType || "자가 아파트 (소량 · 정기 슬롯 공유)"} (임대차·관리규약 확인 완료)
                  </li>
                  <li>
                    <strong>정기 입·출고 가능 시간:</strong>{" "}
                    {space.availableHours || "화·목 18:00~20:00 / 토 10:00~12:00 (예약제 · 수시 방문 불가)"}
                  </li>
                  <li>
                    <strong>개봉 검수 후 즉시 봉인:</strong> 입고 시 호스트 입회 하에 열린 상태로 품목 육안 확인 → 즉시 봉인 씰/자물쇠 부착
                  </li>
                  <li>
                    <strong>배상 책임 한도:</strong> 박스당 최대{" "}
                    {formatKRW(space.maxLiabilityPerBox || 300000)} 한도 (현금·귀금속·고가품 보관 제한)
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <aside className="bs-detail__right">
          <form className="bs-booking-card" onSubmit={handleReserve}>
            <div className="bs-booking-card__price-row">
              <div>
                <strong>{formatKRW(unitPrice)}</strong>
                <span> / {boxSize}박스·월</span>
              </div>
              <span className="bs-booking-card__rating">
                <Star size={13} fill="#222222" stroke="#222222" /> {space.rating.toFixed(2)}
              </span>
            </div>

            <div className="bs-booking-card__sizes">
              {(["S", "M", "L"] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className={boxSize === sz ? "is-active" : ""}
                  onClick={() => handleSizeChange(sz)}
                >
                  <strong>{sz} 박스</strong>
                  <span>잔여 {availableMap[sz]}</span>
                </button>
              ))}
            </div>

            <div className="bs-booking-card__grid">
              <div className="bs-booking-card__cell">
                <label>보관 시작일</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>
              <div className="bs-booking-card__cell">
                <label>보관 기간</label>
                <select value={months} onChange={(e) => setMonths(Number(e.target.value))}>
                  <option value={1}>1개월</option>
                  <option value={2}>2개월</option>
                  <option value={3}>3개월</option>
                  <option value={6}>6개월</option>
                  <option value={12}>12개월</option>
                </select>
              </div>
            </div>

            <div className="bs-booking-card__stepper">
              <div>
                <label>박스 수량</label>
                <span>최대 {currentAvailable}개 예약 가능</span>
              </div>
              <div className="bs-stepper-ctrl">
                <button
                  type="button"
                  disabled={boxCount <= 1}
                  onClick={() => setBoxCount((c) => Math.max(1, c - 1))}
                >
                  <Minus size={14} />
                </button>
                <strong>{boxCount}</strong>
                <button
                  type="button"
                  disabled={boxCount >= currentAvailable}
                  onClick={() => setBoxCount((c) => Math.min(currentAvailable, c + 1))}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className="bs-booking-card__memo">
              <label>희망 입·출고 방문 시간대 (사전 예약제)</label>
              <input
                type="text"
                placeholder={space.availableHours || "예: 화·목 18:00~20:00 중 방문"}
                value={visitTimeSlot}
                onChange={(e) => setVisitTimeSlot(e.target.value)}
              />
            </div>

            <div className="bs-booking-card__memo">
              <label>보관 물품 간단 메모 (선택)</label>
              <input
                type="text"
                placeholder="예: 원룸 겨울옷, 이사 임시짐, 취미 수집품 등"
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
              />
            </div>

            <div className="bs-booking-card__checks">
              <label className="bs-check-row">
                <input
                  type="checkbox"
                  checked={sealRequested}
                  onChange={(e) => setSealRequested(e.target.checked)}
                />
                <span>특수 봉인 씰(Seal) / 자물쇠 보안 적용 요청 (프라이버시 보장)</span>
              </label>
              <label className="bs-check-row">
                <input
                  type="checkbox"
                  checked={inspectionAgreed}
                  onChange={(e) => setInspectionAgreed(e.target.checked)}
                />
                <span>
                  [필수] 입고 시 호스트 입회 하에 개봉 품목 육안 확인 후 봉인하는 절차에 동의합니다.
                </span>
              </label>
              <label className="bs-check-row">
                <input
                  type="checkbox"
                  checked={termsAgreed}
                  onChange={(e) => setTermsAgreed(e.target.checked)}
                />
                <span>
                  [필수] 음식물·장물·위험물 반입 금지 및 박스당 최대{" "}
                  {formatKRW(space.maxLiabilityPerBox || 300000)} 배상 한계 특약에 동의합니다.
                </span>
              </label>
            </div>

            {feedback && (
              <div className={`bs-booking-card__feedback ${feedback.type}`}>
                {feedback.text}
              </div>
            )}

            {isMySpace && (
              <div className="bs-booking-card__owner-notice">
                <strong>내가 등록한 공간입니다</strong>
                <span>본인 공간에는 예약 신청할 수 없으며, 호스트 관리에서 요청을 승인할 수 있습니다.</span>
                <Link to="/host/dashboard" className="btn-outline bs-owner-btn">
                  호스트 관리로 이동
                </Link>
              </div>
            )}

            <button
              type="submit"
              className="btn-primary bs-booking-card__cta"
              disabled={submitting || currentAvailable < 1 || isMySpace}
            >
              <Package size={17} />
              {isMySpace
                ? "내 공간 (예약 불가)"
                : submitting
                  ? "예약 요청 중..."
                  : currentAvailable < 1
                    ? "해당 규격 마감"
                    : user
                      ? "보관 예약 요청하기"
                      : "로그인 후 예약 요청하기"}
            </button>

            <p className="bs-booking-card__note">호스트 승인 시 고유 박스 번호표(예: B-01)가 자동 발급됩니다.</p>

            <div className="bs-booking-card__summary">
              <div>
                <span>
                  {formatKRW(unitPrice)} × {boxCount}박스 × {months}개월
                </span>
                <span>{formatKRW(subtotal)}</span>
              </div>
              <div>
                <span>보증금 (박스당 ₩10,000 · 출고 시 환급)</span>
                <span>{formatKRW(deposit)}</span>
              </div>
              <div>
                <span>박스스테이 안전보관 수수료 (8%)</span>
                <span>{formatKRW(serviceFee)}</span>
              </div>
              <div className="total">
                <strong>총 예상 금액</strong>
                <strong>{formatKRW(totalPrice)}</strong>
              </div>
            </div>
          </form>
        </aside>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calculator, ImagePlus, Sparkles, Trash2, UploadCloud } from "lucide-react";
import { fileService } from "@/services/fileService";
import { spaceService } from "@/services/spaceService";
import { AMENITY_OPTIONS, formatKRW } from "@/shared/constants/boxSpecs";
import useAuthStore from "@/shared/stores/useAuthStore";
import "./HostNewSpacePage.scss";

export default function HostNewSpacePage() {
  const navigate = useNavigate();
  const { user, openLoginModal } = useAuthStore();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("PANTRY");
  const [city, setCity] = useState("서울");
  const [district, setDistrict] = useState("");
  const [addressDetail, setAddressDetail] = useState("");
  const [description, setDescription] = useState("");
  const [rules, setRules] = useState("");

  const [maxBoxesS, setMaxBoxesS] = useState(10);
  const [maxBoxesM, setMaxBoxesM] = useState(15);
  const [maxBoxesL, setMaxBoxesL] = useState(5);

  const [pricePerMonthS, setPricePerMonthS] = useState(16000);
  const [pricePerMonthM, setPricePerMonthM] = useState(22000);
  const [pricePerMonthL, setPricePerMonthL] = useState(28000);

  const [amenities, setAmenities] = useState<string[]>([
    "항온/제습",
    "철제 앵글 선반",
    "봉인 씰 제공",
    "엘리베이터",
  ]);
  const [ownershipType, setOwnershipType] = useState("자가 아파트 (소량 · 정기 슬롯 공유)");
  const [availableHours, setAvailableHours] = useState("화·목 18:00~20:00 / 토 10:00~12:00 (예약제)");
  const [maxLiabilityPerBox, setMaxLiabilityPerBox] = useState(300000);
  const [legalConfirmed, setLegalConfirmed] = useState(true);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const totalBoxes = maxBoxesS + maxBoxesM + maxBoxesL;
  const maxMonthlyRevenue =
    maxBoxesS * pricePerMonthS + maxBoxesM * pricePerMonthM + maxBoxesL * pricePerMonthL;

  const applyMasterBedroomPreset = () => {
    setTitle("안방 통째로 3단 철제 앵글 스토리지 · 대형 50박스 수용");
    setCategory("STORAGE");
    setCity("서울");
    setDistrict("강남구 대치동");
    setAddressDetail("아파트 안방 전용 3단 앵글 선반 (구루마 카트 비치)");
    setMaxBoxesS(15);
    setMaxBoxesM(25);
    setMaxBoxesL(10);
    setPricePerMonthS(18000);
    setPricePerMonthM(25000);
    setPricePerMonthL(30000);
    setAmenities(["항온/제습", "철제 앵글 선반", "이동식 카트(구루마)", "봉인 씰 제공", "리빙박스 제공", "엘리베이터"]);
    setDescription(
      "거실과 작은방은 주거 공간으로 쓰면서, 넓은 안방 벽면에 3단 조립식 철제 앵글을 설치해 50박스 이상 수납할 수 있는 미니 창고입니다. 청소나 숙박객 응대 없이 편한 시간에만 예약제로 박스를 입·출고합니다.",
    );
  };

  if (!user) {
    return (
      <div className="detail-container bs-host-guard">
        <h2>호스트 공간 등록은 로그인이 필요합니다</h2>
        <p>상단 또는 아래 버튼으로 1초 체험 로그인 후 바로 공간을 등록해 보세요.</p>
        <button type="button" className="btn-primary" onClick={openLoginModal}>
          로그인 / 체험하기
        </button>
      </div>
    );
  }

  const toggleAmenity = (item: string) => {
    setAmenities((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item],
    );
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    if (files.length === 0) return;
    setUploading(true);
    setError("");
    try {
      const urls = await fileService.uploadMulti(files);
      setImageUrls((prev) => [...prev, ...urls]);
    } catch (err: any) {
      setError(err?.message || "사진 업로드에 실패했습니다.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const removeImage = (idx: number) => {
    setImageUrls((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!legalConfirmed) {
      setError("임대차 계약 및 공동주택 관리규약 준수 확인에 동의해주세요.");
      return;
    }
    setSubmitting(true);
    try {
      const created = await spaceService.createSpace({
        title,
        category,
        city,
        district,
        addressDetail,
        description,
        rules,
        maxBoxesS,
        maxBoxesM,
        maxBoxesL,
        pricePerMonthS,
        pricePerMonthM,
        pricePerMonthL,
        amenities,
        imageUrls,
        ownershipType,
        availableHours,
        legalConfirmed,
        maxLiabilityPerBox,
      });
      navigate(`/spaces/${created.id}`);
    } catch (err: any) {
      setError(err?.message || "공간 등록 중 오류가 발생했습니다.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="detail-container bs-host-new">
      <div className="bs-host-new__head">
        <h1>우리 집 빈 공간 호스팅하기</h1>
        <p>남는 팬트리, 드레스룸, 베란다 공간을 규격 박스로 공유하고 매달 부수입을 만들어보세요.</p>
      </div>

      <form className="bs-host-form" onSubmit={handleSubmit}>
        <section className="bs-host-form__section">
          <h3>1. 기본 정보</h3>
          <div className="bs-field">
            <label>공간 제목 *</label>
            <input
              type="text"
              placeholder="예: 강남역 도보 5분 · 신축 오피스텔 실내 팬트리"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="bs-field-row cols-3">
            <div className="bs-field">
              <label>공간 유형 *</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="PANTRY">팬트리/수납장</option>
                <option value="DRESSROOM">드레스룸/옷장</option>
                <option value="VERANDA">베란다/다용도실</option>
                <option value="STORAGE">창고/독립공간</option>
                <option value="STUDIO">원룸/오피스텔</option>
              </select>
            </div>
            <div className="bs-field">
              <label>시/도 *</label>
              <input
                type="text"
                placeholder="서울, 경기, 부산..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />
            </div>
            <div className="bs-field">
              <label>구/동 위치 *</label>
              <input
                type="text"
                placeholder="예: 강남구 역삼동"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="bs-field">
            <label>상세 위치 안내 (예약 확정 전에는 동 단위까지만 노출 권장)</label>
            <input
              type="text"
              placeholder="예: 역삼역 3번 출구 도보 5분, 신축 오피스텔 8층"
              value={addressDetail}
              onChange={(e) => setAddressDetail(e.target.value)}
            />
          </div>
        </section>

        <section className="bs-host-form__section">
          <div className="bs-section-head">
            <h3>2. 규격 박스(50L~100L) 수용량 및 월 요금</h3>
            <button type="button" className="bs-preset-btn" onClick={applyMasterBedroomPreset}>
              <Sparkles size={14} /> 안방 3단 앵글 50박스 시뮬레이션 채우기
            </button>
          </div>
          <div className="bs-box-table">
            <div className="bs-box-table__row bs-box-table__head">
              <span>표준 규격 (이삿짐/리빙박스)</span>
              <span>최대 보관 개수</span>
              <span>박스당 월 요금 (원)</span>
            </div>
            <div className="bs-box-table__row">
              <strong>S 박스 (50L · 우체국 5호)</strong>
              <input
                type="number"
                min={0}
                value={maxBoxesS}
                onChange={(e) => setMaxBoxesS(Number(e.target.value))}
              />
              <input
                type="number"
                min={1000}
                step={500}
                value={pricePerMonthS}
                onChange={(e) => setPricePerMonthS(Number(e.target.value))}
              />
            </div>
            <div className="bs-box-table__row">
              <strong>M 박스 (70L · 표준 리빙박스)</strong>
              <input
                type="number"
                min={0}
                value={maxBoxesM}
                onChange={(e) => setMaxBoxesM(Number(e.target.value))}
              />
              <input
                type="number"
                min={1000}
                step={500}
                value={pricePerMonthM}
                onChange={(e) => setPricePerMonthM(Number(e.target.value))}
              />
            </div>
            <div className="bs-box-table__row">
              <strong>L 박스 (100L · 대형 이삿짐)</strong>
              <input
                type="number"
                min={0}
                value={maxBoxesL}
                onChange={(e) => setMaxBoxesL(Number(e.target.value))}
              />
              <input
                type="number"
                min={1000}
                step={500}
                value={pricePerMonthL}
                onChange={(e) => setPricePerMonthL(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="bs-revenue-sim">
            <div className="bs-revenue-sim__top">
              <Calculator size={18} />
              <strong>호스트 예상 월 수익 시뮬레이터</strong>
            </div>
            <div className="bs-revenue-sim__numbers">
              <div>
                <span>총 수용 가능 박스</span>
                <strong>{totalBoxes}박스</strong>
              </div>
              <div>
                <span>100% 만실 시 월 예상 수익</span>
                <strong className="accent">{formatKRW(maxMonthlyRevenue)} / 월</strong>
              </div>
              <div>
                <span>70% 가동 시 안정 월 수익</span>
                <strong>{formatKRW(Math.round(maxMonthlyRevenue * 0.7))} / 월</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="bs-host-form__section">
          <h3>3. 보관 환경 & 편의시설</h3>
          <div className="bs-chip-group">
            {AMENITY_OPTIONS.map((item) => (
              <button
                key={item}
                type="button"
                className={`bs-chip ${amenities.includes(item) ? "is-selected" : ""}`}
                onClick={() => toggleAmenity(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="bs-host-form__section">
          <h3>4. 공간 사진 업로드</h3>
          <label className="bs-upload-drop">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              disabled={uploading}
            />
            {uploading ? <UploadCloud size={26} /> : <ImagePlus size={26} />}
            <strong>{uploading ? "사진 업로드 중..." : "클릭하여 공간 사진을 추가하세요"}</strong>
            <span>여러 장 선택 가능 · 미등록 시 기본 대표 이미지가 적용됩니다</span>
          </label>

          {imageUrls.length > 0 && (
            <div className="bs-upload-preview">
              {imageUrls.map((url, idx) => (
                <div key={idx} className="bs-upload-preview__item">
                  <img src={url} alt={`업로드 ${idx + 1}`} />
                  <button type="button" onClick={() => removeImage(idx)}>
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="bs-host-form__section">
          <h3>5. 상세 설명 및 이용 규칙</h3>
          <div className="bs-field">
            <label>공간 설명 *</label>
            <textarea
              rows={4}
              placeholder="공간의 습도/보안 환경, 추천 보관 물품, 입출고 가능 시간 등을 자유롭게 적어주세요."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div className="bs-field">
            <label>이용 규칙 (선택)</label>
            <textarea
              rows={2}
              placeholder="예: 음식물 및 위험물 보관 불가, 평일 저녁 7시 이후 입출고 가능"
              value={rules}
              onChange={(e) => setRules(e.target.value)}
            />
          </div>
        </section>

        <section className="bs-host-form__section">
          <h3>6. 안심 운영 · 법적 리스크 방지 설정</h3>
          <div className="bs-field-row cols-3">
            <div className="bs-field">
              <label>공간 소유 / 건물 형태 *</label>
              <select value={ownershipType} onChange={(e) => setOwnershipType(e.target.value)}>
                <option value="자가 단독주택 1층 독립 공간">자가 단독주택 (법적/민원 최소)</option>
                <option value="상가·오피스 유휴 창고">상가 · 유휴 오피스 공간</option>
                <option value="자가 아파트 (소량 · 정기 슬롯 공유)">자가 아파트/빌라 (소량 공유)</option>
                <option value="임대인 서면 동의 완료">임대인 서면 동의 완료 세대</option>
              </select>
            </div>
            <div className="bs-field">
              <label>고정 입·출고 시간대 (24시간 대기 방지) *</label>
              <input
                type="text"
                placeholder="예: 화·목 18:00~20:00 / 토 10:00~12:00"
                value={availableHours}
                onChange={(e) => setAvailableHours(e.target.value)}
                required
              />
            </div>
            <div className="bs-field">
              <label>박스당 최대 배상 한도 (특약)</label>
              <select
                value={maxLiabilityPerBox}
                onChange={(e) => setMaxLiabilityPerBox(Number(e.target.value))}
              >
                <option value={200000}>박스당 최대 20만 원</option>
                <option value={300000}>박스당 최대 30만 원 (표준)</option>
                <option value={500000}>박스당 최대 50만 원</option>
              </select>
            </div>
          </div>

          <label className="bs-legal-check">
            <input
              type="checkbox"
              checked={legalConfirmed}
              onChange={(e) => setLegalConfirmed(e.target.checked)}
            />
            <span>
              [필수] 임대차 계약 위반(무단 전대) 및 공동주택 관리규약·건축법상 위법 소지가 없음을 확인하며,
              입고 시 개봉 품목 육안 확인 후 봉인하는 원칙을 준수합니다.
            </span>
          </label>
        </section>

        {error && <p className="bs-host-form__error">{error}</p>}

        <div className="bs-host-form__actions">
          <button type="button" className="btn-outline" onClick={() => navigate(-1)}>
            취소
          </button>
          <button type="submit" className="btn-primary" disabled={submitting || uploading}>
            {submitting ? "등록 중..." : "공간 등록 완료하기"}
          </button>
        </div>
      </form>
    </div>
  );
}

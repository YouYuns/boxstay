import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  LayoutGrid,
  Archive,
  Shirt,
  Sun,
  Warehouse,
  Building2,
  Droplets,
  ShieldCheck,
  ArrowUpDown,
  Car,
  Box,
  RotateCcw,
} from "lucide-react";
import { spaceService } from "@/services/spaceService";
import type { SpaceDto } from "@/shared/types/api";
import { SPACE_CATEGORIES } from "@/shared/constants/boxSpecs";
import SpaceCard from "@/features/spaces/components/SpaceCard";
import BoxGuideModal from "@/features/spaces/components/BoxGuideModal";
import "./HomePage.scss";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  ALL: <LayoutGrid size={22} strokeWidth={1.8} />,
  PANTRY: <Archive size={22} strokeWidth={1.8} />,
  DRESSROOM: <Shirt size={22} strokeWidth={1.8} />,
  VERANDA: <Sun size={22} strokeWidth={1.8} />,
  STORAGE: <Warehouse size={22} strokeWidth={1.8} />,
  STUDIO: <Building2 size={22} strokeWidth={1.8} />,
  CLIMATE: <Droplets size={22} strokeWidth={1.8} />,
  CCTV: <ShieldCheck size={22} strokeWidth={1.8} />,
  ELEVATOR: <ArrowUpDown size={22} strokeWidth={1.8} />,
  PARKING: <Car size={22} strokeWidth={1.8} />,
};

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [spaces, setSpaces] = useState<SpaceDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [guideOpen, setGuideOpen] = useState(false);

  const keyword = searchParams.get("keyword") || "";
  const category = searchParams.get("category") || "ALL";
  const boxSize = searchParams.get("boxSize") || "";
  const minBoxes = searchParams.get("minBoxes") ? Number(searchParams.get("minBoxes")) : undefined;

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    spaceService
      .getSpaces({
        keyword: keyword || undefined,
        category: category === "ALL" ? undefined : category,
        boxSize: boxSize || undefined,
        minBoxes,
      })
      .then((list) => {
        if (mounted) setSpaces(list || []);
      })
      .catch((err) => {
        console.error(err);
        if (mounted) setSpaces([]);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [keyword, category, boxSize, minBoxes]);

  const handleCategoryChange = (catKey: string) => {
    const next = new URLSearchParams(searchParams);
    if (catKey === "ALL") {
      next.delete("category");
    } else {
      next.set("category", catKey);
    }
    setSearchParams(next);
  };

  const resetFilters = () => {
    setSearchParams({});
  };

  const hasFilter = Boolean(keyword || (category && category !== "ALL") || minBoxes);

  return (
    <div className="bs-home">
      <div className="bs-catbar">
        <div className="container bs-catbar__inner">
          <div className="bs-catbar__list">
            {SPACE_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                className={`bs-catbar__item ${category === cat.key ? "is-active" : ""}`}
                onClick={() => handleCategoryChange(cat.key)}
              >
                {CATEGORY_ICONS[cat.key]}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="bs-catbar__guide-btn"
            onClick={() => setGuideOpen(true)}
          >
            <Box size={16} />
            <span>규격 박스 안내</span>
          </button>
        </div>
      </div>

      <main className="container bs-home__main">
        {hasFilter && (
          <div className="bs-home__filter-bar">
            <span>
              검색 결과 <strong>{spaces.length}개</strong> 공간
              {keyword && ` · "${keyword}"`}
              {minBoxes && ` · ${boxSize || "M"}박스 ${minBoxes}개 이상`}
            </span>
            <button type="button" onClick={resetFilters}>
              <RotateCcw size={14} /> 필터 초기화
            </button>
          </div>
        )}

        {loading ? (
          <div className="bs-grid">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div key={idx} className="bs-skeleton">
                <div className="bs-skeleton__img" />
                <div className="bs-skeleton__line w-70" />
                <div className="bs-skeleton__line w-50" />
                <div className="bs-skeleton__line w-40" />
              </div>
            ))}
          </div>
        ) : spaces.length === 0 ? (
          <div className="bs-empty">
            <h3>조건에 맞는 빈 공간을 찾지 못했습니다</h3>
            <p>지역 검색어를 넓히거나 박스 개수 조건을 조정해 보세요.</p>
            <button type="button" className="btn-outline" onClick={resetFilters}>
              전체 공간 보기
            </button>
          </div>
        ) : (
          <div className="bs-grid">
            {spaces.map((space) => (
              <SpaceCard key={space.id} space={space} />
            ))}
          </div>
        )}
      </main>

      <BoxGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}

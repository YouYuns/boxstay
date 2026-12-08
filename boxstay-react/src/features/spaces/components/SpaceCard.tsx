import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Heart, Star } from "lucide-react";
import type { SpaceDto } from "@/shared/types/api";
import { CATEGORY_LABELS, formatKRW } from "@/shared/constants/boxSpecs";
import useAuthStore from "@/shared/stores/useAuthStore";
import "./SpaceCard.scss";

interface Props {
  space: SpaceDto;
}

export default function SpaceCard({ space }: Props) {
  const user = useAuthStore((s) => s.user);
  const isOwner = Boolean(user && user.id === space.hostId);
  const images = space.imageUrls?.length
    ? space.imageUrls
    : ["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80"];
  const [imgIdx, setImgIdx] = useState(0);
  const [liked, setLiked] = useState(false);

  const prevImg = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImg = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const toggleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLiked((prev) => !prev);
  };

  const totalAvail = space.availableBoxesS + space.availableBoxesM + space.availableBoxesL;

  return (
    <Link to={`/spaces/${space.id}`} className="bs-card">
      <div className="bs-card__media">
        <img src={images[imgIdx]} alt={space.title} loading="lazy" />

        {isOwner ? (
          <span className="bs-card__badge bs-card__badge--mine">내 공간</span>
        ) : (
          space.badge && <span className="bs-card__badge">{space.badge}</span>
        )}

        <button
          type="button"
          className={`bs-card__heart ${liked ? "is-liked" : ""}`}
          onClick={toggleLike}
          aria-label="위시리스트"
        >
          <Heart size={20} fill={liked ? "#ff385c" : "rgba(0,0,0,0.45)"} stroke="#ffffff" strokeWidth={2} />
        </button>

        {images.length > 1 && (
          <>
            <button type="button" className="bs-card__nav bs-card__nav--prev" onClick={prevImg}>
              <ChevronLeft size={16} />
            </button>
            <button type="button" className="bs-card__nav bs-card__nav--next" onClick={nextImg}>
              <ChevronRight size={16} />
            </button>
            <div className="bs-card__dots">
              {images.slice(0, 5).map((_, i) => (
                <span key={i} className={i === imgIdx ? "active" : ""} />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="bs-card__info">
        <div className="bs-card__row">
          <h3 className="bs-card__location">
            {space.city} {space.district}
          </h3>
          <span className="bs-card__rating">
            <Star size={13} fill="#222222" stroke="#222222" />
            {space.rating.toFixed(2)}
          </span>
        </div>

        <p className="bs-card__subtitle">
          {CATEGORY_LABELS[space.category] || space.category} · {space.hostName} 호스트
        </p>

        <p className="bs-card__capacity">
          M박스 잔여 {space.availableBoxesM}개 · 총 {totalAvail}박스 보관 가능
        </p>

        <div className="bs-card__price">
          <strong>{formatKRW(space.pricePerMonthM)}</strong>
          <span> / M박스·월</span>
        </div>
      </div>
    </Link>
  );
}

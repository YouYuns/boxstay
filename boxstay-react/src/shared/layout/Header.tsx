import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Menu, Package, Search, User, LogOut, LayoutDashboard, CalendarCheck, PlusCircle, RefreshCw } from "lucide-react";
import { authService } from "@/services/authService";
import useAuthStore from "@/shared/stores/useAuthStore";
import "./Header.scss";

export default function Header() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, openLoginModal, setAuth, logout } = useAuthStore();

  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const [boxSize, setBoxSize] = useState(searchParams.get("boxSize") || "M");
  const [minBoxes, setMinBoxes] = useState(searchParams.get("minBoxes") || "");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setKeyword(searchParams.get("keyword") || "");
    setBoxSize(searchParams.get("boxSize") || "M");
    setMinBoxes(searchParams.get("minBoxes") || "");
  }, [searchParams]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("keyword", keyword.trim());
    if (boxSize) params.set("boxSize", boxSize);
    if (minBoxes && Number(minBoxes) > 0) params.set("minBoxes", minBoxes);
    const cat = searchParams.get("category");
    if (cat) params.set("category", cat);
    navigate(`/?${params.toString()}`);
  };

  const handleHostClick = () => {
    if (!user) {
      openLoginModal();
      return;
    }
    navigate("/host/new");
  };

  const isHost = user?.role === "HOST";

  const handleQuickSwitch = async () => {
    const target = isHost ? "guest" : "host";
    try {
      const res = await authService.demoLogin(target);
      setAuth(res.accessToken, res.user);
      setMenuOpen(false);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <header className="bs-header">
      <div className="container bs-header__inner">
        <Link to="/" className="bs-header__logo">
          <span className="bs-header__logo-icon">
            <Package size={22} strokeWidth={2.4} />
          </span>
          <span className="bs-header__logo-text">boxstay</span>
        </Link>

        <form className="bs-search-pill" onSubmit={handleSearch}>
          <div className="bs-search-pill__field bs-search-pill__field--location">
            <label>위치</label>
            <input
              type="text"
              placeholder="강남, 성수, 마포, 판교..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <span className="bs-search-pill__divider" />
          <div className="bs-search-pill__field bs-search-pill__field--size">
            <label>박스 규격</label>
            <select value={boxSize} onChange={(e) => setBoxSize(e.target.value)}>
              <option value="S">S 박스 (소형)</option>
              <option value="M">M 박스 (표준)</option>
              <option value="L">L 박스 (대형)</option>
            </select>
          </div>
          <span className="bs-search-pill__divider" />
          <div className="bs-search-pill__field bs-search-pill__field--count">
            <label>박스 개수</label>
            <input
              type="number"
              min={1}
              max={30}
              placeholder="개수 선택"
              value={minBoxes}
              onChange={(e) => setMinBoxes(e.target.value)}
            />
          </div>
          <button type="submit" className="bs-search-pill__submit" aria-label="검색">
            <Search size={16} strokeWidth={2.8} />
          </button>
        </form>

        <div className="bs-header__actions">
          <button type="button" className="bs-header__host-btn" onClick={handleHostClick}>
            내 공간 호스팅하기
          </button>

          <div className="bs-user-menu" ref={menuRef}>
            <button
              type="button"
              className="bs-user-menu__trigger"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <Menu size={16} />
              {user ? (
                <>
                  <span className={`bs-role-pill ${isHost ? "is-host" : "is-guest"}`}>
                    {isHost ? "호스트" : "게스트"}
                  </span>
                  <span className="bs-user-menu__avatar">
                    {user.name.slice(0, 1)}
                  </span>
                </>
              ) : (
                <span className="bs-user-menu__avatar bs-user-menu__avatar--guest">
                  <User size={15} />
                </span>
              )}
            </button>

            {menuOpen && (
              <div className="bs-user-menu__dropdown">
                {user ? (
                  <>
                    <div className="bs-user-menu__profile">
                      <strong>
                        {user.name}{" "}
                        <em className={`bs-role-tag ${isHost ? "is-host" : "is-guest"}`}>
                          {isHost ? "호스트" : "게스트"}
                        </em>
                      </strong>
                      <span>{user.email}</span>
                    </div>
                    <button type="button" className="bs-switch-role" onClick={handleQuickSwitch}>
                      <RefreshCw size={15} /> {isHost ? "게스트(박서준)로 체험 전환" : "호스트(김민수)로 체험 전환"}
                    </button>
                    <div className="bs-user-menu__sep" />
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        navigate("/trips");
                      }}
                    >
                      <CalendarCheck size={16} /> 내 보관 예약
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        navigate("/host/dashboard");
                      }}
                    >
                      <LayoutDashboard size={16} /> 호스트 관리
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        navigate("/host/new");
                      }}
                    >
                      <PlusCircle size={16} /> 빈 공간 등록하기
                    </button>
                    <div className="bs-user-menu__sep" />
                    <button
                      type="button"
                      className="danger"
                      onClick={() => {
                        setMenuOpen(false);
                        logout();
                        navigate("/");
                      }}
                    >
                      <LogOut size={16} /> 로그아웃
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="bold"
                      onClick={() => {
                        setMenuOpen(false);
                        openLoginModal();
                      }}
                    >
                      로그인 / 1초 체험하기
                    </button>
                    <div className="bs-user-menu__sep" />
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        openLoginModal();
                      }}
                    >
                      내 공간 호스팅하기
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

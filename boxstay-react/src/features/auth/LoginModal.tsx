import { useState } from "react";
import { X, Sparkles } from "lucide-react";
import { authService } from "@/services/authService";
import useAuthStore from "@/shared/stores/useAuthStore";
import "./LoginModal.scss";

export default function LoginModal() {
  const { loginModalOpen, closeLoginModal, setAuth } = useAuthStore();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!loginModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res =
        mode === "login"
          ? await authService.login(email, password)
          : await authService.signup({ email, password, name, phone });
      setAuth(res.accessToken, res.user);
    } catch (err: any) {
      setError(err?.message || "로그인에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (type: "guest" | "host") => {
    setError("");
    setLoading(true);
    try {
      const res = await authService.demoLogin(type);
      setAuth(res.accessToken, res.user);
    } catch (err: any) {
      setError(err?.message || "데모 로그인에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bs-modal-overlay" onClick={closeLoginModal}>
      <div className="bs-modal" onClick={(e) => e.stopPropagation()}>
        <div className="bs-modal__header">
          <button type="button" className="bs-modal__close" onClick={closeLoginModal}>
            <X size={18} />
          </button>
          <h3>{mode === "login" ? "로그인 또는 회원가입" : "회원가입"}</h3>
        </div>

        <div className="bs-modal__body">
          <h2 className="bs-modal__welcome">박스스테이에 오신 것을 환영합니다.</h2>

          <div className="bs-demo-box">
            <div className="bs-demo-box__title">
              <Sparkles size={15} /> 프로토타입 1초 체험 로그인
            </div>
            <div className="bs-demo-box__buttons">
              <button
                type="button"
                className="bs-demo-btn"
                disabled={loading}
                onClick={() => handleDemoLogin("guest")}
              >
                <strong>게스트 체험</strong>
                <span>박서준 (예약 신청)</span>
              </button>
              <button
                type="button"
                className="bs-demo-btn"
                disabled={loading}
                onClick={() => handleDemoLogin("host")}
              >
                <strong>호스트 체험</strong>
                <span>김민수 (공간 등록·승인)</span>
              </button>
            </div>
          </div>

          <div className="bs-modal__divider">
            <span>또는 이메일로 {mode === "login" ? "로그인" : "가입"}</span>
          </div>

          <form className="bs-auth-form" onSubmit={handleSubmit}>
            {mode === "signup" && (
              <>
                <input
                  type="text"
                  placeholder="이름 (예: 홍길동)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  type="tel"
                  placeholder="연락처 (선택, 010-0000-0000)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </>
            )}
            <input
              type="email"
              placeholder="이메일 주소"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="비밀번호 (4자 이상)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="bs-auth-form__error">{error}</p>}

            <button type="submit" className="btn-primary bs-auth-form__submit" disabled={loading}>
              {loading ? "처리 중..." : mode === "login" ? "계속하기" : "가입 완료"}
            </button>
          </form>

          <div className="bs-modal__switch">
            {mode === "login" ? (
              <>
                아직 계정이 없으신가요?{" "}
                <button type="button" onClick={() => setMode("signup")}>
                  회원가입
                </button>
              </>
            ) : (
              <>
                이미 계정이 있으신가요?{" "}
                <button type="button" onClick={() => setMode("login")}>
                  로그인
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

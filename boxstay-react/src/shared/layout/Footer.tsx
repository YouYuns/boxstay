import "./Footer.scss";

export default function Footer() {
  return (
    <footer className="bs-footer">
      <div className="container bs-footer__inner">
        <div className="bs-footer__left">
          <span>© 2026 BoxStay (박스스테이) Prototype</span>
          <span>·</span>
          <span>우리 동네 가정의 빈 공간을 규격 박스로 안전하게 공유합니다</span>
        </div>
        <div className="bs-footer__right">
          <span>Spring Boot + React + AWS</span>
        </div>
      </div>
    </footer>
  );
}

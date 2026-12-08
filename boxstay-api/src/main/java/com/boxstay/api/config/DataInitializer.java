package com.boxstay.api.config;

import com.boxstay.api.auth.entity.UserEntity;
import com.boxstay.api.auth.repository.UserRepository;
import com.boxstay.api.reservation.entity.ReservationEntity;
import com.boxstay.api.reservation.repository.ReservationRepository;
import com.boxstay.api.space.entity.SpaceEntity;
import com.boxstay.api.space.repository.SpaceRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final SpaceRepository spaceRepository;
    private final ReservationRepository reservationRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return;
        }

        log.info("Initializing BoxStay prototype demo data...");

        UserEntity host1 = userRepository.save(UserEntity.builder()
                .email("host@boxstay.kr")
                .password(passwordEncoder.encode("1234"))
                .name("김민수")
                .phone("010-2345-6789")
                .role("HOST")
                .avatarUrl("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80")
                .build());

        UserEntity host2 = userRepository.save(UserEntity.builder()
                .email("host2@boxstay.kr")
                .password(passwordEncoder.encode("1234"))
                .name("이지은")
                .phone("010-8765-4321")
                .role("HOST")
                .avatarUrl("https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80")
                .build());

        UserEntity guest = userRepository.save(UserEntity.builder()
                .email("guest@boxstay.kr")
                .password(passwordEncoder.encode("1234"))
                .name("박서준")
                .phone("010-1111-2222")
                .role("USER")
                .avatarUrl("https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80")
                .build());

        SpaceEntity s1 = spaceRepository.save(SpaceEntity.builder()
                .host(host1)
                .title("안방 통째로 3단 철제 앵글 스토리지 · 대형 60박스 수용 (시니어 호스트)")
                .category("STORAGE")
                .city("서울")
                .district("강남구 역삼동")
                .addressDetail("역삼역 도보 5분, 아파트 안방 전용 앵글 창고 (구루마 카트 비치)")
                .description("넓은 안방 벽면을 따라 튼튼한 3단 철제 앵글 선반을 설치해 최대 60박스 이상 깔끔하게 적재할 수 있는 개인 맞춤형 미니 창고입니다. 24시간 제습기 가동, 특수 봉인 씰 및 자물쇠 무료 제공, 무거운 박스를 편히 옮길 수 있는 이동식 카트(구루마)까지 준비되어 있습니다. 원룸 이사 임시짐·겨울 의류·키덜트 수집품 모두 환영합니다.")
                .rules("음식물·부패성 물품·인화성 위험물·불법물품·악취 물품 반입 엄금. 평일 10시~20시 / 주말 예약제 비대면 현관 입출고 가능. 자연재해·화재 등 배상 한계 특약 적용.")
                .maxBoxesS(20)
                .maxBoxesM(25)
                .maxBoxesL(15)
                .pricePerMonthS(18000)
                .pricePerMonthM(23000)
                .pricePerMonthL(29000)
                .amenities("항온/제습,철제 앵글 선반,이동식 카트(구루마),봉인 씰 제공,리빙박스 제공,24시간 CCTV,엘리베이터")
                .imageUrls(List.of(
                        "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80"
                ))
                .rating(4.98)
                .reviewCount(42)
                .badge("시니어 슈퍼호스트")
                .ownershipType("자가 아파트 (소량 · 정기 슬롯 공유)")
                .availableHours("화·목 18:00~20:00 / 토 10:00~12:00 (예약제)")
                .legalConfirmed(true)
                .maxLiabilityPerBox(300000)
                .build());

        SpaceEntity s2 = spaceRepository.save(SpaceEntity.builder()
                .host(host2)
                .title("성수동 아파트 여유 알파룸 · 원룸 1인가구 계절옷·리빙박스 전용")
                .category("DRESSROOM")
                .city("서울")
                .district("성동구 성수동2가")
                .addressDetail("서울숲 인근 신축 아파트 12층 · 비대면 현관 픽업")
                .description("자녀 독립 후 비워진 알파룸 선반 공간입니다. 70L~100L 표준 리빙박스 및 우체국 5호 이삿짐 박스에 딱 맞게 구역(A/B/C)이 나뉘어 있어 물건이 섞일 걱정이 없습니다. 제습기 상시 가동으로 겨울 패딩·코트·취미 수집품 보관에 인기가 많습니다.")
                .rules("밀봉 후 특수 봉인 씰을 부착해 프라이버시를 완벽 보장합니다. 음식물·위험물 반입 금지.")
                .maxBoxesS(15)
                .maxBoxesM(20)
                .maxBoxesL(10)
                .pricePerMonthS(16000)
                .pricePerMonthM(22000)
                .pricePerMonthL(28000)
                .amenities("항온/제습,철제 앵글 선반,봉인 씰 제공,엘리베이터,도어락 보안,무료 주차,비대면 픽업")
                .imageUrls(List.of(
                        "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80"
                ))
                .rating(4.95)
                .reviewCount(31)
                .badge("게스트 선호")
                .ownershipType("자가 아파트 (이웃 · 본인인증 전용)")
                .availableHours("월·수·금 19:00~21:00 / 현관 비대면 전달")
                .legalConfirmed(true)
                .maxLiabilityPerBox(300000)
                .build());

        spaceRepository.save(SpaceEntity.builder()
                .host(host1)
                .title("마포 연남동 주택 1층 독립 창고 · 캠핑장비 추천")
                .category("STORAGE")
                .city("서울")
                .district("마포구 연남동")
                .addressDetail("경의선 숲길 도보 5분, 1층 별도 출입구")
                .description("단독주택 1층에 마련된 깔끔한 독립 수납 창고입니다. 계단 없이 1층으로 바로 차량 정차 후 짐을 내릴 수 있어 무거운 L박스나 캠핑·골프 용품 보관에 최적화되어 있습니다. 외부 CCTV가 24시간 녹화됩니다.")
                .rules("차량 10분 임시 정차 가능합니다. 리튬배터리 대용량 제품 및 인화성 가스는 반입 금지입니다.")
                .maxBoxesS(8)
                .maxBoxesM(12)
                .maxBoxesL(8)
                .pricePerMonthS(9500)
                .pricePerMonthM(14000)
                .pricePerMonthL(20000)
                .amenities("24시간 CCTV,무료 주차,1층 진입,도어락 보안")
                .imageUrls(List.of(
                        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80"
                ))
                .rating(4.88)
                .reviewCount(19)
                .badge("1층 단독주택 · 합법 창고")
                .ownershipType("자가 단독주택 1층 독립 공간")
                .availableHours("평일 10:00~19:00 / 주말 10:00~15:00 (예약제)")
                .legalConfirmed(true)
                .maxLiabilityPerBox(500000)
                .build());

        spaceRepository.save(SpaceEntity.builder()
                .host(host2)
                .title("잠실 대단지 아파트 남향 확장 베란다 수납장")
                .category("VERANDA")
                .city("서울")
                .district("송파구 잠실동")
                .addressDetail("잠실새내역 도보 6분, 단지 내 지하주차장 직결")
                .description("해가 잘 들고 결로가 전혀 없는 남향 아파트의 붙박이 베란다 수납장입니다. 단열 시공이 되어 있어 사계절 온도 변화가 적고, 지하주차장에서 엘리베이터로 바로 올라오실 수 있습니다.")
                .rules("박스당 최대 20kg 이하로 포장 부탁드립니다. 관리사무소 방문 차량 등록 무료 지원합니다.")
                .maxBoxesS(10)
                .maxBoxesM(10)
                .maxBoxesL(5)
                .pricePerMonthS(10000)
                .pricePerMonthM(15000)
                .pricePerMonthL(21000)
                .amenities("항온/제습,엘리베이터,무료 주차,24시간 CCTV")
                .imageUrls(List.of(
                        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1000&q=80"
                ))
                .rating(4.94)
                .reviewCount(41)
                .badge("슈퍼호스트")
                .build());

        spaceRepository.save(SpaceEntity.builder()
                .host(host1)
                .title("판교 테크노밸리 신축 투룸 여유 알파룸")
                .category("PANTRY")
                .city("경기")
                .district("성남시 분당구 삼평동")
                .addressDetail("판교역 도보 8분, 신축 주상복합 15층")
                .description("IT 직장인 재택용으로 쓰다 남은 깔끔한 알파룸 한쪽 벽면 전체를 박스스테이 공간으로 공유합니다. 화이트 철제 랙에 규격 박스별로 라벨링하여 안전하게 관리해드립니다.")
                .rules("출퇴근 시간대(08~09시, 19~21시) 빠른 입출고 가능합니다.")
                .maxBoxesS(15)
                .maxBoxesM(10)
                .maxBoxesL(6)
                .pricePerMonthS(9000)
                .pricePerMonthM(13500)
                .pricePerMonthL(19000)
                .amenities("항온/제습,24시간 CCTV,엘리베이터,무료 주차,도어락 보안")
                .imageUrls(List.of(
                        "https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80"
                ))
                .rating(4.97)
                .reviewCount(22)
                .badge("게스트 선호")
                .build());

        spaceRepository.save(SpaceEntity.builder()
                .host(host2)
                .title("홍대입구역 5분 · 깔끔한 복층 오피스텔 상층 수납존")
                .category("STUDIO")
                .city("서울")
                .district("마포구 동교동")
                .addressDetail("홍대입구역 3번 출구 도보 5분")
                .description("자취생·유학생 방학 단기 짐 보관에 딱 좋은 복층 오피스텔 상층 수납존입니다. 이삿짐 정리나 해외 연수 기간 동안 박스 몇 개만 가볍게 맡기기 좋습니다.")
                .rules("최소 1개월부터 보관 가능하며, 학생/단기 보관 환영합니다.")
                .maxBoxesS(8)
                .maxBoxesM(6)
                .maxBoxesL(2)
                .pricePerMonthS(8500)
                .pricePerMonthM(12500)
                .pricePerMonthL(18000)
                .amenities("엘리베이터,도어락 보안,실내 쾌적")
                .imageUrls(List.of(
                        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80"
                ))
                .rating(4.85)
                .reviewCount(15)
                .badge("즉시 예약")
                .build());

        spaceRepository.save(SpaceEntity.builder()
                .host(host1)
                .title("용산 이촌동 한강뷰 아파트 붙박이장 · 서적/LP 추천")
                .category("DRESSROOM")
                .city("서울")
                .district("용산구 이촌동")
                .addressDetail("이촌역 도보 4분, 경비실 상주 단지")
                .description("직사광선이 들지 않는 쾌적한 실내 복도 붙박이장입니다. 습도 45~50%를 항상 유지하고 있어 도서, LP 레코드, 피규어 컬렉션 박스 보관에 안성맞춤입니다.")
                .rules("비흡연·반려동물 없는 가정입니다. 귀중품은 별도 보험 안내를 확인해주세요.")
                .maxBoxesS(12)
                .maxBoxesM(8)
                .maxBoxesL(3)
                .pricePerMonthS(11500)
                .pricePerMonthM(17000)
                .pricePerMonthL(24000)
                .amenities("항온/제습,24시간 CCTV,엘리베이터,무료 주차")
                .imageUrls(List.of(
                        "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1000&q=80"
                ))
                .rating(4.98)
                .reviewCount(31)
                .badge("게스트 선호")
                .build());

        spaceRepository.save(SpaceEntity.builder()
                .host(host2)
                .title("부산 해운대 센텀시티 아파트 세대 전용 창고")
                .category("STORAGE")
                .city("부산")
                .district("해운대구 우동")
                .addressDetail("센텀시티역 도보 5분, 지하 1층 세대 전용 창고")
                .description("아파트 지하에 배정된 개인 전용 락커형 세대 창고입니다. 출입 카드키로만 진입 가능하며 제습 설비가 갖추어져 있어 서핑보드 부속, 계절 이불, 대형 박스 보관에 넉넉합니다.")
                .rules("주차장에서 도보 30초 거리로 대형 박스 하차에 매우 편리합니다.")
                .maxBoxesS(10)
                .maxBoxesM(12)
                .maxBoxesL(8)
                .pricePerMonthS(8000)
                .pricePerMonthM(12000)
                .pricePerMonthL(17500)
                .amenities("24시간 CCTV,엘리베이터,무료 주차,항온/제습,도어락 보안")
                .imageUrls(List.of(
                        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80",
                        "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1000&q=80"
                ))
                .rating(4.91)
                .reviewCount(18)
                .badge("슈퍼호스트")
                .build());

        // Seed 2 realistic reservations so guest & host dashboards have immediate demo items
        reservationRepository.save(ReservationEntity.builder()
                .space(s1)
                .guest(guest)
                .boxSize("M")
                .boxCount(2)
                .startDate(LocalDate.now().plusDays(3))
                .months(3)
                .endDate(LocalDate.now().plusDays(3).plusMonths(3))
                .monthlyUnitPrice(23000)
                .deposit(20000)
                .serviceFee(11040)
                .totalPrice(169040)
                .boxCode("B-01")
                .sealRequested(true)
                .termsAgreed(true)
                .inspectionAgreed(true)
                .visitTimeSlot("화·목 18:00~20:00")
                .memo("원룸 이사 임시짐 · 겨울 패딩 및 취미용품 70L 리빙박스 2개 (봉인 씰 요청)")
                .status("PENDING")
                .build());

        reservationRepository.save(ReservationEntity.builder()
                .space(s2)
                .guest(guest)
                .boxSize("S")
                .boxCount(3)
                .startDate(LocalDate.now().minusDays(10))
                .months(2)
                .endDate(LocalDate.now().minusDays(10).plusMonths(2))
                .monthlyUnitPrice(16000)
                .deposit(30000)
                .serviceFee(7680)
                .totalPrice(133680)
                .boxCode("A-02")
                .sealRequested(true)
                .termsAgreed(true)
                .inspectionAgreed(true)
                .visitTimeSlot("월·수·금 19:00~21:00")
                .memo("키덜트 피규어 및 전공 서적 50L 우체국 5호 박스 3개 보관 중")
                .status("APPROVED")
                .build());

        log.info("BoxStay demo data initialized (3 users, 8 spaces, 2 reservations).");
    }
}

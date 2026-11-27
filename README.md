# SMILE HUNTER | Home 2026-11-27

기존 사용자 작성 HTML과 CSS를 기준으로 완성한 홈페이지. 압축 해제 후 VS Code에서 폴더를 열고 index.html을 Live Server로 실행하거나 브라우저에서 직접 열 수 있습니다. 빌드/패키지 설치 없음.

## 구조
- index.html: 기존 header_wrap, hero_wrap, card_wrap, hunt_wrap, spacetimes_wrap, undercontrol_wrap, ability_wrap, words_wrap, footer_wrap 등 유지
- css/style.css: 공통/개별/반응형 순서로 import
- css/common.css: 기존 브랜드 컬러, 폰트, 12컬럼 그리드, reset
- css/main.css: 섹션별 스타일
- css/responsive.css: 8컬럼(40/20), 4컬럼(20/16), 화면 크기에 따른 재배치
- js/main.js: 마우스 가로 좌표 및 서울 시각 (카운터가 아님)

## 기존 코드에서 수정한 부분
- header: absolute 제거, Flex space-between, 버튼의 heading을 span으로 변경.
- hero: 좌우 이중 패딩 제거, 12컬럼에서 텍스트와 카메라 중첩, 빛은 absolute. Hover 전환은 부모에서 제어하고 transition은 기본 상태에 적용.
- how_hunt: 기존 3컬럼 유지. 임시 카드 이미지에 제목/문구가 포함되어 HTML 제목 및 문구는 sr-only 클래스로 시각적으로 숨김. 이미지 원본이 텍스트 없는 버전이면 sr-only 해제 및 스타일 적용.
- projects: 제목과 프로젝트 래퍼 12컬럼, text_L/text_R 구분.
- ability, words, footer: container 추가, Ability 카드 4컬럼씩 사용. 시안의 6개 타이틀 복원(판독이 어려운 항목은 기존 작업 맥락에 따른 임시 명칭).
- footer: 이메일 철자 원문 유지(gamil.com); 확인 전 메일 링크 미연결. Contact는 footer로 이동. 언어 버튼은 번역 페이지가 없으므로 비활성. 프로젝트 중 Undercontrol만 실제 공개 URL 연결.

## 임시 이미지 교체
첨부 시안은 358×2048px로, 카드/목업은 해당 이미지에서 잘라낸 저해상도 샘플입니다. profile-1.png, profile-2.png는 이전 대화에서 시안을 바탕으로 추출한 동일 카메라 이미지(177×139), flower2.png도 이전 추출 이미지(74×66). Hover는 현재 회전/opacity로 확인 가능하지만 사진 자체는 동일합니다. light-1/2/3.png는 투명한 빛줄기 근사 재현입니다. 원본 이미지가 제공되면 동일 경로로 교체해 주세요. 카드 비율/텍스트 중복도 확인하세요. 웹폰트는 CDN을 사용하며 오프라인에서는 대체 폰트가 적용됩니다.

## 배포 전 확인
- 본인 원고로 Lorem ipsum 교체 (추천사/감사의 말 포함)
- 이메일 철자, 프로젝트 상세 링크, 번역 페이지 확인
- 원본 이미지 및 피그마 폰트/세부 간격 적용

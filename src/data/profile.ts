export type ProfileItem = {
  label: string;
  value: string;
  emphasis?: boolean;
};

export const profileItems: ProfileItem[] = [
  { label: "Name", value: "장지은", emphasis: true },
  { label: "Position", value: "Web Developer", emphasis: true },
  { label: "Birth", value: "2001.12.11" },
  { label: "Location", value: "서울시 동대문구" },
  { label: "Education", value: "서일대학교 소프트웨어공학과" },
  { label: "Phone", value: "010-4701-3108" },
  { label: "Email", value: "wldmswkd121@naver.com" },
];

export const aboutIntroduction = {
  lead: "개발자 장지은, 그녀는 어떻게 일하는가?",
  body:
    "눈앞의 오류에만 머무르지 않고 주변 코드와 데이터 흐름을 함께 확인합니다. 반복되는 업무와 비효율을 발견하면 실제 운영 방식에 맞는 개선 방법을 고민하고, 새로운 기술도 학습해 프로젝트에 적용합니다. 작은 차이를 놓치지 않는 꼼꼼함과 맡은 일을 끝까지 마무리하는 책임감을 바탕으로 일합니다.",
};

export const workingPrinciples = [
  {
    number: "01",
    label: "TRACE THE CAUSE",
    title: "원인을 따라갑니다",
    description: "화면에 드러난 현상에서 멈추지 않고 관련 코드와 DB, 요청과 응답 흐름을 확인합니다.",
  },
  {
    number: "02",
    label: "IMPROVE THE FLOW",
    title: "반복을 개선합니다",
    description: "불필요한 작업과 비효율적인 작업을 찾아 실제 운영 방식에 맞는 개선으로 연결합니다.",
  },
  {
    number: "03",
    label: "LEARN & DELIVER",
    title: "배우고, 적용하고, 완성합니다",
    description: "처음 다루는 기술도 빠르게 학습해 프로젝트에 적용하며, 맡은 업무를 끝까지 마무리합니다.",
  },
];

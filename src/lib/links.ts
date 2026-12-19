export type Link = {
  /** 클릭 수를 저장할 때 쓰는 고유 키. 한 번 정하면 바꾸지 마세요(바꾸면 클릭 수가 0부터 다시 셉니다). */
  id: string;
  title: string;
  url: string;
};

export const links: Link[] = [
  { id: "github", title: "🐙 깃허브", url: "https://github.com/gmini923lee" },
  { id: "instagram", title: "인스타", url: "https://www.instagram.com/" },
  // TODO: 이메일 주소를 정하면 "mailto:주소" 형태로 채워 주세요.
  { id: "email", title: "이메일", url: "mailto:" },
];

export const linkIds = links.map((link) => link.id);

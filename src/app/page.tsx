import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";

const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  imageUrl: "/profile.png",
};

const links = [
  { title: "🐙 깃허브", url: "https://github.com/gmini923lee" },
  { title: "인스타", url: "https://www.instagram.com/" },
  // TODO: 이메일 주소를 정하면 "mailto:주소" 형태로 채워 주세요.
  { title: "이메일", url: "mailto:" },
];

export default function Home() {
  return (
    <main className="relative isolate mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-7 pb-20 pt-16 sm:px-8 sm:pt-24">
      {/* 배경 장식: 은은한 빛 번짐. 유리 질감 카드 뒤로 색이 비쳐 보이게 합니다. */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#ffd9bf] opacity-60 blur-3xl" />
        <div className="absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-[#ffe7c7] opacity-70 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#f7c9b0] opacity-50 blur-3xl" />
      </div>

      <Profile name={profile.name} bio={profile.bio} imageUrl={profile.imageUrl} />
      <ul className="mt-12 flex w-full flex-col gap-4">
        {links.map((link) => (
          <li key={link.title}>
            <LinkCard title={link.title} url={link.url} />
          </li>
        ))}
      </ul>
    </main>
  );
}

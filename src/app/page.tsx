import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";

// 보여 주기용 더미 값입니다. 나중에 실제 내용으로 바꿔 주세요.
const profile = {
  name: "홍길동",
  bio: "세계 최강 바이브코더",
  imageUrl: "/profile-placeholder.svg",
};

const links = [
  { title: "GitHub", url: "https://github.com/" },
  { title: "LinkedIn", url: "https://www.linkedin.com/" },
  { title: "Blog", url: "https://example.com/" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-6 py-12">
      <Profile name={profile.name} bio={profile.bio} imageUrl={profile.imageUrl} />
      <ul className="mt-8 flex w-full flex-col gap-6">
        {links.map((link) => (
          <li key={link.title}>
            <LinkCard title={link.title} url={link.url} />
          </li>
        ))}
      </ul>
    </main>
  );
}

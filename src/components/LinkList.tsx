"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { Link } from "@/lib/links";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: Link[] }) {
  // 데이터를 받기 전에는 모두 0회로 보여 줍니다.
  const [counts, setCounts] = useState<Counts>(() => Object.fromEntries(links.map((link) => [link.id, 0])));

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { signal: controller.signal, cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<Counts>) : Promise.reject(new Error(`HTTP ${res.status}`))))
      // 응답이 오기 전에 누른 클릭은 이미 화면에 더해져 있으니, 더 큰 값을 남깁니다.
      .then((data) =>
        setCounts((prev) => {
          const next = { ...prev };
          for (const [id, value] of Object.entries(data)) next[id] = Math.max(prev[id] ?? 0, value);
          return next;
        }),
      )
      .catch((error) => {
        if (error.name !== "AbortError") console.error("클릭 수를 불러오지 못했습니다.", error);
      });
    return () => controller.abort();
  }, []);

  function handleClick(id: string) {
    // 화면에는 바로 1을 더하고, 서버에 저장합니다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true, // 링크로 페이지를 떠나도 요청이 끝까지 전송되게 합니다.
    })
      .then((res) => (res.ok ? (res.json() as Promise<{ count: number }>) : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then(({ count }) => setCounts((prev) => ({ ...prev, [id]: Math.max(prev[id] ?? 0, count) })))
      .catch((error) => console.error("클릭 수를 저장하지 못했습니다.", error));
  }

  return (
    <ul className="mt-12 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            url={link.url}
            clickCount={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}

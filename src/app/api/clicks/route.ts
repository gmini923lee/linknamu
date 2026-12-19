import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { linkIds } from "@/lib/links";

// 클릭 수는 계속 바뀌므로 응답을 캐시하지 않습니다.
export const dynamic = "force-dynamic";

type ClickDoc = { _id: string; count: number };

async function clicksCollection() {
  const db = await getDb();
  return db.collection<ClickDoc>("clicks");
}

/** 모든 링크의 클릭 수를 한 번에 돌려줍니다. 예: { "github": 42, "instagram": 0, "email": 3 } */
export async function GET() {
  try {
    const collection = await clicksCollection();
    const docs = await collection.find({ _id: { $in: linkIds } }).toArray();

    const counts: Record<string, number> = Object.fromEntries(linkIds.map((id) => [id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;

    return NextResponse.json(counts);
  } catch (error) {
    console.error("[clicks] 클릭 수 조회 실패", error);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

/** 링크 하나의 클릭 수를 1 늘립니다. 요청 본문: { "id": "github" } */
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "요청 형식이 올바르지 않습니다." }, { status: 400 });
  }

  // 페이지에 있는 링크만 셀 수 있게 해서, 아무 키나 DB에 쌓이지 않게 합니다.
  if (typeof id !== "string" || !linkIds.includes(id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const collection = await clicksCollection();
    const doc = await collection.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("[clicks] 클릭 수 증가 실패", error);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}

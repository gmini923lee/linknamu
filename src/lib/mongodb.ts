import { MongoClient } from "mongodb";

// 개발 모드에서는 파일이 바뀔 때마다 모듈이 다시 실행되므로,
// 연결을 전역에 보관해 접속이 계속 늘어나지 않게 합니다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 없습니다. .env.local(로컬) 또는 Vercel 환경 변수를 확인하세요.");
  }
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect().catch((error) => {
      // 연결에 실패하면 다음 요청에서 다시 시도할 수 있게 비워 둡니다.
      globalForMongo._mongoClientPromise = undefined;
      throw error;
    });
  }
  return globalForMongo._mongoClientPromise;
}

/** MONGODB_URI에 적힌 데이터베이스(linknamu)를 돌려줍니다. */
export async function getDb() {
  const client = await getClientPromise();
  return client.db();
}

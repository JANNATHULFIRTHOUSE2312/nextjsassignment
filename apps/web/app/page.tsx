import { client } from "@/lib/client";
import { getEnv } from "@/lib/env";
import { Button } from "@workspace/ui/components/button";

type Concert = {
  id: number;
  title: string;
  description: string;
  date: string;
};

export default async function Page() {
  const env = getEnv();

  // ✅ Fetch concerts at build time (SSG)
  const { data, error } = await client.GET("/api/concerts", {
    params: {
      query: {
        throttle: env.throttle,
      },
    },
    // You can add `next: { revalidate: 60 }` here for ISR if needed
  });

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-svh">
        <p className="text-red-600 text-sm">Failed to load concerts</p>
      </div>
    );
  }

  const concerts = (data ?? []) as Concert[];

  return (
    <div className="flex items-center justify-center min-h-svh">
      <div className="flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Concerts</h1>
        <p className="text-sm text-gray-600">Throttle: {env.throttle}ms</p>

        {concerts.length === 0 ? (
          <p className="text-gray-500 text-sm">No concerts available</p>
        ) : (
          concerts.map((concert) => (
            <div
              key={concert.id}
              className="flex flex-col gap-2 border-2 border-gray-300 p-4 rounded-md w-full max-w-md"
            >
              <h2 className="font-semibold">{concert.title}</h2>
              <p className="text-sm text-gray-700">{concert.description}</p>
              <p className="text-xs text-gray-500">{concert.date}</p>
            </div>
          ))
        )}

        <Button size="sm">Button</Button>
      </div>
    </div>
  );
}

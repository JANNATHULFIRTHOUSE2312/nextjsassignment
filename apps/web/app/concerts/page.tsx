
import { client } from "@/lib/client";
import { ConcertGrid } from "@/components/concerts/ConcertGrid";

export const revalidate = 60; // Regenerating every 60 seconds

export default async function UpcomingShowsPage() {
  const throttleMs = Number(process.env.NEXT_PUBLIC_THROTTLE ?? 0);

  const { data, error } = await client.GET("/api/concerts", {
    params: {
      query: { throttle: throttleMs },
    },
  });

  if (error || !data) {
    return (
      <main className="container mx-auto px-4 py-6">
        <p className="text-red-600">Failed to load shows</p>
      </main>
    );
  }

  const concerts = data.map((concert) => ({
    ...concert,
    date: new Date(concert.date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  }));

  return (
    <main className="container mx-auto px-4 py-6 space-y-4">
      <h1 className="text-2xl font-bold">Upcoming Shows</h1>
      <ConcertGrid concerts={concerts} />
    </main>
  );
}

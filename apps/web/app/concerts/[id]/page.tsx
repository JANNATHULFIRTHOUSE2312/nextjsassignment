import { client } from "@/lib/client";
import type { ApiResponse } from "@/lib/client";
import Link from "next/link";
interface PageProps {
  params: { id: string };
}
export default async function ConcertDetailsPage({ params }: PageProps) {
  const { id } = params;

  type Concert = ApiResponse<"/api/concerts/{id}">;

  const { data, error } = await client.GET("/api/concerts/{id}", {
    params: {
      path: { id: Number(id) },
      query: {
        throttle: Number(process.env.NEXT_PUBLIC_THROTTLE ?? 0),
      },
    },
  });

  if (error || !data) {
    return <div className="p-6 text-red-600">Failed to load concert</div>;
  }

  const concert = data as Concert;
  const formattedDate = new Date(concert.date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">{concert.title}</h1>
        <p className="text-gray-600">{formattedDate}</p>
      </header>

      {/* Venue Info */}
      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Venue</h2>
        <p className="text-gray-700">{concert.venue?.name}</p>
        <p className="text-sm text-gray-500">{concert.venue?.location}</p>
      </section>

      {/* Price List */}
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Ticket Prices</h2>
        <ul className="list-disc list-inside space-y-1">
          {concert.prices?.map((price) => (
            <li key={price.zone}>
              <span className="font-medium">{price.zone}</span>: ${price.amount}
            </li>
          ))}
        </ul>
      </section>

      {/* Checkout Link */}
      <div>
        <Link
          href={`/checkout/${concert.id}`}
          className="inline-block px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          Proceed to Checkout
        </Link>
      </div>
    </main>
  );
}

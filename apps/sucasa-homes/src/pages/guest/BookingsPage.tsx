import { useBookings } from "@/features/bookings/hooks";
import { Link } from "react-router-dom";

function formatDate(iso?: string) {
  if (!iso) return "-";
  const d = new Date(iso);
  return d.toLocaleDateString();
}

export default function BookingsPage() {
  const q = useBookings(true);

  if (q.status === "pending") {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-semibold mb-4">Bookings</h1>
        <div>Loading your bookings…</div>
      </div>
    );
  }

  if (q.status === "error") {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-semibold mb-4">Bookings</h1>
        <div className="text-danger">Error: {q.error?.message}</div>
      </div>
    );
  }

  const bookings = q.data ?? [];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold mb-4">Bookings</h1>

      {bookings.length === 0 ? (
        <div className="text-muted">You have no bookings yet.</div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b.id} className="p-4 border rounded bg-white/60">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-medium">Booking #{b.id}</div>
                  <div className="text-sm text-muted">
                    Space:{" "}
                    <Link to={`/spaces/${b.spaceId}`} className="underline">
                      {b.spaceId}
                    </Link>
                  </div>
                  <div className="text-sm text-muted">
                    From {formatDate(b.from)} — To {formatDate(b.to)}
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-semibold">${b.totalPrice}</div>
                  <div className="text-xs text-muted">
                    Created {formatDate(b.createdAt)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

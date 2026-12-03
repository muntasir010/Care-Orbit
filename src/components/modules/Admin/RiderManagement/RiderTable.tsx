"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import type { Rider } from "@/types/rider.interface";
import {
  deleteRider,
  updateRiderAvailability,
} from "@/services/rider/rider.action";

interface Props {
  riders: Rider[];
}

export default function RiderTable({ riders }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleAvailability = (rider: Rider) => {
    startTransition(async () => {
      try {
        const result = await updateRiderAvailability(
          rider.id,
          !rider.isAvailable,
        );

        if (!result.ok) {
          toast.error(result.statusText || "Could not update availability");
          return;
        }

        toast.success("Rider availability updated");
        router.refresh();
      } catch {
        toast.error("Something went wrong");
      }
    });
  };

  const handleDelete = (riderId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this rider?",
    );

    if (!confirmed) return;

    startTransition(async () => {
      try {
        const result = await deleteRider(riderId);

        if (!result.ok) {
          toast.error(result.statusText || "Could not delete rider");
          return;
        }

        toast.success("Rider deleted successfully");
        router.refresh();
      } catch {
        toast.error("Something went wrong");
      }
    });
  };

  if (!riders.length) {
    return (
      <div className="rounded-xl border bg-white p-8 text-center text-sm text-muted-foreground">
        No riders found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border bg-white">
      <table className="w-full min-w-[750px] text-left text-sm">
        <thead className="border-b bg-gray-50">
          <tr>
            <th className="p-4 font-semibold">Rider</th>
            <th className="p-4 font-semibold">Contact</th>
            <th className="p-4 font-semibold">Deliveries</th>
            <th className="p-4 font-semibold">Availability</th>
            <th className="p-4 text-right font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {riders.map((rider) => (
            <tr key={rider.id}>
              <td className="p-4">
                <p className="font-medium">{rider.name}</p>
                <p className="text-xs text-muted-foreground">{rider.email}</p>
              </td>

              <td className="p-4">
                <p>{rider.contactNumber}</p>
                <p className="text-xs text-muted-foreground">
                  {rider.address || "No address"}
                </p>
              </td>

              <td className="p-4">{rider._count?.assignments ?? 0}</td>

              <td className="p-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    rider.isAvailable
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {rider.isAvailable ? "Available" : "Busy"}
                </span>
              </td>

              <td className="p-4 text-right">
                <div className="flex justify-end gap-2">
                  <button
                    disabled={isPending}
                    onClick={() => handleAvailability(rider)}
                    className="rounded-md border px-3 py-1.5 text-xs hover:bg-gray-50 disabled:opacity-50"
                  >
                    {rider.isAvailable ? "Set Busy" : "Set Available"}
                  </button>

                  <button
                    disabled={isPending}
                    onClick={() => handleDelete(rider.id)}
                    className="rounded-md border border-red-200 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import type { Rider } from "@/types/rider.interface";
import { assignRiderToOrder } from "@/services/rider/rider.action";

interface Props {
  orderId: string;
  riders: Rider[];
  deliveryStatus?: string | null;
}

export default function AssignRider({
  orderId,
  riders,
  deliveryStatus,
}: Props) {
  const router = useRouter();
  const [riderId, setRiderId] = useState("");
  const [isPending, startTransition] = useTransition();

  const availableRiders = riders.filter(
    (rider) => rider.isAvailable && !rider.isDeleted,
  );

  const handleAssign = () => {
    if (!riderId) {
      toast.error("Please select a rider");
      return;
    }

    startTransition(async () => {
      try {
        const result = await assignRiderToOrder(orderId, riderId);

        if (!result?.success) {
          toast.error(result?.message || "Rider assignment failed");
          return;
        }

        toast.success("Rider assigned successfully");
        setRiderId("");
        router.refresh();
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Something went wrong",
        );
      }
    });
  };

  return (
    <div className="space-y-4 rounded-xl border bg-white p-5">
      <div>
        <h3 className="font-semibold">Assign Delivery Rider</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Select an available rider for this medicine order.
        </p>
      </div>

      {deliveryStatus && (
        <p className="text-sm">
          Current delivery status:{" "}
          <span className="font-semibold">{deliveryStatus}</span>
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <select
          value={riderId}
          onChange={(e) => setRiderId(e.target.value)}
          className="min-h-11 flex-1 rounded-lg border bg-white px-3 text-sm outline-none focus:border-primary"
        >
          <option value="">Select an available rider</option>

          {availableRiders.map((rider) => (
            <option key={rider.id} value={rider.id}>
              {rider.name} — {rider.contactNumber}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={handleAssign}
          disabled={isPending || !riderId}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "Assigning..." : "Assign Rider"}
        </button>
      </div>

      {availableRiders.length === 0 && (
        <p className="text-sm text-orange-600">
          No available riders at the moment.
        </p>
      )}
    </div>
  );
}
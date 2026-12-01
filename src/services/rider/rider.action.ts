"use server";

import { revalidatePath } from "next/cache";
import { serverFetch } from "@/lib/server-fetch";
import type {
  CreateRiderPayload,
  RiderReviewPayload,
} from "@/types/rider.interface";

export const createRider = async (payload: CreateRiderPayload) => {
  const result = await serverFetch.post("/user/create-rider", {
    body: JSON.stringify(payload),
  });

  revalidatePath("/admin/riders");
  return result;
};

export const updateRider = async (
  riderId: string,
  payload: {
    name?: string;
    contactNumber?: string;
    address?: string;
  },
) => {
  const result = await serverFetch.patch(`/rider/${riderId}`, {
    body: JSON.stringify(payload),
  });

  revalidatePath("/admin/riders");
  return result;
};

export const updateRiderAvailability = async (
  riderId: string,
  isAvailable: boolean,
) => {
  const result = await serverFetch.patch(`/rider/${riderId}/availability`, {
    body: JSON.stringify({ isAvailable }),
  });

  revalidatePath("/admin/riders");
  return result;
};

export const deleteRider = async (riderId: string) => {
  const result = await serverFetch.delete(`/rider/${riderId}`);

  revalidatePath("/admin/riders");
  return result;
};

export const assignRiderToOrder = async (orderId: string, riderId: string) => {
  const result = await serverFetch.post(
    `/medicine-order/${orderId}/assign-rider`,
    {
      body: JSON.stringify({ riderId }),
    },
  );

  revalidatePath("/admin/medicine-orders");
  revalidatePath(`/admin/medicine-orders/${orderId}`);

  return result;
};

export const updateDeliveryStatus = async (
  assignmentId: string,
  status: "PICKED_UP" | "ON_THE_WAY" | "DELIVERED" | "FAILED",
) => {
  const result = await serverFetch.patch(
    `/rider/assignments/${assignmentId}/status`,
    {
      body: JSON.stringify({ status }),
    },
  );

  revalidatePath("/rider/dashboard");
  return result;
};

export const updateRiderLocation = async (
  assignmentId: string,
  payload: {
    latitude: number;
    longitude: number;
    accuracy?: number;
  },
) => {
  return await serverFetch.post(`/rider/assignments/${assignmentId}/location`, {
    body: JSON.stringify(payload),
  });
};

export const submitRiderReview = async (
  orderId: string,
  payload: RiderReviewPayload,
) => {
  const result = await serverFetch.post(
    `/medicine-order/${orderId}/rider-review`,
    {
      body: JSON.stringify(payload),
    },
  );

  revalidatePath(`/dashboard/medicine-orders/${orderId}/tracking`);
  return result;
};

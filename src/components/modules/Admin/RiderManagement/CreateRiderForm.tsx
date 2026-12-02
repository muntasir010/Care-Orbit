"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { createRider } from "@/services/rider/rider.action";

export default function CreateRiderForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    address: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    startTransition(async () => {
      try {
        const result = await createRider({
          password: formData.password,
          rider: {
            name: formData.name,
            email: formData.email,
            contactNumber: formData.contactNumber,
            address: formData.address,
          },
        });

        if (!result.ok) {
          const errorData = await result.json().catch(() => null);
          toast.error(errorData?.message || "Failed to create rider");
          return;
        }

        toast.success("Rider created successfully!");

        setFormData({
          name: "",
          email: "",
          password: "",
          contactNumber: "",
          address: "",
        });

        router.refresh();
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Something went wrong",
        );
      }
    });
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border bg-white p-5 shadow-sm"
    >
      <div>
        <h2 className="text-lg font-semibold">Create New Rider</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Create a rider account for medicine delivery.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Full Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={inputClass}
            placeholder="Rahim Ahmed"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="rider@example.com"
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={inputClass}
            placeholder="Minimum 6 characters"
            minLength={6}
            required
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Contact Number
          </label>
          <input
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
            className={inputClass}
            placeholder="01712345678"
            required
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-medium">Address</label>
          <input
            name="address"
            value={formData.address}
            onChange={handleChange}
            className={inputClass}
            placeholder="Feni Sadar, Feni"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white disabled:opacity-60"
      >
        {isPending ? "Creating..." : "Create Rider"}
      </button>
    </form>
  );
}
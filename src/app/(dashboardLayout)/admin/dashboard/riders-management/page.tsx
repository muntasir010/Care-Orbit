import RidersManagementHeader from "@/components/modules/Admin/RiderManagement/RidersManagementHeader";
import RiderTable from "@/components/modules/Admin/RiderManagement/RiderTable";
import { TableSkeleton } from "@/components/shared/TableSkeleton";
import { getAllRiders } from "@/services/rider/rider.service";
import type { Rider } from "@/types/rider.interface";
import { Suspense } from "react";

export default async function AdminRidersPage() {
  const result = await getAllRiders();
  const responseData = await result.json();

  const riders: Rider[] = responseData?.data || [];

  return (
    <div className="space-y-6">
      <RidersManagementHeader/>
      <Suspense fallback={<TableSkeleton columns={10} rows={10} />}>
        <RiderTable
          riders={riders}
        />
      </Suspense>
    </div>
  );
}
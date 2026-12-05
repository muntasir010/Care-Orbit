"use client";

import ManagementPageHeader from "@/components/shared/ManagementPageHeader";
import { Plus } from "lucide-react";
import { useState } from "react";
import RidersFormDialog from "./RidersFormDialog";

const RidersManagementHeader = ({}) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      {isDialogOpen && <RidersFormDialog rider={} />}

      <ManagementPageHeader
        title="Riders Management"
        description="Manage Riders information and details"
        action={{
          label: "Add Rider",
          icon: Plus,
          onClick: () => setIsDialogOpen(true),
        }}
      />
    </>
  );
};

export default RidersManagementHeader;

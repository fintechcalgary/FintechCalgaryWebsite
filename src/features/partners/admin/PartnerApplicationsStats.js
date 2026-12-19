"use client";

import { FiHome, FiUsers } from "react-icons/fi";
import { CALENDAR_ICON } from "@/lib/chromaticIcons";
import PartnersStatCard from "@/features/partners/admin/PartnersStatCard";
import { PARTNER_APPLICATION_STATUS } from "@/lib/constants";

export default function PartnerApplicationsStats({ partners = [] }) {
  const pending = partners.filter(
    (m) => m.approvalStatus === PARTNER_APPLICATION_STATUS.PENDING
  ).length;
  const approved = partners.filter(
    (m) => m.approvalStatus === PARTNER_APPLICATION_STATUS.ACCEPTED
  ).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
      <PartnersStatCard
        label="Total Organizations"
        value={partners.length}
        icon={FiHome}
      />
      <PartnersStatCard
        label="Pending Approval"
        value={pending}
        icon={CALENDAR_ICON}
        accent="yellow"
      />
      <PartnersStatCard
        label="Approved"
        value={approved}
        icon={FiUsers}
        accent="green"
      />
    </div>
  );
}

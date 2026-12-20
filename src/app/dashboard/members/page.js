"use client";
import { body, muted } from "@/lib/uiClassNames";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";

import { motion } from "framer-motion";
import { FiMail, FiDownload, FiTrash2 } from "react-icons/fi";
import { CALENDAR_ICON } from "@/lib/chromaticIcons";
import Modal from "@/components/ui/Modal/ConfirmModal";
import Button from "@/components/ui/Button";
import { LoadingState } from "@/components/ui/Spinner";
import EmptyState from "@/components/ui/EmptyState";
import AdminBackLink from "@/components/ui/AdminBackLink";
import IconButton from "@/components/ui/IconButton";
import { AdminPageHeader } from "@/components/layout/AdminPageShell";
import useAdminResource from "@/hooks/useAdminResource";
import useConfirmDelete from "@/hooks/useConfirmDelete";
import { downloadCsv } from "@/lib/csv";
import { formatDateLocale, todayIsoDate } from "@/lib/dates";
import PartnersStatCard from "@/features/partners/admin/PartnersStatCard";
import StatusBadge from "@/components/ui/StatusBadge";

function getMemberName(member) {
  if (member.firstName && member.lastName) {
    return `${member.firstName} ${member.lastName}`;
  }
  return member.name || "N/A";
}

export default function MembersPage() {
  const {
    isAdmin,
    data: members,
    setData: setMembers,
    loading,
  } = useAdminResource("/api/members", {
    redirectUnauthenticated: false,
  });
  const {
    isOpen: showDeleteModal,
    target: memberToDelete,
    ask: handleDeleteClick,
    close: closeDeleteModal,
  } = useConfirmDelete();

  const handleDeleteConfirm = async () => {
    if (!memberToDelete) return;

    try {
      const response = await fetch(`/api/members/${memberToDelete._id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete member");
      }

      setMembers((prev) => prev.filter((m) => m._id !== memberToDelete._id));
      closeDeleteModal();
    } catch (error) {
      console.error("Error deleting member:", error);
    }
  };

  const handleExportCsv = () => {
    downloadCsv({
      headers: [
        "First Name",
        "Last Name",
        "UCID",
        "Email",
        "Membership Type",
        "Has Paid",
        "Resume",
        "Joined Date",
      ],
      rows: members.map((member) => [
        member.firstName || member.name || "",
        member.lastName || "",
        member.ucid || "",
        member.email || "",
        member.membership_type || member.membershipType || "free",
        member.has_paid === true ? "Yes" : "No",
        member.resume || "",
        formatDateLocale(member.createdAt),
      ]),
      filename: `members-${todayIsoDate()}.csv`,
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <LoadingState fullScreen />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <p className="text-white">
            You don&apos;t have permission to view this page.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <main className="container relative mx-auto max-w-7xl animate-fadeIn px-6 py-8">
        <AdminBackLink />

        {/* Header */}
        <AdminPageHeader
          title="Members"
          lede="Manage general members and mailing lists"
          actions={
            <Button
              type="button"
              variant="success-soft"
              onClick={handleExportCsv}
              disabled={members.length === 0}
            >
              <FiDownload className="h-4 w-4" />
              <span className="hidden sm:inline">Export CSV</span>
              <span className="sm:hidden">Export</span>
            </Button>
          }
        />

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <PartnersStatCard
            label="Total Members"
            value={members.length}
            icon={FiMail}
            accent="primary"
          />
          <PartnersStatCard
            label="This Month"
            value={
              members.filter(
                (member) =>
                  new Date(member.createdAt).getMonth() ===
                    new Date().getMonth() &&
                  new Date(member.createdAt).getFullYear() ===
                    new Date().getFullYear(),
              ).length
            }
            icon={CALENDAR_ICON}
            accent="green"
          />
        </div>

        {/* Members List */}
        {members.length === 0 ? (
          <EmptyState variant="admin" icon={FiMail} title="No members found" />
        ) : (
          <LiquidGlassCard className="w-full overflow-hidden !p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800/50 border-b border-gray-700/50">
                  <tr>
                    <th className={`${muted} px-6 py-4 text-left text-xs font-medium tracking-wider`.trim()}>
                      Name
                    </th>
                    <th className={`${muted} px-6 py-4 text-left text-xs font-medium tracking-wider`.trim()}>
                      UCID
                    </th>
                    <th className={`${muted} px-6 py-4 text-left text-xs font-medium tracking-wider`.trim()}>
                      Email
                    </th>
                    <th className={`${muted} px-6 py-4 text-left text-xs font-medium tracking-wider`.trim()}>
                      Membership
                    </th>
                    <th className={`${muted} px-6 py-4 text-left text-xs font-medium tracking-wider`.trim()}>
                      Has Paid
                    </th>
                    <th className={`${muted} px-6 py-4 text-left text-xs font-medium tracking-wider`.trim()}>
                      Resume
                    </th>
                    <th className={`${muted} px-6 py-4 text-left text-xs font-medium tracking-wider`.trim()}>
                      Joined Date
                    </th>
                    <th className={`${muted} px-6 py-4 text-right text-xs font-medium tracking-wider`.trim()}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/50">
                  {members.map((member, index) => (
                    <motion.tr
                      key={member._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="hover:bg-gray-800/30 transition-colors duration-200"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-white">
                          {getMemberName(member)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`${body} text-sm`.trim()}>
                          {member.ucid || "N/A"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`${body} text-sm`.trim()}>{member.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm">
                          <StatusBadge
                            tone={
                              (member.membership_type ||
                                member.membershipType) === "premium"
                                ? "info"
                                : "muted"
                            }
                            size="sm"
                          >
                            {member.membership_type ||
                              member.membershipType ||
                              "free"}
                          </StatusBadge>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm">
                          <StatusBadge
                            tone={
                              member.has_paid === true ? "success" : "muted"
                            }
                            size="sm"
                          >
                            {member.has_paid === true ? "Yes" : "No"}
                          </StatusBadge>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`${body} text-sm`.trim()}>
                          {member.resume ? (
                            <a
                              href={member.resume}
                              target="_blank"
                              rel="noopener noreferrer"
                             className="link-underline">
                              View
                            </a>
                          ) : (
                            <span className={muted}>No resume</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className={`${muted} text-sm`.trim()}>
                          {formatDateLocale(member.createdAt)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <IconButton
                          variant="danger"
                          label="Delete"
                          onClick={() => handleDeleteClick(member)}
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </IconButton>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </LiquidGlassCard>
        )}
      </main>

      <Modal
        isOpen={showDeleteModal}
        onClose={closeDeleteModal}
        onConfirm={handleDeleteConfirm}
        title="Confirm Delete"
        message={`Are you sure you want to remove ${
          memberToDelete ? getMemberName(memberToDelete) : ""
        } from the members list?`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
}

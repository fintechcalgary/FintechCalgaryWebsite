"use client";
import { ALERT_ERROR_CLASS, BTN_CHIP_CLASS, BTN_DANGER_SOFT_CLASS, FILE_INPUT_CLASS } from "@/lib/uiTokens";
import IconGlyph from "@/components/ui/IconGlyph";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";

import { useCallback, useEffect, useState } from "react";
import {
  FiChevronRight,
  FiDownload,
  FiFile,
  FiFolder,
  FiFolderPlus,
  FiPlus,
  FiTrash2,
  FiUpload,
} from "react-icons/fi";
import PortalModal from "@/components/ui/Modal/ContentModal";
import Modal from "@/components/ui/Modal/ConfirmModal";
import Button from "@/components/ui/Button";
import AdminBackLink from "@/components/ui/AdminBackLink";
import { BackButton } from "@/components/ui/BackLink";
import IconButton from "@/components/ui/IconButton";
import EmptyState from "@/components/ui/EmptyState";
import { LoadingState } from "@/components/ui/Spinner";
import { AdminPageHeader } from "@/components/layout/AdminPageShell";
import useRoleAccess from "@/hooks/useRoleAccess";
import useRoleResource from "@/hooks/useRoleResource";
import { API_ENDPOINTS, FILE_TYPES } from "@/lib/constants";
import { PERMISSIONS } from "@/lib/permissions";

export default function DocumentationPage() {
  const {
    isLoading: authLoading,
    canAccess,
    canManageDocumentation,
    canManageDocumentationFolder,
  } = useRoleAccess(PERMISSIONS.DOCUMENTATION);

  const {
    data: folders,
    loading,
    refetch: refetchFolders,
  } = useRoleResource(
    API_ENDPOINTS.DOCUMENTATION_FOLDERS,
    PERMISSIONS.DOCUMENTATION,
  );

  const [selectedFolder, setSelectedFolder] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [documentsLoading, setDocumentsLoading] = useState(false);

  const [showFolderModal, setShowFolderModal] = useState(false);
  const [folderForm, setFolderForm] = useState({ name: "", description: "" });
  const [folderError, setFolderError] = useState("");
  const [folderSubmitting, setFolderSubmitting] = useState(false);

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadForm, setUploadForm] = useState({ title: "", description: "" });
  const [file, setFile] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const [uploading, setUploading] = useState(false);

  const [folderToDelete, setFolderToDelete] = useState(null);
  const [docToDelete, setDocToDelete] = useState(null);

  const loadDocuments = useCallback(async (folderId) => {
    if (!folderId) {
      setDocuments([]);
      return;
    }

    try {
      setDocumentsLoading(true);
      const response = await fetch(
        `${API_ENDPOINTS.DOCUMENTATION_FOLDERS}/${folderId}/documents`,
      );
      if (!response.ok) throw new Error("Failed to load documents");
      const data = await response.json();
      setDocuments(data);
    } catch (error) {
      console.error(error);
      setDocuments([]);
    } finally {
      setDocumentsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedFolder?._id) {
      loadDocuments(selectedFolder._id);
    } else {
      setDocuments([]);
    }
  }, [selectedFolder, loadDocuments]);

  useEffect(() => {
    if (!selectedFolder?._id || !folders?.length) return;
    const updated = folders.find((f) => f._id === selectedFolder._id);
    if (
      updated &&
      (updated.documentCount !== selectedFolder.documentCount ||
        updated.name !== selectedFolder.name ||
        updated.description !== selectedFolder.description)
    ) {
      setSelectedFolder(updated);
    }
  }, [folders, selectedFolder]);

  const canManageSelected =
    selectedFolder && canManageDocumentationFolder(selectedFolder.slug);

  const handleCreateFolder = async (e) => {
    e.preventDefault();
    if (folderSubmitting) return;
    setFolderError("");

    if (!folderForm.name.trim()) {
      setFolderError("Folder name is required.");
      return;
    }

    try {
      setFolderSubmitting(true);
      const response = await fetch(API_ENDPOINTS.DOCUMENTATION_FOLDERS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: folderForm.name.trim(),
          description: folderForm.description.trim(),
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Failed to create folder");
      }

      setShowFolderModal(false);
      setFolderForm({ name: "", description: "" });
      await refetchFolders();
    } catch (error) {
      setFolderError(error.message);
    } finally {
      setFolderSubmitting(false);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (uploading || !selectedFolder) return;
    setUploadError("");

    if (!uploadForm.title.trim()) {
      setUploadError("Title is required.");
      return;
    }
    if (!file) {
      setUploadError("Please select a file to upload.");
      return;
    }

    try {
      setUploading(true);
      const body = new FormData();
      body.append("title", uploadForm.title.trim());
      body.append("description", uploadForm.description.trim());
      body.append("file", file);

      const response = await fetch(
        `${API_ENDPOINTS.DOCUMENTATION_FOLDERS}/${selectedFolder._id}/documents`,
        { method: "POST", body },
      );

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Failed to upload document");
      }

      setShowUploadModal(false);
      setUploadForm({ title: "", description: "" });
      setFile(null);
      await Promise.all([
        loadDocuments(selectedFolder._id),
        refetchFolders(),
      ]);
    } catch (error) {
      setUploadError(error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteFolder = async () => {
    if (!folderToDelete) return;
    try {
      const response = await fetch(
        `${API_ENDPOINTS.DOCUMENTATION_FOLDERS}/${folderToDelete._id}`,
        { method: "DELETE" },
      );
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Failed to delete folder");
      }
      if (selectedFolder?._id === folderToDelete._id) {
        setSelectedFolder(null);
      }
      setFolderToDelete(null);
      await refetchFolders();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDeleteDocument = async () => {
    if (!docToDelete) return;
    try {
      const response = await fetch(
        `${API_ENDPOINTS.DOCUMENTATION_DOCUMENTS}/${docToDelete._id}`,
        { method: "DELETE" },
      );
      if (!response.ok) throw new Error("Failed to delete document");
      setDocToDelete(null);
      await Promise.all([
        loadDocuments(selectedFolder._id),
        refetchFolders(),
      ]);
    } catch (error) {
      alert(error.message);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen">
        <LoadingState fullScreen />
      </div>
    );
  }

  if (!canAccess) {
    return (
      <div className="min-h-screen">
        <div className="container mx-auto px-6 py-8 text-center text-gray-400">
          You don&apos;t have permission to view documentation.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <main className="container relative mx-auto max-w-7xl animate-fadeIn px-6 py-8">
        <AdminBackLink />

        <AdminPageHeader
          title="Documentation"
          lede="Club documentation folders and uploaded records"
          actions={
            canManageDocumentation ? (
              <Button
                type="button"
                variant="soft"
                onClick={() => setShowFolderModal(true)}
              >
                <FiFolderPlus className="h-4 w-4" />
                New Folder
              </Button>
            ) : null
          }
        />

        {!selectedFolder ? (
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {folders.length === 0 ? (
              <EmptyState
                variant="admin"
                icon={FiFolder}
                className="sm:col-span-2 lg:col-span-3"
              >
                No documentation folders yet.
              </EmptyState>
            ) : (
              folders.map((folder) => (
                <LiquidGlassCard
                  key={folder._id}
                  className="w-full !p-0 transition-all hover:shadow-lg hover:shadow-primary/10"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedFolder(folder)}
                    className="group w-full p-6 text-left transition-all"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <IconGlyph icon={FiFolder} iconClassName="w-5 h-5" />
                        <div>
                          <h2 className="text-xl font-semibold text-white">
                            {folder.name}
                          </h2>
                          <p className="text-sm text-gray-500 mt-1">
                            {folder.documentCount}{" "}
                            {folder.documentCount === 1
                              ? "document"
                              : "documents"}
                          </p>
                        </div>
                      </div>
                      <FiChevronRight className="w-5 h-5 text-gray-500 group-hover:text-primary transition-colors mt-1" />
                    </div>
                    {folder.description && (
                      <p className="text-gray-400 text-sm mt-4 line-clamp-2">
                        {folder.description}
                      </p>
                    )}
                  </button>
                </LiquidGlassCard>
              ))
            )}
          </section>
        ) : (
          <LiquidGlassCard className="w-full !p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div>
                <BackButton
                  type="button"
                  label="All folders"
                  onClick={() => setSelectedFolder(null)}
                  spacing="tight"
                />
                <h2 className="text-2xl">
                  {selectedFolder.name}
                </h2>
                {selectedFolder.description && (
                  <p className="text-gray-400 mt-2">
                    {selectedFolder.description}
                  </p>
                )}
              </div>
              <div className="flex gap-2 flex-wrap">
                {canManageSelected && (
                  <Button
                    type="button"
                    variant="soft"
                    onClick={() => setShowUploadModal(true)}
                  >
                    <FiPlus className="w-4 h-4" />
                    Upload Document
                  </Button>
                )}
                {canManageDocumentation && !selectedFolder.protected && (
                  <button
                    onClick={() => setFolderToDelete(selectedFolder)}
                    className={BTN_DANGER_SOFT_CLASS}
                  >
                    <FiTrash2 className="w-4 h-4" />
                    Delete Folder
                  </button>
                )}
              </div>
            </div>

            {documentsLoading ? (
              <LoadingState size="md" className="py-12" />
            ) : documents.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <IconGlyph icon={FiFile} iconClassName="h-10 w-10" className="mx-auto mb-4" />
                <p>No documents in this folder yet.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {documents.map((doc) => (
                  <div
                    key={doc._id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-gray-800/40 border border-gray-700/40"
                  >
                    <div>
                      <h3 className="font-medium text-white">{doc.title}</h3>
                      {doc.description && (
                        <p className="text-sm text-gray-400 mt-1">
                          {doc.description}
                        </p>
                      )}
                      <p className="text-xs text-gray-500 mt-2">
                        {doc.file?.filename} · {doc.uploadedBy} ·{" "}
                        {new Date(doc.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={`${API_ENDPOINTS.DOCUMENTATION_DOCUMENTS}/${doc._id}`}
                        className={BTN_CHIP_CLASS}
                      >
                        <FiDownload className="w-4 h-4" />
                        Download
                      </a>
                      {canManageSelected && (
                        <IconButton
                          variant="danger"
                          label="Delete"
                          onClick={() => setDocToDelete(doc)}
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </IconButton>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </LiquidGlassCard>
        )}
      </main>

      <PortalModal
        isOpen={showFolderModal}
        onClose={() => setShowFolderModal(false)}
        title="Create Folder"
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleCreateFolder} className="p-6 space-y-5">
          <div>
            <label className="text-label">
              Folder name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={folderForm.name}
              onChange={(e) =>
                setFolderForm({ ...folderForm, name: e.target.value })
              }
              className="form-input"
              placeholder="e.g. Legal Templates"
              required
            />
          </div>
          <div>
            <label className="text-label">
              Description
            </label>
            <textarea
              value={folderForm.description}
              onChange={(e) =>
                setFolderForm({ ...folderForm, description: e.target.value })
              }
              rows={3}
              className="form-input resize-none"
              placeholder="What belongs in this folder?"
            />
          </div>
          {folderError && (
            <p className={ALERT_ERROR_CLASS}>
              {folderError}
            </p>
          )}
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="cancel"
              onClick={() => setShowFolderModal(false)}
              className="!flex-none"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={folderSubmitting}
              className="!flex-none"
            >
              {folderSubmitting ? "Creating..." : "Create Folder"}
            </Button>
          </div>
        </form>
      </PortalModal>

      <PortalModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        title={`Upload to ${selectedFolder?.name || "Folder"}`}
        maxWidth="max-w-xl"
      >
        <form onSubmit={handleUpload} className="p-6 space-y-5">
          <div>
            <label className="text-label">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={uploadForm.title}
              onChange={(e) =>
                setUploadForm({ ...uploadForm, title: e.target.value })
              }
              className="form-input"
              required
            />
          </div>
          <div>
            <label className="text-label">
              Description
            </label>
            <textarea
              value={uploadForm.description}
              onChange={(e) =>
                setUploadForm({ ...uploadForm, description: e.target.value })
              }
              rows={3}
              className="form-input resize-none"
            />
          </div>
          <div>
            <label className="text-label">
              File <span className="text-red-400">*</span>
            </label>
            <input
              type="file"
              accept={FILE_TYPES.FINANCE.EXTENSIONS.map((ext) => `.${ext}`).join(
                ",",
              )}
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className={FILE_INPUT_CLASS}
              required
            />
            <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
              <FiUpload className="w-3 h-3" />
              Excel, Word, PDF, CSV (max 15MB)
            </p>
          </div>
          {uploadError && (
            <p className={ALERT_ERROR_CLASS}>
              {uploadError}
            </p>
          )}
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="cancel"
              onClick={() => setShowUploadModal(false)}
              className="!flex-none"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={uploading}
              className="!flex-none"
            >
              {uploading ? "Uploading..." : "Upload"}
            </Button>
          </div>
        </form>
      </PortalModal>

      <Modal
        isOpen={!!folderToDelete}
        onClose={() => setFolderToDelete(null)}
        onConfirm={handleDeleteFolder}
        title="Delete Folder"
        message={`Delete "${folderToDelete?.name}" and all documents inside it? This cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />

      <Modal
        isOpen={!!docToDelete}
        onClose={() => setDocToDelete(null)}
        onConfirm={handleDeleteDocument}
        title="Delete Document"
        message={`Delete "${docToDelete?.title}"? This cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
}

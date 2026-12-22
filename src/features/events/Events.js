"use client";
import { linkAccent } from "@/lib/uiClassNames";
import {
  MODAL_BODY_CLASS,
  MODAL_CALLOUT_CLASS,
  MODAL_FILE_BTN_CLASS,
  MODAL_SECTION_LABEL_CLASS,
} from "@/lib/uiTokens";
import { useState, useEffect, useCallback } from "react";
import { getSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import {
  FiEdit2,
  FiTrash2,
  FiPlus,
  FiX,
  FiImage,
  FiUpload,
  FiUser,
} from "react-icons/fi";
import IconGlyph from "@/components/ui/IconGlyph";
import { CALENDAR_ICON, CalendarGlyph } from "@/lib/chromaticIcons";
import Modal from "@/components/ui/Modal/ConfirmModal";
import PortalModal from "@/components/ui/Modal/ContentModal";
import Button from "@/components/ui/Button";
import IconButton from "@/components/ui/IconButton";
import Link from "next/link";
import Image from "next/image";
import UploadedFileCard from "@/components/ui/UploadedFileCard";
import {
  uploadFile,
  triggerFieldShake,
  validateFile,
  withFieldErrorClass,
} from "@/lib/frontend-helpers";
import {
  API_ENDPOINTS,
  CONTENT_TYPES,
  EVENT_TYPE,
  EVENT_TYPE_OPTIONS,
  FILE_TYPES,
  HTTP_METHODS,
  UPLOAD_FOLDERS,
} from "@/lib/constants";
import { formatEventDate, normalizeDate, startOfToday } from "@/lib/dates";
import {
  isRegistrationOpen,
  REGISTRATION_CLOSED_MESSAGE,
} from "@/lib/eventRegistration";
import EmptyState from "@/components/ui/EmptyState";
import LiquidGlassCard from "@/components/ui/LiquidGlassCard";
import LiquidGlassCta from "@/components/ui/LiquidGlassCta";
import StatusBadge from "@/components/ui/StatusBadge";
import CustomQuestionsEditor from "@/features/events/CustomQuestionsEditor";
import {
  normalizeCustomQuestionIds,
  sanitizeCustomQuestions,
} from "@/lib/eventCustomQuestions";

const initialFormData = (mode) => ({
  title: "",
  description: "",
  date: "",
  time: "",
  imageUrl: "",
  images: [],
  eventType: EVENT_TYPE.EVENT,
  recordingUrl: "",
  customQuestions: [],
  applicationDocument: null,
  isPartner: mode === "partner",
});

export default function Events({ mode }) {
  const pathname = usePathname();
  const isDashboard =
    pathname === "/dashboard" ||
    pathname === "/dashboard/events" ||
    pathname === "/partner-dashboard";
  const today = startOfToday();
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [imageShakeKey, setImageShakeKey] = useState(0);
  const [formData, setFormData] = useState(() => initialFormData(mode));
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    eventId: null,
  });
  const [togglingRegistrationId, setTogglingRegistrationId] = useState(null);

  const fetchEvents = useCallback(async () => {
    try {
      const response = await fetch(API_ENDPOINTS.EVENTS);
      const data = await response.json();

      if (mode === "partner") {
        const session = await getSession();
        const userId = session?.user?.id;

        const filteredEvents = data.filter((event) => event.ownerId === userId);
        setEvents(filteredEvents);
        return;
      }

      setEvents(data);
    } catch (error) {
      console.error(error);
    }
  }, [mode]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setFieldErrors({});

    if (formData.images.length === 0) {
      const imageError =
        "Add at least one banner image — events need a cover image to publish.";
      setFieldErrors({ images: imageError });
      setSubmitError(imageError);
      triggerFieldShake(setImageShakeKey);
      document
        .querySelector('[data-error="images"]')
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setSubmitting(true);
    const url = editingEvent
      ? `${API_ENDPOINTS.EVENTS}/${editingEvent._id}`
      : API_ENDPOINTS.EVENTS;

    const payload = {
      ...formData,
      customQuestions: sanitizeCustomQuestions(formData.customQuestions),
    };

    // Include existing registrations when editing
    const body = editingEvent
      ? { ...payload, registrations: editingEvent.registrations }
      : payload;

    try {
      const response = await fetch(url, {
        method: editingEvent ? HTTP_METHODS.PUT : HTTP_METHODS.POST,
        headers: { "Content-Type": CONTENT_TYPES.JSON },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error || "Unable to save the event. Please try again.");
      }

      setFormData(initialFormData(mode));
      setShowForm(false);
      setEditingEvent(null);
      fetchEvents();
    } catch (error) {
      console.error("Event save error:", error);
      setSubmitError(error.message || "Unable to save the event. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (eventId) => {
    setDeleteModal({
      isOpen: true,
      eventId,
    });
  };

  const confirmDelete = async () => {
    const response = await fetch(
      `${API_ENDPOINTS.EVENTS}/${deleteModal.eventId}`,
      {
        method: HTTP_METHODS.DELETE,
      }
    );

    if (response.ok) {
      fetchEvents();
      setDeleteModal({ isOpen: false, eventId: null });
    }
  };

  const toggleRegistration = async (event) => {
    const nextOpen = !isRegistrationOpen(event);
    setTogglingRegistrationId(event._id);

    try {
      const response = await fetch(`${API_ENDPOINTS.EVENTS}/${event._id}`, {
        method: HTTP_METHODS.PUT,
        headers: { "Content-Type": CONTENT_TYPES.JSON },
        body: JSON.stringify({ registrationOpen: nextOpen }),
      });

      if (response.ok) {
        setEvents((current) =>
          current.map((item) =>
            item._id === event._id
              ? { ...item, registrationOpen: nextOpen }
              : item
          )
        );
      }
    } catch (error) {
      console.error(error);
    } finally {
      setTogglingRegistrationId(null);
    }
  };

  const handleEdit = (event) => {
    setSubmitError("");
    setFieldErrors({});
    setImageShakeKey(0);
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      date: event.date.split("T")[0], // Keep existing date handling
      time: event.time || "", // Populate the time field
      imageUrl: event.imageUrl || "",
      images: event.images || [],
      registrations: event.registrations?.length || 0,
      eventType: event.eventType || EVENT_TYPE.EVENT,
      recordingUrl: event.recordingUrl || "",
      customQuestions: normalizeCustomQuestionIds(event.customQuestions),
      applicationDocument: event.applicationDocument || null,
      isPartner: event.isPartner || false,
    });
    setShowForm(true);
  };

  const handleDocumentUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateFile(file, {
      allowedTypes: FILE_TYPES.EVENT_APPLICATION_DOCUMENT.MIME_TYPES,
      allowedExtensions: FILE_TYPES.EVENT_APPLICATION_DOCUMENT.EXTENSIONS,
      maxSize: FILE_TYPES.EVENT_APPLICATION_DOCUMENT.MAX_SIZE,
    });

    if (!validation.valid) {
      alert(validation.error);
      e.target.value = "";
      return;
    }

    try {
      setUploading(true);
      const url = await uploadFile(
        file,
        UPLOAD_FOLDERS.EVENT_APPLICATION_DOCUMENTS,
      );
      setFormData((prev) => ({
        ...prev,
        applicationDocument: { url, filename: file.name },
      }));
    } catch (error) {
      console.error("Document upload error:", error);
      alert("Failed to upload document");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    try {
      setUploading(true);
      const uploadedUrls = await Promise.all(
        files.map((file) => uploadFile(file, UPLOAD_FOLDERS.EVENT_IMAGES))
      );

      setFormData((prev) => ({
        ...prev,
        imageUrl: uploadedUrls[0], // Set first image as main image for backward compatibility
        images: [...prev.images, ...uploadedUrls],
      }));
      setFieldErrors((prev) => {
        if (!prev.images) return prev;
        const next = { ...prev };
        delete next.images;
        return next;
      });
      setSubmitError((prev) => (prev && prev.includes("banner image") ? "" : prev));
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload images");
    } finally {
      setUploading(false);
    }
  };

  const clearFormDraft = () => {
    setFormData(initialFormData(mode));
    setSubmitError("");
    setFieldErrors({});
    setImageShakeKey(0);
    setEditingEvent(null);
  };

  const resetForm = () => {
    clearFormDraft();
    setShowForm(false);
  };

  const openCreateForm = () => {
    clearFormDraft();
    setShowForm(true);
  };

  return (
    <div className="min-h-[500px]">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl flex items-center gap-2">
          <CalendarGlyph size="md" />
          Your Events
        </h3>
        <Button
          type="button"
          variant={showForm ? "cancel" : "primary"}
          onClick={(e) => {
            e.stopPropagation();
            showForm ? resetForm() : openCreateForm();
          }}
          className="!flex-none !px-4 !py-2"
        >
          {showForm ? <FiX /> : <FiPlus />}
          {showForm ? "Cancel" : "Add"}
        </Button>
      </div>

      <PortalModal
        isOpen={showForm}
        onClose={resetForm}
        title={editingEvent ? "Edit Event" : "Create Event"}
        maxWidth="max-w-3xl"
        bodyClassName="scrollbar-thin"
        footer={
          <>
            <Button
              type="button"
              variant="cancel"
              onClick={resetForm}
              disabled={uploading || submitting}
              className="w-full !flex-none sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              form="eventForm"
              variant="primary"
              disabled={uploading || submitting}
              className="w-full !flex-none sm:w-auto"
            >
              {editingEvent ? <FiEdit2 className="h-4 w-4" /> : <FiPlus className="h-4 w-4" />}
              {uploading || submitting
                ? "Please wait..."
                : editingEvent
                  ? "Update Event"
                  : "Add Event"}
            </Button>
          </>
        }
      >
        <form
          id="eventForm"
          onSubmit={handleSubmit}
          className={`${MODAL_BODY_CLASS} space-y-8`.trim()}
        >
          {submitError ? (
            <div
              className="rounded-lg border border-red-500/50 bg-red-500/10 px-4 py-3 text-sm text-red-200"
              role="alert"
            >
              {submitError}
            </div>
          ) : null}

          <section className="space-y-4">
            <h3 className={MODAL_SECTION_LABEL_CLASS}>Event details</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="eventType" className="text-label">
                  Event type
                </label>
                <select
                  id="eventType"
                  value={formData.eventType}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      eventType: e.target.value,
                    })
                  }
                  className="form-input"
                  required
                >
                  {EVENT_TYPE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {formData.eventType === EVENT_TYPE.WEBINAR ? (
                <div>
                  <label htmlFor="recordingUrl" className="text-label">
                    Webinar link <span className="text-muted">(optional)</span>
                  </label>
                  <input
                    id="recordingUrl"
                    type="text"
                    placeholder="https://… (can be added later)"
                    value={formData.recordingUrl}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        recordingUrl: e.target.value,
                      })
                    }
                    className="form-input"
                  />
                </div>
              ) : null}

              <div>
                <label className="text-label">Title</label>
                <input
                  type="text"
                  placeholder="Event title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="form-input"
                  required
                />
              </div>

              <div>
                <label className="text-label">Description</label>
                <textarea
                  placeholder="What is this event about?"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                  className="form-input min-h-[112px] sm:min-h-[128px]"
                  required
                />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className={MODAL_SECTION_LABEL_CLASS}>Schedule</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-label">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="form-input"
                  required
                />
              </div>
              <div>
                <label className="text-label">Time</label>
                <input
                  type="text"
                  placeholder="e.g. 5:30 PM – 7:30 PM"
                  value={formData.time}
                  onChange={(e) =>
                    setFormData({ ...formData, time: e.target.value })
                  }
                  className="form-input"
                  required
                />
              </div>
            </div>
            <p className={`${MODAL_CALLOUT_CLASS} text-muted text-xs sm:text-sm`}>
              Include <span className="font-medium text-white">AM / PM</span> so
              attendees know the exact time.
            </p>
          </section>

          <section className="space-y-4" data-error="images">
            <h3
              className={`${MODAL_SECTION_LABEL_CLASS} ${
                fieldErrors.images ? "text-red-400" : ""
              }`.trim()}
            >
              Banner images
              <span className="text-red-400"> *</span>
            </h3>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              id="eventImageUpload"
              multiple
            />
            <label
              key={imageShakeKey ? `event-image-shake-${imageShakeKey}` : "event-image-upload"}
              htmlFor="eventImageUpload"
              className={withFieldErrorClass(
                `${MODAL_FILE_BTN_CLASS} w-full justify-center sm:w-auto ${uploading ? "pointer-events-none opacity-60" : ""}`.trim(),
                Boolean(fieldErrors.images),
                { shake: imageShakeKey > 0 },
              )}
            >
              <FiImage className="h-5 w-5" />
              {uploading ? "Uploading..." : "Choose images"}
            </label>

            {fieldErrors.images ? (
              <p className="field-error-message" role="alert">
                {fieldErrors.images}
              </p>
            ) : null}

            {formData.images.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {formData.images.map((imageUrl, index) => (
                  <div key={index} className="relative aspect-square w-full">
                    <Image
                      src={imageUrl}
                      alt={`Preview ${index + 1}`}
                      className="rounded-lg border border-gray-700 object-cover"
                      fill
                      sizes="(max-width: 640px) 50vw, 140px"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setFormData((prev) => {
                          const images = prev.images.filter((_, i) => i !== index);
                          return {
                            ...prev,
                            images,
                            imageUrl:
                              index === 0 ? images[0] || "" : prev.imageUrl,
                          };
                        });
                      }}
                      className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1.5 text-white hover:bg-red-600"
                      aria-label={`Remove image ${index + 1}`}
                    >
                      <FiX size={12} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted text-center text-xs sm:text-left">
                Add at least one high-resolution image for the event banner.
              </p>
            )}
          </section>

          <section className="space-y-4">
            <h3 className={MODAL_SECTION_LABEL_CLASS}>
              Application document{" "}
              <span className="text-muted font-normal">(optional)</span>
            </h3>
            <p className={`${MODAL_CALLOUT_CLASS} text-muted text-xs sm:text-sm`}>
              Attach a PDF or Word file for applicants to review before they
              register (for example, competition rules or an info package).
            </p>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleDocumentUpload}
              className="hidden"
              id="eventApplicationDocumentUpload"
            />
            {formData.applicationDocument?.url ? (
              <UploadedFileCard
                filename={formData.applicationDocument.filename}
                url={formData.applicationDocument.url}
                replaceInputId="eventApplicationDocumentUpload"
                onRemove={() =>
                  setFormData((prev) => ({
                    ...prev,
                    applicationDocument: null,
                  }))
                }
              />
            ) : (
              <label
                htmlFor="eventApplicationDocumentUpload"
                className={`${MODAL_FILE_BTN_CLASS} w-full justify-center sm:w-auto ${uploading ? "pointer-events-none opacity-60" : ""}`.trim()}
              >
                <FiUpload className="h-5 w-5" />
                {uploading ? "Uploading..." : "Choose document"}
              </label>
            )}
            <p className="text-muted text-xs">PDF or Word document (max 10MB)</p>
          </section>

          <section className="space-y-4">
            <h3 className={MODAL_SECTION_LABEL_CLASS}>Registration questions</h3>
            <CustomQuestionsEditor
              questions={formData.customQuestions}
              onChange={(customQuestions) =>
                setFormData((prev) => ({ ...prev, customQuestions }))
              }
            />
          </section>
        </form>
      </PortalModal>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => {
          const isUpcoming = normalizeDate(event.date) >= today;

          return (
          <LiquidGlassCard
            key={event._id}
            className="overflow-hidden p-0"
          >
            <div className="aspect-video w-full relative group">
              {event.images?.length > 0 ? (
                <div className="relative w-full h-full">
                  <Image
                    src={event.images[0]}
                    alt={event.title}
                    className="object-cover"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority
                  />
                  {event.images.length > 1 && (
                    <div className="absolute bottom-2 right-2 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 text-xs text-white">
                      +{event.images.length - 1} more
                    </div>
                  )}
                </div>
              ) : (
                <Image
                  src={event.imageUrl}
                  alt={event.title}
                  className="object-cover"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority
                />
              )}
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-xl font-semibold text-foreground">
                  {event.title}
                </h4>
                <div className="flex gap-2 relative z-20">
                  <IconButton
                    variant="edit"
                    label="Edit"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEdit(event);
                    }}
                  >
                    <FiEdit2 />
                  </IconButton>
                  <IconButton
                    variant="danger"
                    label="Delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(event._id);
                    }}
                  >
                    <FiTrash2 />
                  </IconButton>
                </div>
              </div>
              <p className="mb-4 line-clamp-3">
                {event.description}
              </p>
              <p className="text-muted">
                {formatEventDate(event.date)}
                {event.time && ` at ${event.time}`}{" "}
                {/* Display time if available */}
              </p>
              <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-2">
                    <p className="text-muted">
                      {event.registrations?.length || 0} registered
                    </p>
                    {isUpcoming && !isRegistrationOpen(event) && (
                      <StatusBadge tone="warning" size="sm">
                        {REGISTRATION_CLOSED_MESSAGE}
                      </StatusBadge>
                    )}
                  </div>
                  {isDashboard ? (
                    isUpcoming && (
                    <Button
                      type="button"
                      variant={
                        isRegistrationOpen(event) ? "secondary" : "success"
                      }
                      disabled={togglingRegistrationId === event._id}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleRegistration(event);
                      }}
                      className="!px-3 !py-2 text-xs"
                    >
                      {togglingRegistrationId === event._id
                        ? "Saving..."
                        : isRegistrationOpen(event)
                          ? "Close registration"
                          : "Open registration"}
                    </Button>
                    )
                  ) : isRegistrationOpen(event) ? (
                    <LiquidGlassCta
                      href={`/events/register/${event._id}`}
                      size="sm"
                      className="!px-4 !py-2 text-sm"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Register for Event
                    </LiquidGlassCta>
                  ) : (
                    <span className="text-sm font-medium text-amber-200">
                      {REGISTRATION_CLOSED_MESSAGE}
                    </span>
                  )}
                </div>
                {isDashboard && event.registrations?.length > 0 && (
                  <div className="mt-3">
                    <Link
                      href={`/events/${event._id}/registrations`}
                      onClick={(e) => e.stopPropagation()}
                      className={`${linkAccent} text-sm transition-all duration-200 inline-flex items-center gap-2 hover:scale-105 relative z-20`.trim()}
                    >
                      <IconGlyph icon={FiUser} iconClassName="w-4 h-4" />
                      View {event.registrations.length} Registration
                      {event.registrations.length !== 1 ? "s" : ""}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </LiquidGlassCard>
          );
        })}
      </div>

      {events.length === 0 && !showForm && (
        <EmptyState
          variant="public"
          icon={CALENDAR_ICON}
          minHeightClass="min-h-[400px]"
        >
          No events yet. Create your first event!
        </EmptyState>
      )}

      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, eventId: null })}
        onConfirm={confirmDelete}
        title="Delete Event"
        message="Are you sure you want to delete this event? This action cannot be undone."
        confirmText="Delete Event"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
}

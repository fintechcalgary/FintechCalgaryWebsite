"use client";
import { ALERT_ERROR_CLASS, BTN_DASHBOARD_CANCEL_CLASS, BTN_GRADIENT_PRIMARY_CLASS, GLASS_CARD_CLASS } from "@/lib/uiTokens";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import BackLink from "@/components/ui/BackLink";
import { PageTitle } from "@/components/ui/SectionHeading";
import { LoadingState } from "@/components/ui/Spinner";
import {
  isRegistrationOpen,
  REGISTRATION_CLOSED_MESSAGE,
} from "@/lib/eventRegistration";
import { EVENT_TYPE } from "@/lib/constants";
import { getRegisterButtonLabel, getRegisterTitle } from "@/lib/eventHelpers";
import { validateCustomAnswers } from "@/lib/eventCustomQuestions";
import CustomQuestionFields from "@/features/events/CustomQuestionFields";

export default function RegisterEventForm({ eventId }) {
  const router = useRouter();
  const [event, setEvent] = useState(null);
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    isUofCStudent: "",
    ucid: "",
    school: "",
    major: "",
    comments: "",
    companyName: "",
    companyRole: "",
  });
  const [customAnswers, setCustomAnswers] = useState({});
  const [customFieldErrors, setCustomFieldErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(`/api/events/${eventId}`);
        if (!response.ok) throw new Error("Event not found");
        const data = await response.json();
        setEvent(data);
      } catch {
        setError("Failed to load event");
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [eventId]);

  const handleStudentStatusChange = (value) => {
    setFormData({
      ...formData,
      isUofCStudent: value,
      ucid: value === "yes" ? formData.ucid : "",
      school: value === "no" ? formData.school : "",
    });
  };

  const handleCustomAnswerChange = (questionId, value) => {
    setCustomAnswers((prev) => ({ ...prev, [questionId]: value }));
    setCustomFieldErrors((prev) => ({ ...prev, [questionId]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setCustomFieldErrors({});

    const validationError = validateCustomAnswers(
      event?.customQuestions,
      customAnswers,
    );
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        isUofCStudent: formData.isUofCStudent === "yes",
        ucid: formData.isUofCStudent === "yes" ? formData.ucid : "",
        school: formData.isUofCStudent === "no" ? formData.school : "",
        customAnswers,
      };

      const response = await fetch(`/api/events/${eventId}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to register");
      }

      router.push(`/events/register/${eventId}/success`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingState className="py-20" />;
  }

  if (event && !isRegistrationOpen(event)) {
    return (
      <div className="mx-auto w-full max-w-2xl">
          <BackLink
            href={`/events/${eventId}`}
            label="Back to Event"
            spacing="tight"
          />

          <div className={`${GLASS_CARD_CLASS} border-amber-500/30 p-6 shadow-2xl md:p-8`.trim()}>
            <PageTitle sizeClass="text-2xl md:text-3xl">
              {REGISTRATION_CLOSED_MESSAGE}
            </PageTitle>
            <p className="text-muted mt-3">{event.title}</p>
          </div>
        </div>
    );
  }

  if (error && !event) {
    return (
      <div className="mx-auto w-full max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full"
          >
            <BackLink href="/" label="Back to Home" spacing="tight" />

            <div className={`${GLASS_CARD_CLASS} animate-fade-in border-red-500/30 p-4 shadow-2xl md:p-6`.trim()}>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-red-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                      </svg>
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-white">
                    Registration Error
                  </h2>
                </div>

                <div className={ALERT_ERROR_CLASS}>
                  <p className="text-gray-200 text-sm">{error}</p>
                </div>
              </div>
            </div>
          </motion.div>
      </div>
    );
  }

  const customQuestionCount = event?.customQuestions?.length || 0;

  return (
    <div className="mx-auto w-full max-w-4xl">
        <BackLink href={`/events/${eventId}`} label="Back to Event" />

        <div className={`${GLASS_CARD_CLASS} p-6 shadow-xl md:p-8`.trim()}>
          <PageTitle sizeClass="mb-4 text-2xl md:text-3xl">
            {getRegisterTitle(event?.eventType)}
          </PageTitle>

          {event && (
            <div className="mb-6 p-3 bg-gray-900/50 rounded-lg border border-gray-700/50">
              <h2 className="mb-1 text-lg">{event.title}</h2>
              <p className="text-muted">
                {new Date(event.date + "T00:00:00").toLocaleDateString(
                  "en-US",
                  {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  },
                )}
              </p>
              {customQuestionCount > 0 && (
                <p className="text-muted mt-2 text-sm">
                  This registration includes {customQuestionCount} additional
                  question{customQuestionCount === 1 ? "" : "s"}.
                </p>
              )}
            </div>
          )}

          {error ? (
            <div className={`${ALERT_ERROR_CLASS} mb-6`} role="alert">
              <p className="text-gray-200 text-sm">{error}</p>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-8">
            <section className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  Your information
                </h3>
                <p className="text-muted text-sm">
                  Basic details we collect for every registration.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="input-group">
                  <label>Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    placeholder="Your full name"
                  />
                </div>

                <div className="input-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    placeholder="Your email address"
                  />
                </div>

                {event && event.eventType === EVENT_TYPE.WEBINAR && (
                  <>
                    <div className="input-group">
                      <label>Company Name (if applicable)</label>
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            companyName: e.target.value,
                          })
                        }
                        placeholder="Your company name"
                      />
                    </div>

                    <div className="input-group">
                      <label>Company Role/Position (if applicable)</label>
                      <input
                        type="text"
                        value={formData.companyRole}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            companyRole: e.target.value,
                          })
                        }
                        placeholder="Your role or position at the company"
                      />
                    </div>
                  </>
                )}

                <div className="input-group">
                  <label>
                    Are you a University of Calgary student?{" "}
                    <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={formData.isUofCStudent}
                    onChange={(e) => handleStudentStatusChange(e.target.value)}
                    required
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>

                <div className="input-group">
                  <label>
                    Major <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.major}
                    onChange={(e) =>
                      setFormData({ ...formData, major: e.target.value })
                    }
                    required
                    placeholder="Your major"
                  />
                </div>

                {formData.isUofCStudent === "yes" && (
                  <div className="input-group">
                    <label>
                      UCID{" "}
                      {event?.eventType === EVENT_TYPE.WEBINAR ? (
                        "(if applicable)"
                      ) : (
                        <span className="text-gray-500 font-normal">
                          (Optional)
                        </span>
                      )}
                    </label>
                    <input
                      type="text"
                      value={formData.ucid}
                      onChange={(e) =>
                        setFormData({ ...formData, ucid: e.target.value })
                      }
                      placeholder="Your UCID (e.g., 12345678)"
                    />
                  </div>
                )}

                {formData.isUofCStudent === "no" && (
                  <div className="input-group">
                    <label>
                      School <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.school}
                      onChange={(e) =>
                        setFormData({ ...formData, school: e.target.value })
                      }
                      required
                      placeholder="Your school or university"
                    />
                  </div>
                )}
              </div>

              <div className="input-group">
                <label>Comments (Optional)</label>
                <textarea
                  value={formData.comments}
                  onChange={(e) =>
                    setFormData({ ...formData, comments: e.target.value })
                  }
                  placeholder="Any questions or comments?"
                  rows={3}
                  className="resize-none"
                />
              </div>
            </section>

            <CustomQuestionFields
              questions={event?.customQuestions}
              answers={customAnswers}
              onChange={handleCustomAnswerChange}
              fieldErrors={customFieldErrors}
              onFieldError={(questionId, message) =>
                setCustomFieldErrors((prev) => ({
                  ...prev,
                  [questionId]: message,
                }))
              }
            />

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href={`/events/${eventId}`}
                className={`${BTN_DASHBOARD_CANCEL_CLASS} flex-1 !py-3 text-center`.trim()}
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className={`${BTN_GRADIENT_PRIMARY_CLASS} flex-1 !px-4 !py-3 disabled:opacity-60`.trim()}
              >
                {submitting
                  ? "Submitting..."
                  : getRegisterButtonLabel(event?.eventType)}
              </button>
            </div>
          </form>
        </div>
    </div>
  );
}
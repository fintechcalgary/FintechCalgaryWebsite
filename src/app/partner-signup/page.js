"use client";
import { ALERT_ERROR_CLASS, ICON_GLYPH_CLASS } from "@/lib/uiTokens";
import { useState } from "react";
import PublicPageShell from "@/components/layout/PublicPageShell";
import { FaEnvelope } from "react-icons/fa";
import { FiCheck, FiAlertCircle } from "react-icons/fi";
import logger from "@/lib/logger";
import {
  validateFile,
  uploadFile,
  scrollToFirstError,
  validatePassword,
  validateUsername,
  triggerFieldShake,
} from "@/lib/frontend-helpers";
import { API_ENDPOINTS, UPLOAD_FOLDERS, FILE_TYPES, ERROR_MESSAGES, SITE_CONTACT } from "@/lib/constants";
import { PublicPageFrame, PublicPageHeader } from "@/components/layout/PublicPageFrame";
import PartnerForm from "@/features/partners/PartnerForm";
import {
  INITIAL_PARTNER_FORM,
  createPartnerFieldChangeHandler,
} from "@/features/partners/partnerFormFields";
export default function PartnerSignupPage() {

  const [formData, setFormData] = useState({ ...INITIAL_PARTNER_FORM, password: "" });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [errors, setErrors] = useState({});
  const [fileError, setFileError] = useState(null);
  const [logoShakeKey, setLogoShakeKey] = useState(0);
  const [generalError, setGeneralError] = useState(null);

  const validateForm = () => {
    const newErrors = {};
    let nextFileError = null;

    if (!formData.logo) {
      nextFileError = ERROR_MESSAGES.FILE_REQUIRED("Logo");
    }

    // Password validation
    const passwordError = validatePassword(formData.password);
    if (passwordError) {
      newErrors.password = passwordError;
    }

    // Username validation
    const usernameError = validateUsername(formData.username);
    if (usernameError) {
      newErrors.username = usernameError;
    }

    setErrors(newErrors);
    setFileError(nextFileError);

    const hasBlockingErrors =
      Boolean(nextFileError) || Object.keys(newErrors).length > 0;

    if (nextFileError) {
      triggerFieldShake(setLogoShakeKey);
    }

    // Scroll to first error if any exist
    if (Object.keys(newErrors).length > 0) {
      scrollToFirstError(newErrors);
    } else if (nextFileError) {
      document
        .querySelector('[data-error="file-upload"]')
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    return !hasBlockingErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    setErrors({});

    // Validate form before submission
    if (!validateForm()) {
      setIsSubmitting(false);
      return;
    }

    try {
      let logoUrl = "";

      if (formData.logo) {
        logoUrl = await uploadFile(formData.logo, UPLOAD_FOLDERS.PARTNER_LOGOS);
      }

      const memberData = {
        ...formData,
        logo: logoUrl,
      };

      const response = await fetch(API_ENDPOINTS.PARTNER_APPLICATIONS, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(memberData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to send message");
      }

      setSubmitStatus("success");
      setFormData({
        logo: null,
        organizationName: "",
        username: "",
        title: "",
        firstName: "",
        lastName: "",
        contactEmail: "",
        contactPhoneNumber: "",
        organizationEmail: "",
        organizationPhoneNumber: "",
        website: "",
        facebook: "",
        twitter: "",
        linkedin: "",
        address: "",
        country: "",
        province: "",
        city: "",
        postalCode: "",
        aboutUs: "",
        password: "",
      });
      setErrors({});
      setGeneralError(null);
    } catch (error) {
      setSubmitStatus("error");
      const newErrors = {};
      let errorMessage = null;

      // Log the error for monitoring
      logger.logFormError("partner_signup", error, {
        organizationName: formData.organizationName,
        username: formData.username,
        contactEmail: formData.contactEmail,
        hasLogo: !!formData.logo,
        logoSize: formData.logo?.size,
        logoType: formData.logo?.type,
      });

      if (error.message === ERROR_MESSAGES.USERNAME_EXISTS) {
        newErrors.username = ERROR_MESSAGES.USERNAME_EXISTS_DETAILED;
      } else if (error.message === ERROR_MESSAGES.ORGANIZATION_EXISTS) {
        newErrors.organizationName = ERROR_MESSAGES.ORGANIZATION_EXISTS_DETAILED;
      } else if (error.message === ERROR_MESSAGES.PASSWORD_MIN_LENGTH) {
        newErrors.password = ERROR_MESSAGES.PASSWORD_MIN_LENGTH;
      } else if (error.message === ERROR_MESSAGES.USERNAME_MIN_LENGTH) {
        newErrors.username = ERROR_MESSAGES.USERNAME_MIN_LENGTH;
      } else if (error.message === "Upload failed" || error.message.includes("upload")) {
        errorMessage = ERROR_MESSAGES.LOGO_UPLOAD_FAILED;
        logger.logUploadError(formData.logo?.name || "unknown", error, {
          size: formData.logo?.size,
          type: formData.logo?.type,
        });
      } else if (
        error.message.includes("network") ||
        error.message.includes("fetch")
      ) {
        errorMessage = ERROR_MESSAGES.NETWORK_ERROR;
      } else if (error.message.includes("timeout")) {
        errorMessage = ERROR_MESSAGES.TIMEOUT_ERROR;
      } else {
        errorMessage = ERROR_MESSAGES.GENERIC_ERROR;
      }

      setErrors(newErrors);
      setGeneralError(errorMessage);

      // Scroll to first error if any backend validation errors exist
      if (Object.keys(newErrors).length > 0) {
        scrollToFirstError(newErrors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFile = (file) => {
    // Clear any previous file errors
    setFileError(null);

    const validation = validateFile(file, {
      allowedTypes: FILE_TYPES.IMAGE.MIME_TYPES,
      allowedExtensions: FILE_TYPES.IMAGE.EXTENSIONS,
    });

    if (!validation.valid) {
      setFileError(validation.error);
      return;
    }

    if (file && (file.type.startsWith("image/") || file.type === "image/svg+xml")) {
      setFormData({ ...formData, logo: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFieldChange = createPartnerFieldChangeHandler(setFormData, setErrors);

  return (
    <PublicPageShell title="Partner | FinTech Calgary">

      <PublicPageFrame>
          <PublicPageHeader
            className="mb-8 sm:mb-10"
            title="Partner Sign Up"
            lede={
              <>
                Interested in learning more about Partnership before applying?
                Contact us at{" "}
                <a
                  href={SITE_CONTACT.mailto}
                  className="link-underline inline-flex items-center gap-1"
                >
                  <FaEnvelope className="h-4 w-4" />
                  {SITE_CONTACT.email}
                </a>
              </>
            }
          />

          <div className="flex items-center justify-center">
            <div className="mx-auto w-full max-w-4xl pb-12">
              {submitStatus === "success" ? (
                <div className="text-center py-8 animate-fadeIn">
                  <span className={`${ICON_GLYPH_CLASS} mx-auto mb-4`.trim()}>
                    <FiCheck className="h-8 w-8" />
                  </span>
                  <h2 className="mb-2 text-2xl">
                    Thank you for your interest in becoming a Partner!
                  </h2>
                  <p>
                    We will be in contact with you shortly to discuss the next
                    steps.
                  </p>
                </div>
              ) : (
                <>
                  <PartnerForm
                    mode="signup"
                    values={formData}
                    errors={errors}
                    onChange={handleFieldChange}
                    onSubmit={handleSubmit}
                    submitting={isSubmitting}
                    submitLabel={isSubmitting ? "Submitting..." : "Submit Application"}
                    showLogoUpload
                    logoRequired
                    previewUrl={previewUrl}
                    isDragOver={isDragOver}
                    setIsDragOver={setIsDragOver}
                    onLogoSelect={handleFile}
                    fileError={fileError}
                    logoShakeKey={logoShakeKey}
                  />

                  {submitStatus === "error" && (
                    <div className={`${ALERT_ERROR_CLASS} mx-auto mt-6 flex max-w-4xl items-start`.trim()}>
                      <FiAlertCircle className="text-red-400 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <h3 className="mb-2 font-semibold text-red-400">
                          Application Submission Failed
                        </h3>
                        {generalError ? (
                          <p className="text-red-400">{generalError}</p>
                        ) : (
                          <div>
                            <p className="mb-2 text-red-400">
                              Please correct the following issues and try again:
                            </p>
                            <ul className="text-red-400 text-sm space-y-1">
                              <li>
                                • Check that all required fields are filled out
                              </li>
                              <li>
                                • Ensure your logo is in JPG, PNG, or SVG format
                              </li>
                              <li>• Verify your email address is valid</li>
                              <li>
                                • Make sure your username is unique and at least
                                3 characters
                              </li>
                              <li>
                                • Ensure your password is at least 6 characters
                                long
                              </li>
                            </ul>
                          </div>
                        )}
                        <p className="mt-3 text-sm text-red-300">
                          If you continue to experience issues, please contact
                          us at{" "}
                          <a
                            href={SITE_CONTACT.mailto}
                            className="underline hover:text-red-200"
                          >
                            {SITE_CONTACT.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
      </PublicPageFrame>
    </PublicPageShell>
  );
}

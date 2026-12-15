"use client";

import { useState } from "react";
import { FiUpload } from "react-icons/fi";
import useFileUpload from "@/hooks/useFileUpload";
import UploadedFileCard from "@/components/ui/UploadedFileCard";
import { InlineSpinner } from "@/components/ui/Spinner";
import { validateFile } from "@/lib/frontend-helpers";
import {
  CUSTOM_QUESTION_TYPE,
  getRegistrationAttachmentAccept,
} from "@/lib/eventCustomQuestions";
import {
  FILE_TYPES,
  UPLOAD_FOLDERS,
} from "@/lib/constants";

function FileAnswerField({
  question,
  value,
  onChange,
  error,
  setError,
}) {
  const { upload, uploading } = useFileUpload();
  const [isDragOver, setIsDragOver] = useState(false);
  const accept = getRegistrationAttachmentAccept();
  const inputId = `custom-file-${question.id}`;

  const handleFile = async (file) => {
    setError("");
    const validation = validateFile(file, {
      allowedTypes: FILE_TYPES.REGISTRATION_ATTACHMENT.MIME_TYPES,
      allowedExtensions: FILE_TYPES.REGISTRATION_ATTACHMENT.EXTENSIONS,
      maxSize: FILE_TYPES.REGISTRATION_ATTACHMENT.MAX_SIZE,
    });

    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    try {
      const url = await upload(
        file,
        UPLOAD_FOLDERS.EVENT_REGISTRATION_ATTACHMENTS,
      );
      onChange({ url, filename: file.name });
    } catch (err) {
      setError(err.message || "Failed to upload file");
    }
  };

  return (
    <div>
      <input
        id={inputId}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = "";
        }}
      />

      {uploading ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 px-4 py-10 text-center">
          <InlineSpinner className="text-primary" />
          <p className="text-sm text-gray-300">Uploading your file…</p>
        </div>
      ) : value?.url ? (
        <UploadedFileCard
          filename={value.filename}
          url={value.url}
          replaceInputId={inputId}
          onRemove={() => onChange(null)}
        />
      ) : (
        <label
          htmlFor={inputId}
          className={`file-dropzone-label block cursor-pointer rounded-lg border-2 border-dashed transition ${
            isDragOver
              ? "border-primary/60 bg-primary/5"
              : "border-gray-600 hover:border-primary/50"
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            setIsDragOver(false);
          }}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragOver(false);
            const file = e.dataTransfer.files?.[0];
            if (file) handleFile(file);
          }}
        >
          <div className="flex flex-col items-center gap-2 px-4 py-8 text-center">
            <FiUpload className="h-6 w-6 shrink-0 text-gray-400" />
            <p className="text-sm text-gray-300">Click or drag a file here</p>
            <p className="text-muted text-xs">
              PDF, DOCX, or image (max 10MB)
            </p>
          </div>
        </label>
      )}

      {error ? <p className="mt-2 text-sm text-red-400">{error}</p> : null}
    </div>
  );
}

export default function CustomQuestionFields({
  questions,
  answers,
  onChange,
  fieldErrors = {},
  onFieldError,
}) {
  if (!questions?.length) return null;

  return (
    <div className="space-y-4">
      <div className="border-t border-gray-700/50 pt-6">
        <h3 className="mb-1 text-lg font-semibold text-white">
          Additional questions
        </h3>
        <p className="text-muted mb-4 text-sm">
          Please answer the following for this event.
        </p>

        <div className="space-y-5">
          {questions.map((question) => {
            const answer = answers[question.id];
            const error = fieldErrors[question.id];

            if (question.type === CUSTOM_QUESTION_TYPE.FILE) {
              return (
                <div key={question.id} className="input-group">
                  <label>
                    {question.label}
                    {question.required ? (
                      <span className="text-red-400"> *</span>
                    ) : null}
                  </label>
                  <FileAnswerField
                    question={question}
                    value={answer}
                    onChange={(fileAnswer) =>
                      onChange(question.id, fileAnswer)
                    }
                    error={error}
                    setError={(message) =>
                      onFieldError?.(question.id, message)
                    }
                  />
                </div>
              );
            }

            if (question.type === CUSTOM_QUESTION_TYPE.TEXTAREA) {
              return (
                <div key={question.id} className="input-group">
                  <label>
                    {question.label}
                    {question.required ? (
                      <span className="text-red-400"> *</span>
                    ) : null}
                  </label>
                  <textarea
                    value={answer || ""}
                    onChange={(e) => onChange(question.id, e.target.value)}
                    required={question.required}
                    rows={3}
                    className="resize-none"
                    placeholder="Your answer"
                  />
                  {error ? (
                    <p className="mt-1 text-sm text-red-400">{error}</p>
                  ) : null}
                </div>
              );
            }

            return (
              <div key={question.id} className="input-group">
                <label>
                  {question.label}
                  {question.required ? (
                    <span className="text-red-400"> *</span>
                  ) : null}
                </label>
                <input
                  type="text"
                  value={answer || ""}
                  onChange={(e) => onChange(question.id, e.target.value)}
                  required={question.required}
                  placeholder="Your answer"
                />
                {error ? (
                  <p className="mt-1 text-sm text-red-400">{error}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
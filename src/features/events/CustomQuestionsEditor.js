"use client";

import {
  appendCustomQuestion,
  coerceCustomQuestions,
  CUSTOM_QUESTION_TYPE_OPTIONS,
  MAX_CUSTOM_QUESTIONS,
  patchCustomQuestion,
  removeCustomQuestion,
} from "@/lib/eventCustomQuestions";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import FormCheckbox from "@/components/ui/FormCheckbox";
import { btnChip, insetCard } from "@/lib/uiClassNames";

export default function CustomQuestionsEditor({ questions, onChange }) {
  const items = coerceCustomQuestions(questions);
  const canAddMore = items.length < MAX_CUSTOM_QUESTIONS;

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <p className="text-muted text-xs leading-relaxed sm:max-w-md">
          Optional. File uploads accept PDF, DOCX, and images.
        </p>
        <button
          type="button"
          onClick={() => onChange(appendCustomQuestion(items))}
          disabled={!canAddMore}
          className={`${btnChip} w-full shrink-0 !px-3 !py-2 text-xs disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:!py-1.5`}
        >
          <FiPlus className="h-3.5 w-3.5" />
          Add question
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-muted rounded-lg border border-dashed border-gray-700/60 px-4 py-6 text-center text-sm">
          No custom questions yet. Standard fields (name, email, UCID, etc.)
          are always collected.
        </p>
      ) : (
        <div className="space-y-3">
          {items.map((question, index) => (
            <div
              key={question.id ?? `custom-question-${index}`}
              className={insetCard}
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-white/70">
                  Question {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => onChange(removeCustomQuestion(items, index))}
                  className="rounded-md p-1.5 text-red-400 transition hover:bg-red-500/10"
                  aria-label={`Remove question ${index + 1}`}
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-label">Question</label>
                  <input
                    type="text"
                    value={question.label}
                    onChange={(e) =>
                      onChange(
                        patchCustomQuestion(items, index, {
                          label: e.target.value,
                        }),
                      )
                    }
                    placeholder="e.g. Link to your LinkedIn profile"
                    className="form-input"
                    maxLength={200}
                  />
                </div>

                <div>
                  <label className="text-label">Answer type</label>
                  <select
                    value={question.type}
                    onChange={(e) =>
                      onChange(
                        patchCustomQuestion(items, index, {
                          type: e.target.value,
                        }),
                      )
                    }
                    className="form-input"
                  >
                    {CUSTOM_QUESTION_TYPE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <FormCheckbox
                  id={`custom-question-required-${question.id ?? index}`}
                  checked={Boolean(question.required)}
                  onChange={(e) =>
                    onChange(
                      patchCustomQuestion(items, index, {
                        required: e.target.checked,
                      }),
                    )
                  }
                  label="Required question"
                  description="Registrants must answer before submitting."
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
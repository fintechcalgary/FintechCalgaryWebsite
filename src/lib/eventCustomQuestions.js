import { FILE_TYPES } from "@/lib/constants";

export const MAX_CUSTOM_QUESTIONS = 10;

export const CUSTOM_QUESTION_TYPE = {
  TEXT: "text",
  TEXTAREA: "textarea",
  FILE: "file",
};

export const CUSTOM_QUESTION_TYPE_OPTIONS = [
  { value: CUSTOM_QUESTION_TYPE.TEXT, label: "Short text" },
  { value: CUSTOM_QUESTION_TYPE.TEXTAREA, label: "Long text" },
  { value: CUSTOM_QUESTION_TYPE.FILE, label: "File upload (PDF, DOCX, image)" },
];

const VALID_TYPES = new Set(Object.values(CUSTOM_QUESTION_TYPE));

function newCustomQuestionId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `q-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function shapeCustomQuestion(question, { trimLabel = false } = {}) {
  const label =
    typeof question?.label === "string"
      ? trimLabel
        ? question.label.trim()
        : question.label
      : "";

  return {
    id:
      typeof question?.id === "string" && question.id.trim()
        ? question.id.trim()
        : newCustomQuestionId(),
    label,
    type: VALID_TYPES.has(question?.type)
      ? question.type
      : CUSTOM_QUESTION_TYPE.TEXT,
    required: Boolean(question?.required),
  };
}

/** Stable id for new questions in the dashboard editor. */
export function createEmptyCustomQuestion() {
  return {
    id: newCustomQuestionId(),
    label: "",
    type: CUSTOM_QUESTION_TYPE.TEXT,
    required: false,
  };
}

export function coerceCustomQuestions(questions) {
  return Array.isArray(questions) ? questions : [];
}

/** Ensure each saved question has a stable id for controlled editor state. */
export function normalizeCustomQuestionIds(questions) {
  return coerceCustomQuestions(questions).map((question) => ({
    ...question,
    ...shapeCustomQuestion(question),
  }));
}

export function patchCustomQuestion(questions, index, patch) {
  return coerceCustomQuestions(questions).map((question, i) =>
    i === index ? { ...question, ...patch } : question,
  );
}

export function appendCustomQuestion(questions) {
  const items = coerceCustomQuestions(questions);
  if (items.length >= MAX_CUSTOM_QUESTIONS) return items;
  return [...items, createEmptyCustomQuestion()];
}

export function removeCustomQuestion(questions, index) {
  return coerceCustomQuestions(questions).filter((_, i) => i !== index);
}

/** Accept attribute for registration file inputs. */
export function getRegistrationAttachmentAccept() {
  return FILE_TYPES.REGISTRATION_ATTACHMENT.EXTENSIONS.map((ext) => `.${ext}`).join(
    ",",
  );
}

/**
 * Sanitize and normalize custom questions from dashboard input.
 * Drops blank labels and enforces the max count.
 */
export function sanitizeCustomQuestions(questions) {
  if (!Array.isArray(questions)) return [];

  return questions
    .map((question) => shapeCustomQuestion(question, { trimLabel: true }))
    .filter((question) => question.label.length > 0)
    .slice(0, MAX_CUSTOM_QUESTIONS);
}

/**
 * Validate custom questions before saving an event.
 * @returns {string|null} Error message or null when valid.
 */
export function validateCustomQuestions(questions) {
  if (!Array.isArray(questions)) return null;
  if (questions.length > MAX_CUSTOM_QUESTIONS) {
    return `You can add up to ${MAX_CUSTOM_QUESTIONS} custom questions`;
  }

  for (const question of questions) {
    if (!question?.label?.trim()) {
      return "Each custom question needs a label";
    }
    if (!VALID_TYPES.has(question.type)) {
      return "Invalid custom question type";
    }
  }

  return null;
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidFileAnswer(value) {
  return (
    value &&
    typeof value === "object" &&
    isNonEmptyString(value.url) &&
    isNonEmptyString(value.filename)
  );
}

export function isFileCustomAnswer(answer) {
  return isValidFileAnswer(answer);
}

/** Validate and sanitize custom questions before persisting an event. */
export function processCustomQuestionsForSave(questions) {
  if (questions == null) {
    return { error: null, questions: undefined };
  }

  const error = validateCustomQuestions(questions);
  if (error) {
    return { error, questions: null };
  }

  return { error: null, questions: sanitizeCustomQuestions(questions) };
}

/** Validate and normalize registrant custom answers; mutates registrationData. */
export function applyCustomAnswersToRegistration(event, registrationData) {
  const error = validateCustomAnswers(
    event.customQuestions,
    registrationData.customAnswers,
  );
  if (error) {
    return error;
  }

  registrationData.customAnswers = normalizeCustomAnswers(
    event.customQuestions,
    registrationData.customAnswers,
  );
  return null;
}

export const REGISTRATION_ATTACHMENT_HINT =
  "PDF, DOCX, or image (max 10MB)";

/**
 * Validate registrant answers against an event's custom questions.
 * @returns {string|null} Error message or null when valid.
 */
export function validateCustomAnswers(customQuestions, customAnswers) {
  const questions = Array.isArray(customQuestions) ? customQuestions : [];
  const answers =
    customAnswers && typeof customAnswers === "object" ? customAnswers : {};

  for (const question of questions) {
    const answer = answers[question.id];

    if (question.type === CUSTOM_QUESTION_TYPE.FILE) {
      if (question.required && !isValidFileAnswer(answer)) {
        return `"${question.label}" requires a file attachment`;
      }
      if (answer != null && !isValidFileAnswer(answer)) {
        return `Invalid file attachment for "${question.label}"`;
      }
      continue;
    }

    if (question.required && !isNonEmptyString(answer)) {
      return `"${question.label}" is required`;
    }
    if (answer != null && typeof answer !== "string") {
      return `Invalid answer for "${question.label}"`;
    }
  }

  // Reject answers for questions that no longer exist on the event.
  const questionIds = new Set(questions.map((q) => q.id));
  for (const answerId of Object.keys(answers)) {
    if (!questionIds.has(answerId)) {
      return "Unknown custom question answer";
    }
  }

  return null;
}

/** Trim text answers; keep file objects as-is. */
export function normalizeCustomAnswers(customQuestions, customAnswers) {
  const questions = Array.isArray(customQuestions) ? customQuestions : [];
  const answers =
    customAnswers && typeof customAnswers === "object" ? customAnswers : {};
  const normalized = {};

  for (const question of questions) {
    const answer = answers[question.id];
    if (answer == null) continue;

    if (question.type === CUSTOM_QUESTION_TYPE.FILE) {
      if (isValidFileAnswer(answer)) {
        normalized[question.id] = {
          url: answer.url.trim(),
          filename: answer.filename.trim(),
        };
      }
      continue;
    }

    if (typeof answer === "string" && answer.trim()) {
      normalized[question.id] = answer.trim();
    }
  }

  return normalized;
}

export function formatCustomAnswerForDisplay(answer) {
  if (answer == null) return "";
  if (typeof answer === "string") return answer;
  if (isValidFileAnswer(answer)) return answer.filename;
  return "";
}

export function formatCustomAnswerForCsv(answer) {
  if (answer == null) return "";
  if (typeof answer === "string") return answer;
  if (isValidFileAnswer(answer)) return answer.url;
  return "";
}
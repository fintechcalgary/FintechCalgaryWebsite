import { describe, it, expect } from "vitest";
import {
  MAX_CUSTOM_QUESTIONS,
  CUSTOM_QUESTION_TYPE,
  appendCustomQuestion,
  coerceCustomQuestions,
  normalizeCustomQuestionIds,
  patchCustomQuestion,
  removeCustomQuestion,
  sanitizeCustomQuestions,
  validateCustomQuestions,
  validateCustomAnswers,
  normalizeCustomAnswers,
  getRegistrationAttachmentAccept,
  formatCustomAnswerForCsv,
  formatCustomAnswerForDisplay,
  processCustomQuestionsForSave,
  applyCustomAnswersToRegistration,
  isFileCustomAnswer,
} from "./eventCustomQuestions";

describe("coerceCustomQuestions", () => {
  it("returns an empty array for invalid input", () => {
    expect(coerceCustomQuestions(null)).toEqual([]);
    expect(coerceCustomQuestions(undefined)).toEqual([]);
  });
});

describe("normalizeCustomQuestionIds", () => {
  it("returns an empty array for non-array input", () => {
    expect(normalizeCustomQuestionIds(null)).toEqual([]);
  });

  it("assigns ids to questions missing them", () => {
    const result = normalizeCustomQuestionIds([
      { label: "Why join?", type: CUSTOM_QUESTION_TYPE.TEXT, required: true },
    ]);

    expect(result).toHaveLength(1);
    expect(result[0].id).toEqual(expect.any(String));
    expect(result[0].label).toBe("Why join?");
    expect(result[0].required).toBe(true);
  });

  it("keeps existing ids", () => {
    const result = normalizeCustomQuestionIds([
      { id: "stable-id", label: "LinkedIn", type: CUSTOM_QUESTION_TYPE.TEXT },
    ]);

    expect(result[0].id).toBe("stable-id");
  });
});

describe("custom question editor list helpers", () => {
  const base = [
    {
      id: "q1",
      label: "LinkedIn",
      type: CUSTOM_QUESTION_TYPE.TEXT,
      required: false,
    },
    {
      id: "q2",
      label: "Portfolio",
      type: CUSTOM_QUESTION_TYPE.FILE,
      required: false,
    },
  ];

  it("toggles required on one question without mutating others", () => {
    const result = patchCustomQuestion(base, 0, { required: true });

    expect(result[0].required).toBe(true);
    expect(result[1]).toEqual(base[1]);
  });

  it("does not drop sibling fields when patching", () => {
    const result = patchCustomQuestion(base, 0, { required: true });

    expect(result[0]).toEqual({ ...base[0], required: true });
  });

  it("appends up to the max question count", () => {
    let list = [];
    for (let i = 0; i < MAX_CUSTOM_QUESTIONS + 2; i += 1) {
      list = appendCustomQuestion(list);
    }
    expect(list).toHaveLength(MAX_CUSTOM_QUESTIONS);
  });

  it("removes a question by index", () => {
    expect(removeCustomQuestion(base, 0)).toEqual([base[1]]);
  });

  it("functional form merge keeps unrelated draft fields", () => {
    const prevForm = {
      title: "FinTech mixer",
      description: "Networking night",
      customQuestions: base,
    };
    const nextForm = {
      ...prevForm,
      customQuestions: patchCustomQuestion(prevForm.customQuestions, 0, {
        required: true,
      }),
    };

    expect(nextForm.title).toBe("FinTech mixer");
    expect(nextForm.description).toBe("Networking night");
    expect(nextForm.customQuestions[0].required).toBe(true);
  });
});

describe("sanitizeCustomQuestions", () => {
  it("drops empty labels and caps at max questions", () => {
    const questions = Array.from({ length: MAX_CUSTOM_QUESTIONS + 2 }, (_, index) => ({
      id: `q-${index}`,
      label: index === 2 ? "   " : `Question ${index + 1}`,
      type: CUSTOM_QUESTION_TYPE.TEXT,
      required: false,
    }));

    const result = sanitizeCustomQuestions(questions);

    expect(result).toHaveLength(MAX_CUSTOM_QUESTIONS);
    expect(result.every((q) => q.label.length > 0)).toBe(true);
    expect(result.find((q) => q.id === "q-2")).toBeUndefined();
  });

  it("defaults invalid types to text", () => {
    const result = sanitizeCustomQuestions([
      { id: "1", label: "Resume", type: "invalid", required: true },
    ]);

    expect(result[0].type).toBe(CUSTOM_QUESTION_TYPE.TEXT);
    expect(result[0].required).toBe(true);
  });
});

describe("validateCustomQuestions", () => {
  it("rejects more than the maximum", () => {
    const questions = Array.from({ length: MAX_CUSTOM_QUESTIONS + 1 }, (_, i) => ({
      id: `${i}`,
      label: `Q${i}`,
      type: CUSTOM_QUESTION_TYPE.TEXT,
      required: false,
    }));

    expect(validateCustomQuestions(questions)).toMatch(/up to 10/);
  });

  it("rejects blank labels", () => {
    expect(
      validateCustomQuestions([
        { id: "1", label: "  ", type: CUSTOM_QUESTION_TYPE.TEXT },
      ]),
    ).toBe("Each custom question needs a label");
  });
});

describe("validateCustomAnswers", () => {
  const questions = [
    {
      id: "text-q",
      label: "Why join?",
      type: CUSTOM_QUESTION_TYPE.TEXTAREA,
      required: true,
    },
    {
      id: "file-q",
      label: "Portfolio",
      type: CUSTOM_QUESTION_TYPE.FILE,
      required: false,
    },
  ];

  it("requires answers for required questions", () => {
    expect(validateCustomAnswers(questions, {})).toBe(
      '"Why join?" is required',
    );
  });

  it("accepts valid text and file answers", () => {
    expect(
      validateCustomAnswers(questions, {
        "text-q": "I love fintech",
        "file-q": { url: "https://cdn.example/file.pdf", filename: "file.pdf" },
      }),
    ).toBeNull();
  });

  it("rejects unknown answer keys", () => {
    expect(
      validateCustomAnswers(questions, {
        "text-q": "Answer",
        unknown: "value",
      }),
    ).toBe("Unknown custom question answer");
  });
});

describe("normalizeCustomAnswers", () => {
  it("trims text and keeps file metadata", () => {
    const questions = [
      { id: "a", label: "A", type: CUSTOM_QUESTION_TYPE.TEXT, required: false },
      { id: "b", label: "B", type: CUSTOM_QUESTION_TYPE.FILE, required: false },
    ];

    const result = normalizeCustomAnswers(questions, {
      a: "  hello  ",
      b: { url: " https://x.com/f.pdf ", filename: " resume.pdf " },
    });

    expect(result).toEqual({
      a: "hello",
      b: { url: "https://x.com/f.pdf", filename: "resume.pdf" },
    });
  });
});

describe("formatCustomAnswer helpers", () => {
  it("formats text and file answers", () => {
    expect(formatCustomAnswerForDisplay(" hello ")).toBe(" hello ");
    expect(
      formatCustomAnswerForDisplay({
        url: "https://cdn.example/a.pdf",
        filename: "a.pdf",
      }),
    ).toBe("a.pdf");
    expect(
      formatCustomAnswerForCsv({
        url: "https://cdn.example/a.pdf",
        filename: "a.pdf",
      }),
    ).toBe("https://cdn.example/a.pdf");
  });
});

describe("processCustomQuestionsForSave", () => {
  it("returns undefined when custom questions are omitted", () => {
    expect(processCustomQuestionsForSave(undefined)).toEqual({
      error: null,
      questions: undefined,
    });
  });

  it("sanitizes valid questions", () => {
    const result = processCustomQuestionsForSave([
      { id: "1", label: " Resume ", type: CUSTOM_QUESTION_TYPE.FILE, required: true },
    ]);

    expect(result.error).toBeNull();
    expect(result.questions).toEqual([
      expect.objectContaining({ label: "Resume", type: CUSTOM_QUESTION_TYPE.FILE }),
    ]);
  });
});

describe("applyCustomAnswersToRegistration", () => {
  it("normalizes answers on the registration payload", () => {
    const event = {
      customQuestions: [
        { id: "q1", label: "Why?", type: CUSTOM_QUESTION_TYPE.TEXT, required: true },
      ],
    };
    const registrationData = { customAnswers: { q1: "  hello  " } };

    expect(applyCustomAnswersToRegistration(event, registrationData)).toBeNull();
    expect(registrationData.customAnswers).toEqual({ q1: "hello" });
  });
});

describe("isFileCustomAnswer", () => {
  it("detects file answer objects", () => {
    expect(
      isFileCustomAnswer({
        url: "https://cdn.example/file.pdf",
        filename: "file.pdf",
      }),
    ).toBe(true);
    expect(isFileCustomAnswer("text")).toBe(false);
  });
});

describe("getRegistrationAttachmentAccept", () => {
  it("includes pdf, docx, and image extensions", () => {
    const accept = getRegistrationAttachmentAccept();
    expect(accept).toContain(".pdf");
    expect(accept).toContain(".docx");
    expect(accept).toContain(".png");
  });
});
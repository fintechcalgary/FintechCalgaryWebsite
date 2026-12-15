"use client";

/**
 * Accessible custom checkbox with visible checked state (native checkboxes are
 * excluded from global full-width input chrome — see forms.css).
 */
export default function FormCheckbox({
  id,
  checked,
  onChange,
  label,
  description,
  className = "",
}) {
  return (
    <label
      htmlFor={id}
      className={`form-checkbox-row cursor-pointer ${className}`.trim()}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="form-checkbox-input"
      />
      <span
        className="form-checkbox"
        data-checked={checked ? "true" : "false"}
        aria-hidden="true"
      >
        {checked ? (
          <svg
            className="h-3 w-3 text-white"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        ) : null}
      </span>
      <div className="min-w-0 flex-1">
        <span className="form-checkbox-label">{label}</span>
        {description ? (
          <p className="text-muted mt-0.5 text-xs">{description}</p>
        ) : null}
      </div>
    </label>
  );
}
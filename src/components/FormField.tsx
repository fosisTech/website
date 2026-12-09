type FormFieldProps = {
  id: string;
  name: string;
  label: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  required?: boolean;
  /** Renders a textarea that starts one line tall and grows as the visitor types. */
  multiline?: boolean;
  /** "box" is a bordered field. "line" is large type on a single rule, with no box. */
  variant?: "box" | "line";
};

const CONTROL = "peer type-heading-xxs w-full bg-transparent pt-7 pb-3 placeholder-transparent";
const LABEL =
  "type-heading-xxs pointer-events-none absolute top-5 left-4 origin-left transition-transform peer-focus:-translate-y-4 peer-focus:scale-[0.7] peer-[:not(:placeholder-shown)]:-translate-y-4 peer-[:not(:placeholder-shown)]:scale-[0.7]";

const LINE_CONTROL = "peer type-heading-xs w-full bg-transparent pt-10 pb-3 placeholder-transparent";
const LINE_LABEL =
  "type-heading-xs pointer-events-none absolute top-6 left-0 origin-left transition-transform peer-focus:-translate-y-5 peer-focus:scale-[0.5] peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-[0.5]";

/** Field whose label sits inside it and floats up once the field is used. */
export function FormField({ id, name, label, type = "text", autoComplete, required, multiline, variant = "box" }: FormFieldProps) {
  const line = variant === "line";
  return (
    <div
      className={
        line
          ? "relative border-b border-fg/30 transition-colors hover:border-fg/60 focus-within:border-fg"
          : "relative border border-fg/30 px-4 transition-[border-color,box-shadow] hover:border-fg/60 focus-within:border-fg focus-within:shadow-[0_0_0_1px_var(--color-fg)]"
      }
    >
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={1}
          required={required}
          autoComplete={autoComplete}
          placeholder=" "
          className={`${line ? LINE_CONTROL : CONTROL} field-sizing-content block resize-none`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          placeholder=" "
          className={line ? LINE_CONTROL : CONTROL}
        />
      )}
      <label htmlFor={id} className={line ? LINE_LABEL : LABEL}>
        {label}
      </label>
    </div>
  );
}

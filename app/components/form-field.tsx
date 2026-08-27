type FormFieldProps = {
  label: string;
  name: string;
  type?: "email" | "password" | "text";
  autoComplete: string;
  minLength?: number;
  inputMode?: "numeric";
};

export function FormField({ label, name, type = "text", autoComplete, minLength, inputMode }: FormFieldProps) {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        minLength={minLength}
        inputMode={inputMode}
        required
      />
    </div>
  );
}

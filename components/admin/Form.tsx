import type { ReactNode } from "react";

// 관리자 폼에서 반복해서 쓰는 입력칸 모음입니다.
const fieldClass =
  "w-full rounded-xl border border-hairline bg-card px-4 py-2.5 text-sm text-ink outline-none placeholder:text-mute focus:border-link focus:ring-4 focus:ring-link/15";

type FieldProps = {
  name: string;
  label: string;
  hint?: string;
  defaultValue?: string | number;
  placeholder?: string;
  required?: boolean;
  type?: string;
  maxLength?: number;
};

export function Field({ name, label, hint, type = "text", ...rest }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input id={name} name={name} type={type} className={fieldClass} {...rest} />
      {hint && <p className="text-xs text-mute">{hint}</p>}
    </div>
  );
}

export function TextArea({ name, label, hint, rows = 4, ...rest }: Omit<FieldProps, "type"> & { rows?: number }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label}
      </label>
      <textarea id={name} name={name} rows={rows} className={`${fieldClass} resize-y leading-6`} {...rest} />
      {hint && <p className="text-xs text-mute">{hint}</p>}
    </div>
  );
}

export function Select({
  name,
  label,
  options,
  defaultValue,
}: {
  name: string;
  label: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label}
      </label>
      <select id={name} name={name} defaultValue={defaultValue} className={fieldClass}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Panel({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 rounded-[24px] bg-card p-6 shadow-[0_2px_24px_rgba(0,0,0,0.06)] sm:p-8">
      {title && <h2 className="text-lg font-semibold text-ink">{title}</h2>}
      {children}
    </section>
  );
}

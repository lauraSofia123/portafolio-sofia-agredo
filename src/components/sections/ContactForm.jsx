import { useState } from "react";
import { Send } from "lucide-react";
import { profileData } from "../../data/profile";
import { useLanguage } from "../../i18n/useLanguage";
import Button from "../ui/Button";
import Card from "../ui/Card";

function translatableErrors(t) {
  return {
    name: t.contact.form.nameRequired,
    lastName: t.contact.form.lastNameRequired,
    email: t.contact.form.emailRequired,
    invalidEmail: t.contact.form.emailInvalid,
    message: t.contact.form.messageRequired,
    messageMin: t.contact.form.messageMin,
  };
}

function buildMailtoUrl(to, subject, body) {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const { t } = useLanguage();
  const [values, setValues] = useState({ name: "", lastName: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const handleChange = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const msgs = translatableErrors(t);
    const nextErrors = {};

    if (!values.name.trim()) nextErrors.name = msgs.name;
    if (!values.lastName.trim()) nextErrors.lastName = msgs.lastName;
    if (!values.email.trim()) {
      nextErrors.email = msgs.email;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = msgs.invalidEmail;
    }
    if (!values.message.trim()) {
      nextErrors.message = msgs.message;
    } else if (values.message.trim().length < 10) {
      nextErrors.message = msgs.messageMin;
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      return;
    }

    setStatus("sending");

    const body = [
      `${t.contact.form.name}: ${values.name.trim()}`,
      `${t.contact.form.lastName}: ${values.lastName.trim()}`,
      `${t.contact.form.email}: ${values.email.trim()}`,
      "",
      t.contact.form.message + ":",
      values.message.trim(),
    ].join("\n");

    const url = buildMailtoUrl(profileData.contact.email, t.contact.form.subject, body);
    window.location.href = url;

    setValues({ name: "", lastName: "", email: "", message: "" });
    setStatus("success");
  };

  const fieldClasses = (field) =>
    `w-full rounded-xl border bg-surface px-4 py-3 text-base text-primary placeholder:text-base placeholder:text-muted outline-none transition-colors focus-visible:border-brand ${
      errors[field] ? "border-red-400/70" : "border-soft"
    }`;

  const renderField = ({ id, name, label, type = "text", autoComplete, placeholder }) => (
    <div key={name} className={name === "message" ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold tracking-wide text-secondary">
        {label}
      </label>
      {type === "textarea" ? (
        <textarea
          id={id}
          name={name}
          rows={4}
          value={values[name]}
          onChange={handleChange(name)}
          placeholder={placeholder}
          aria-invalid={Boolean(errors[name])}
          className={fieldClasses(name)}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          value={values[name]}
          onChange={handleChange(name)}
          placeholder={placeholder}
          aria-invalid={Boolean(errors[name])}
          className={fieldClasses(name)}
        />
      )}
      {errors[name] && (
        <p className="mt-1 text-sm font-semibold text-red-400" role="alert">
          {errors[name]}
        </p>
      )}
    </div>
  );

  const fields = [
    {
      id: "contact-name",
      name: "name",
      label: t.contact.form.name,
      autoComplete: "given-name",
      placeholder: t.contact.form.namePlaceholder,
    },
    {
      id: "contact-lastName",
      name: "lastName",
      label: t.contact.form.lastName,
      autoComplete: "family-name",
      placeholder: t.contact.form.lastNamePlaceholder,
    },
    {
      id: "contact-email",
      name: "email",
      type: "email",
      label: t.contact.form.email,
      autoComplete: "email",
      placeholder: t.contact.form.emailPlaceholder,
    },
    {
      id: "contact-message",
      name: "message",
      type: "textarea",
      label: t.contact.form.message,
      placeholder: t.contact.form.messagePlaceholder,
    },
  ];

  return (
    <Card elevated className="h-full p-5 sm:p-6 lg:p-8 bg-surface-elevated/75 border-brand/20">
      <div className="flex flex-col gap-5">
        <div>
          <span className="block text-brand text-base font-semibold tracking-wider mb-1">{t.contact.form.eyebrow}</span>
          <p className="text-secondary text-base leading-relaxed">{t.contact.form.label}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map((field) => renderField(field))}
          </div>

          {status === "success" && (
            <p
              className="rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-3 py-2 text-base font-semibold text-emerald-300"
              role="status"
            >
              {t.contact.form.success}
            </p>
          )}
          {status === "error" && (
            <p
              className="rounded-xl border border-red-400/40 bg-red-400/10 px-3 py-2 text-base font-semibold text-red-300"
              role="alert"
            >
              {t.contact.form.error}
            </p>
          )}

          <Button
            type="submit"
            disabled={status === "sending"}
            className="w-full"
            icon={Send}
            aria-label={t.contact.form.sendAria}
          >
            {status === "sending" ? t.contact.form.sending : t.contact.form.submit}
          </Button>
        </form>
      </div>
    </Card>
  );
}
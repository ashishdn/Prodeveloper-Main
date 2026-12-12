"use client";

import Image from "next/image";
import Link from "next/link";
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { sendContactMessage } from "@/app/actions/contact";
import { ButtonIcon } from "@/components/ButtonIcon";
import { trackSpotlight } from "@/components/Spotlight";
import branding from "@/data/branding.json";
import { budgetOptions, contactDetails, projectTypes } from "@/data/contact";
import { scrollToTarget } from "@/lib/smooth-scroll";
import { Icon, icons } from "./icons";
import {
  CONTACT_FIELDS,
  CONTACT_LIMITS,
  CONTACT_SEND_ERROR,
  readContactValues,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactFormState,
} from "./validation";

const IDLE: ContactFormState = { status: "idle" };

/**
 * Calls the Server Action. A network failure or a stale deployment (the
 * action can no longer be found) shows the same friendly message instead of
 * breaking the page.
 */
async function submitContact(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  try {
    return await sendContactMessage(IDLE, formData);
  } catch {
    return { status: "error", message: CONTACT_SEND_ERROR };
  }
}

const fieldId = (field: ContactField) => `contact-${field}`;
const errorId = (field: ContactField) => `contact-${field}-error`;
const formatCount = (value: number) => value.toLocaleString("en-US");

function firstInvalid(errors: ContactErrors) {
  return CONTACT_FIELDS.find((field) => errors[field]);
}

/** Focuses a field, gliding the page to it first when it is not fully on screen. */
function focusField(form: HTMLFormElement, field: ContactField) {
  const control =
    form.querySelector<HTMLElement>(`[name="${field}"]:checked`) ??
    form.querySelector<HTMLElement>(`[name="${field}"]`);
  if (!control) return;
  const block = control.closest<HTMLElement>("[data-field]") ?? control;
  const box = block.getBoundingClientRect();
  if (box.top < 96 || box.bottom > window.innerHeight - 16) {
    scrollToTarget(block, { offset: -24 });
  }
  control.focus({ preventScroll: true });
}

/**
 * Focuses an element once React has committed and the browser has styled it
 * (a field that was inert a moment ago), trying again for a few frames.
 */
function focusOnceVisible(element: HTMLElement | null | undefined, tries = 6) {
  if (!element) return;
  requestAnimationFrame(() => {
    element.focus({ preventScroll: true });
    if (document.activeElement !== element && tries > 1) focusOnceVisible(element, tries - 1);
  });
}

function FieldError({ field, message }: { field: ContactField; message?: string }) {
  if (!message) return null;
  return (
    <p id={errorId(field)} className="pd-contact__error">
      <Icon>{icons.alert}</Icon>
      <span>{message}</span>
    </p>
  );
}

function Optional() {
  return <span className="pd-contact__optional">Optional</span>;
}

function Label({ field, children }: { field: ContactField; children: ReactNode }) {
  return (
    <label className="pd-contact__label" htmlFor={fieldId(field)}>
      {children}
    </label>
  );
}

/**
 * The contact form card: name, email, project type chips, optional budget,
 * message (with a character counter) and a hidden honeypot. Fields are
 * checked in the browser for instant feedback and again by the Server
 * Action. A sent message swaps the form for a thank-you panel in the same
 * box, so nothing below the card moves.
 */
export default function ContactForm() {
  const [state, dispatch, pending] = useActionState(submitContact, IDLE);
  // Problems found in the browser on the last submit attempt.
  const [checked, setChecked] = useState<ContactErrors>({});
  // Fields edited since that attempt: their messages are hidden again.
  const [edited, setEdited] = useState<ReadonlySet<ContactField>>(() => new Set());
  const [messageLength, setMessageLength] = useState(0);
  // The success result the visitor closed with "Send another message".
  const [closed, setClosed] = useState<ContactFormState | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  const sent = state.status === "success" && state !== closed;
  const errors: ContactErrors = {
    ...(state.status === "invalid" && !pending ? state.errors : {}),
    ...checked,
  };
  const errorFor = (field: ContactField) => (edited.has(field) ? undefined : errors[field]);
  const describedBy = (field: ContactField, ...extra: string[]) =>
    [errorFor(field) ? errorId(field) : "", ...extra].filter(Boolean).join(" ") || undefined;

  const counterLevel =
    messageLength >= CONTACT_LIMITS.message
      ? "max"
      : messageLength >= CONTACT_LIMITS.message * 0.9
        ? "high"
        : undefined;

  // Once the server answers: the thank-you heading takes focus, or (if the
  // server found a problem the browser check missed) the first bad field.
  useEffect(() => {
    if (state.status === "success") {
      doneRef.current?.focus({ preventScroll: true });
    } else if (state.status === "invalid" && formRef.current) {
      const field = firstInvalid(state.errors);
      if (field) focusField(formRef.current, field);
    }
  }, [state]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Sent by hand (not through the form action) so React does not reset the
    // fields: after an error the visitor keeps everything they typed.
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const found = validateContact(readContactValues(formData));
    // Commit the messages first so the focused field already describes its error.
    flushSync(() => {
      setChecked(found);
      setEdited(new Set());
    });
    const invalid = firstInvalid(found);
    if (invalid) {
      focusField(form, invalid);
      return;
    }
    startTransition(() => dispatch(formData));
  }

  function handleChange(event: FormEvent<HTMLFormElement>) {
    const target = event.target;
    if (
      !(
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      )
    )
      return;
    const field = target.name as ContactField;
    if (field === "message") setMessageLength(target.value.length);
    if (errors[field] && !edited.has(field)) {
      setEdited((previous) => new Set(previous).add(field));
    }
  }

  function startOver() {
    const form = formRef.current;
    form?.reset();
    setClosed(state);
    setChecked({});
    setEdited(new Set());
    setMessageLength(0);
    focusOnceVisible(form?.querySelector<HTMLInputElement>('[name="name"]'));
  }

  return (
    <div className="pd-contact__card" data-spotlight onPointerMove={trackSpotlight}>
      <span className="pd-contact__card-edge" aria-hidden="true" />
      <div className="pd-contact__stage">
        <form
          ref={formRef}
          className="pd-contact__form"
          action={dispatch}
          onSubmit={handleSubmit}
          onChange={handleChange}
          noValidate
          inert={sent}
          aria-busy={pending || undefined}
          aria-labelledby="contact-form-title"
        >
          <div className="pd-contact__card-head">
            <span className="pd-contact__avatar">
              <span className="pd-contact__avatar-photo">
                <Image
                  src={branding.portrait}
                  alt="Nizam Uddin"
                  width={136}
                  height={136}
                  sizes="68px"
                />
              </span>
            </span>
            <div className="pd-contact__card-copy">
              <h3 id="contact-form-title" className="pd-contact__card-title">
                Tell me about your project
              </h3>
              <p className="pd-contact__card-text">
                Share a few details and I&apos;ll reply by email.
              </p>
            </div>
          </div>

          <div className="pd-contact__row">
            <div className="pd-contact__field" data-field="name">
              <Label field="name">Name</Label>
              <div className="pd-contact__control pd-contact__control--icon">
                <Icon className="pd-contact__control-icon">{icons.user}</Icon>
                <input
                  id={fieldId("name")}
                  className="pd-contact__input"
                  type="text"
                  name="name"
                  autoComplete="name"
                  autoCapitalize="words"
                  maxLength={CONTACT_LIMITS.name}
                  placeholder="Your name"
                  required
                  aria-invalid={errorFor("name") ? true : undefined}
                  aria-describedby={describedBy("name")}
                />
              </div>
              <FieldError field="name" message={errorFor("name")} />
            </div>

            <div className="pd-contact__field" data-field="email">
              <Label field="email">Email</Label>
              <div className="pd-contact__control pd-contact__control--icon">
                <Icon className="pd-contact__control-icon">{icons.mail}</Icon>
                <input
                  id={fieldId("email")}
                  className="pd-contact__input"
                  type="email"
                  name="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  maxLength={CONTACT_LIMITS.email}
                  placeholder="you@company.com"
                  required
                  aria-invalid={errorFor("email") ? true : undefined}
                  aria-describedby={describedBy("email")}
                />
              </div>
              <FieldError field="email" message={errorFor("email")} />
            </div>
          </div>

          <fieldset
            className="pd-contact__field pd-contact__group"
            data-field="projectType"
            aria-describedby={describedBy("projectType")}
          >
            <legend className="pd-contact__label">
              Project type <Optional />
            </legend>
            <div className="pd-contact__chips">
              {projectTypes.map((type) => (
                <label key={type} className="pd-contact__chip">
                  <input
                    className="pd-contact__chip-input"
                    type="radio"
                    name="projectType"
                    value={type}
                  />
                  <span className="pd-contact__chip-ui">
                    <span className="pd-contact__chip-dot" aria-hidden="true">
                      <Icon>{icons.check}</Icon>
                    </span>
                    {type}
                  </span>
                </label>
              ))}
            </div>
            <FieldError field="projectType" message={errorFor("projectType")} />
          </fieldset>

          <div className="pd-contact__field" data-field="budget">
            <Label field="budget">
              Budget <Optional />
            </Label>
            <div className="pd-contact__control pd-contact__control--icon">
              <Icon className="pd-contact__control-icon">{icons.wallet}</Icon>
              <select
                id={fieldId("budget")}
                className="pd-contact__input pd-contact__select"
                name="budget"
                defaultValue=""
                autoComplete="off"
                aria-invalid={errorFor("budget") ? true : undefined}
                aria-describedby={describedBy("budget")}
              >
                <option value="">Select a range</option>
                {budgetOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <Icon className="pd-contact__chevron">{icons.chevronDown}</Icon>
            </div>
            <FieldError field="budget" message={errorFor("budget")} />
          </div>

          <div className="pd-contact__field" data-field="message">
            <Label field="message">Project details</Label>
            <textarea
              id={fieldId("message")}
              className="pd-contact__input pd-contact__textarea"
              name="message"
              rows={5}
              maxLength={CONTACT_LIMITS.message}
              placeholder="What are you building? Share your goals, your current website (if you have one) and any deadline."
              required
              aria-invalid={errorFor("message") ? true : undefined}
              aria-describedby={describedBy("message", "contact-message-limit")}
            />
            <div className="pd-contact__meta">
              <FieldError field="message" message={errorFor("message")} />
              <span id="contact-message-limit" className="sr-only">
                {`Up to ${formatCount(CONTACT_LIMITS.message)} characters.`}
              </span>
              <span className="pd-contact__count" data-level={counterLevel} aria-hidden="true">
                {formatCount(messageLength)} / {formatCount(CONTACT_LIMITS.message)}
              </span>
            </div>
          </div>

          {/* Honeypot: hidden from people and screen readers, filled in by bots. */}
          <div className="pd-contact__trap" aria-hidden="true">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          {state.status === "error" && !pending && (
            <div className="pd-contact__alert" role="alert">
              <Icon>{icons.alert}</Icon>
              <p>
                {state.message}
                {contactDetails.email && (
                  <>
                    {" "}
                    You can also email me at{" "}
                    <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>.
                  </>
                )}
              </p>
            </div>
          )}

          <div className="pd-contact__actions">
            <button
              type="submit"
              className="pd-btn pd-contact__submit"
              aria-disabled={pending || undefined}
            >
              <span className="pd-contact__submit-label">
                <span data-off={pending || undefined}>Send message</span>
                <span data-off={!pending || undefined}>Sending...</span>
              </span>
              {pending ? (
                <span className="pd-btn__icon" aria-hidden="true">
                  <span className="pd-contact__spinner" />
                </span>
              ) : (
                <ButtonIcon />
              )}
            </button>
            <p className="pd-contact__privacy">
              <Icon>{icons.lock}</Icon>
              <span>
                By sending, you agree to the{" "}
                <Link href="/privacy-policy/">privacy policy</Link>.
              </span>
            </p>
          </div>
          <p className="sr-only" role="status">
            {pending ? "Sending your message..." : ""}
          </p>
        </form>

        {state.status === "success" && sent && (
          <div className="pd-contact__done">
            <span className="pd-contact__done-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" focusable="false">
                <path pathLength={1} d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <h3 ref={doneRef} tabIndex={-1} className="pd-contact__done-title">
              {state.firstName ? `Thank you, ${state.firstName}!` : "Thank you!"}
            </h3>
            <p className="pd-contact__done-text">
              Your message is on its way. I&apos;ll read it and get back to you
              by email with the next steps.
            </p>
            <button
              type="button"
              className="pd-btn pd-btn--light pd-btn--sm pd-contact__again"
              onClick={startOver}
            >
              <span>Send another message</span>
              <ButtonIcon />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

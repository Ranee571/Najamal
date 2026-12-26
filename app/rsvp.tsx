"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { events } from "@/lib/wedding";
import { saveReply } from "./actions";

export default function Rsvp() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [attendance, setAttendance] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (attendance && !dialog.current?.open) dialog.current?.showModal();
  }, [attendance]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      const message = await saveReply(data);
      if (message) {
        setError(message);
      } else {
        setSaved(true);
        dialog.current?.focus();
      }
    } catch {
      setError("We couldn’t confirm your reply. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  function open(mode: "yes" | "blessing") {
    setAttendance(mode);
    setError("");
    setSaved(false);
  }

  return (
    <>
      <section className="reply">
        <figure className="reveal"></figure>
        <h2 className="reveal">RSVP</h2>
        <p className="lead reveal">Please let us know if you can join us so we can plan a warm welcome.</p>
        <button
          type="button"
          className="cta reveal live-only"
          data-dialog="attendance"
          onClick={() => open("yes")}
        >
          Submit RSVP
        </button>
      </section>
      <section className="attire paper">
        <h2 className="reveal">Dress Code</h2>
        <p className="lead reveal">Come as you are.</p>
        <div className="ornament reveal" aria-hidden="true">
          <span>✷</span>
        </div>
        <p className="reveal">
          There is no dress code for our celebration.
          <br />
          Your presence and prayers are the greatest gift.
        </p>
        <div className="notes">
          <p className="reveal">
            <svg className="icon" viewBox="0 0 24 24">
              <path d="m8 3-6 4 3 5 2-1v10h10V11l2 1 3-5-6-4a4 4 0 0 1-8 0Z" />
            </svg>
            Dress comfortably
          </p>
          <p className="reveal">
            <svg className="icon" viewBox="0 0 24 24">
              <path d="M10 2q0 10-8 10 8 0 8 10 0-10 8-10-8 0-8-10ZM19 2v6m-3-3h6m-3 11v6m-3-3h6" />
            </svg>
            Celebrate joyfully
          </p>
          <p className="reveal">
            <svg className="icon" viewBox="0 0 24 24">
              <path d="M12 21C7 16 2 13 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 5-5 8-10 13Z" />
            </svg>
            Be with us
          </p>
        </div>
      </section>
      <section className="bless">
        <h2 className="reveal">Leave a Message for the Couple</h2>
        <div className="ornament reveal" aria-hidden="true">
          <span>✷</span>
        </div>
        <p className="reveal">
          If you can’t join us in person, we would still love to hear from you. Leave a note or a prayer for
          our journey together.
        </p>
        <button
          type="button"
          className="cta reveal live-only"
          data-dialog="blessing"
          onClick={() => open("blessing")}
        >
          Send Your Blessings
        </button>
      </section>
      <dialog
        id="note"
        ref={dialog}
        aria-labelledby="note-title"
        onCancel={(e) => {
          if (pending) e.preventDefault();
        }}
        onClose={() => {
          setAttendance("");
          dialog.current?.querySelector("form")?.reset();
        }}
      >
        <button
          className="close"
          type="button"
          aria-label="Close"
          disabled={pending}
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        {saved ? (
          <div role="status">
            <h3 id="note-title">Thank you</h3>
            <p>Your reply has been saved for the couple.</p>
          </div>
        ) : (
          <form onSubmit={submit} onChange={() => setError("")}>
            <h3 id="note-title">{attendance === "blessing" ? "Send Your Blessings" : "RSVP"}</h3>
            <label>
              Your name
              <input name="name" autoComplete="name" required maxLength={100} disabled={pending} />
            </label>
            {attendance === "blessing" ? (
              <input type="hidden" name="attendance" value="blessing" />
            ) : (
              <label id="attending">
                Will you be joining us?
                <select
                  name="attendance"
                  value={attendance}
                  onChange={(e) => setAttendance(e.target.value)}
                  disabled={pending}
                >
                  <option value="yes">Yes, in sha Allah</option>
                  <option value="no">Unable to attend</option>
                </select>
              </label>
            )}
            {attendance === "yes" && (
              <>
                <fieldset disabled={pending}>
                  <legend>Which celebrations will you attend?</legend>
                  {events.map((event) => (
                    <label key={event.id}>
                      <input type="checkbox" name="events" value={event.id} />
                      {event.name}
                    </label>
                  ))}
                </fieldset>
                <label>
                  Guests, including you
                  <input
                    type="number"
                    name="partySize"
                    defaultValue={1}
                    min={1}
                    max={100}
                    required
                    disabled={pending}
                  />
                </label>
              </>
            )}
            <label>
              Message
              <textarea
                name="blessing"
                rows={3}
                maxLength={1000}
                required={attendance === "blessing"}
                disabled={pending}
              />
            </label>
            {error && <small role="alert">{error}</small>}
            <button type="submit" className="cta" disabled={pending}>
              {pending ? "Saving…" : attendance === "blessing" ? "Send Your Blessings" : "Submit RSVP"}
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}

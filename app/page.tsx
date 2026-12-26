import { existsSync } from "node:fs";
import { join } from "node:path";
import { bride, groom, events, formatIST, nikah, reception } from "@/lib/wedding";
import { Entrance, Countdown } from "./invitation";
import Rsvp from "./rsvp";
import Symbols from "./symbols";

function Family({ person }: { person: typeof bride }) {
  const isBride = person === bride;
  return (
    <article className="family reveal">
      <svg className="arch" aria-hidden="true">
        <use href="#family-frame" />
      </svg>
      <div className="kin">
        <span className="label">The {isBride ? "Bride" : "Groom"}</span>
        <h3>{person.name}</h3>
        <i />
        <em>{isBride ? "Daughter" : "Son"} of</em>
        <p>
          {person.father}
          <br />
          <b>&amp;</b> {person.mother}
        </p>
        <i />
        <em>{isBride ? "Sisters" : "Sister & brother-in-law"}</em>
        <p>{person.siblings}</p>
      </div>
    </article>
  );
}

function Venue({ event, title }: { event: typeof nikah; title: string }) {
  const [name, town] = event.venue.split(", ");
  const directions =
    event.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(event.venue + ", Kerala");
  return (
    <article className="place reveal" style={{ backgroundImage: `url(/invitation/${event.id}-venue.webp)` }}>
      <div className="plate">
        <h3>{title}</h3>
        <div className="rule" aria-hidden="true">
          ◆
        </div>
        <strong>{name}</strong>
        <p>{town}, Kerala</p>
        <a className="cta" href={directions} target="_blank" rel="noopener noreferrer">
          <svg className="icon">
            <use href="#location" />
          </svg>{" "}
          Get Directions <span>⟶</span>
        </a>
      </div>
    </article>
  );
}

function Contact({ person }: { person: typeof bride }) {
  return (
    <article className="contact reveal">
      <p className="label">{person === bride ? "Bride" : "Groom"}’s Father</p>
      <h3>{person.father}</h3>
      <p>{person.family}</p>
      {person.assistancePhone && (
        <a href={`tel:${person.assistancePhone}`}>
          <svg className="icon">
            <use href="#call" />
          </svg>
          {person.assistancePhone}
        </a>
      )}
    </article>
  );
}

export default function Page() {
  const hasMusic = existsSync(join(process.cwd(), "public/music.mp3"));
  return (
    <>
      <Symbols />
      <Entrance hasMusic={hasMusic}>
        <section className="court" aria-label="Wedding invitation" tabIndex={-1}>
          <div className="sky"></div>
          <div className="pair"></div>
          <div className="lamp"></div>
          <div className="lamp right"></div>
          <div className="column"></div>
          <div className="column right"></div>
          <div className="vows">
            <p className="invocation" lang="ar">
              بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </p>
            <p className="announce">
              With the blessings of Allah and the love of our families, we invite you to celebrate our
              marriage.
            </p>
            <h1 className="names">
              <span className="first">{bride.name}</span> <span className="amp">&amp;</span>{" "}
              <span className="last">{groom.name}</span>
            </h1>
          </div>
        </section>
        <section className="paper families">
          <h2 className="reveal">Meet the Bride &amp; Groom</h2>
          <p className="lead reveal">Two families, one beautiful beginning.</p>
          <div className="ornament reveal" aria-hidden="true">
            <span>✷</span>
          </div>
          <div className="duo">
            <Family person={bride} />
            <div className="ornament reveal" aria-hidden="true">
              <span>✷</span>
            </div>
            <Family person={groom} />
          </div>
        </section>
        <section className="paper festivities">
          <div className="runway">
            <div className="stage">
              <h2 className="reveal">The Wedding Celebrations</h2>
              <p className="lead reveal">Three celebrations, one joyful beginning.</p>
              <div className="ornament reveal" aria-hidden="true">
                <span>✷</span>
              </div>
              <div
                className="rail"
                role="region"
                tabIndex={0}
                aria-label="Celebrations. Scroll or use the left and right arrows for the next event."
              >
                {events.map((event, index) => (
                  <article className="event reveal" key={event.id}>
                    <div className="crest" style={{ backgroundImage: `url(/invitation/${event.id}.webp)` }} />
                    <h3>
                      <span>0{index + 1} · </span>
                      {event.name}
                    </h3>
                    <div className="rule" aria-hidden="true">
                      ◆
                    </div>
                    <p>
                      <span className="small">Date:</span>
                      {formatIST(event.start, { dateStyle: "long" })}
                    </p>
                    <p>
                      <span className="small">Time:</span>
                      {formatIST(event.start, { timeStyle: "short" }).toUpperCase()}
                      {event.onwards && " onwards"}
                    </p>
                    <p>
                      <span className="small">Venue:</span>
                      {event.venue}
                    </p>
                    {event.id === "mylanchi" && event.mapUrl && (
                      <a href={event.mapUrl} target="_blank" rel="noopener noreferrer">
                        Get Directions ⟶
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
          <div className="closing">
            <span className="reveal" aria-hidden="true">
              ☾
            </span>
            <h3 className="reveal">Three celebrations, one beautiful beginning.</h3>
            <p className="reveal">We look forward to sharing these precious moments with you.</p>
            <div className="ornament reveal" aria-hidden="true">
              <span>✷</span>
            </div>
          </div>
        </section>
        <div className="night">
          <section>
            <p className="label reveal">Find your way to us</p>
            <h2 className="reveal">Venues &amp; Directions</h2>
            <div className="ornament reveal" aria-hidden="true">
              <span>✷</span>
            </div>
            <div className="places">
              <Venue event={nikah} title="Nikah Venue" />
              <Venue event={reception} title="Reception Venue" />
            </div>
          </section>
          <section className="count">
            <h2 className="reveal">Counting Down to the Sacred Union</h2>
            <p className="lead reveal">
              Every day brings us closer to a lifetime of laughter, love and blessings, in sha Allah.
            </p>
            <Countdown />
          </section>
        </div>
        <Rsvp />
        <section className="assistance paper">
          <h2 className="reveal">If in Need of Assistance</h2>
          <p className="lead reveal">
            If you have questions or need help with your visit, please reach out to:
          </p>
          <div className="ornament reveal" aria-hidden="true">
            <span>✷</span>
          </div>
          <div className="contacts">
            <Contact person={bride} />
            <div className="ornament reveal" aria-hidden="true">
              <span>✷</span>
            </div>
            <Contact person={groom} />
          </div>
        </section>
        <footer aria-label="A closing prayer">
          <p className="reveal">
            As we begin this life together, we ask Allah to fill our home with kindness, bless our marriage
            and keep us together in this world and the Hereafter. Ameen.
          </p>
          <p className="reveal" lang="ar">
            فِي الدُّنْيَا وَالْآخِرَةِ
          </p>
        </footer>
      </Entrance>
    </>
  );
}

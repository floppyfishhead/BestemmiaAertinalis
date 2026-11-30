import React from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import { biography, lineup, shows } from "./band.js";

const name = "Bestemmia Aeternalis";
const routes = [
  { id: "home", label: "Home", href: "#/" },
  { id: "events", label: "Upcoming Shows", href: "#/events" },
  { id: "about", label: "About the Band", href: "#/about" },
];
const currentPage = () =>
  routes.find(({ href }) => href === location.hash) ?? routes[0];

function App() {
  const [page, setPage] = React.useState(currentPage);
  const main = React.useRef(null);

  React.useEffect(() => {
    function navigate() {
      const next = currentPage();
      setPage(next);
      main.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  React.useEffect(() => {
    document.title =
      page.id === "home" ? name + " | Death Metal" : page.label + " | " + name;
  }, [page]);

  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="site-header">
        <div className="container-xl d-flex justify-content-between align-items-center flex-wrap gap-3">
          <a className="brand" href="#/">
            {name}
          </a>
          <nav
            aria-label="Main navigation"
            className="d-flex flex-wrap gap-3 gap-md-4"
          >
            {routes.map((route) => (
              <a
                key={route.id}
                href={route.href}
                aria-current={page.id === route.id ? "page" : undefined}
              >
                {route.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" ref={main} tabIndex={-1}>
        {page.id === "home" ? (
          <Home />
        ) : page.id === "events" ? (
          <Events />
        ) : (
          <About />
        )}
      </main>
      <footer className="site-footer">
        <div className="container-xl d-flex flex-wrap justify-content-between gap-2">
          <span>{name}</span>
          <span>Death Metal</span>
        </div>
      </footer>
    </>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="container-xl hero-content">
          <p className="eyebrow">Death Metal</p>
          <h1>
            Bestemmia<span>Aeternalis</span>
          </h1>
          <div className="d-flex gap-3 flex-wrap hero-actions">
            <a className="btn btn-blood" href="#/events">
              Upcoming Shows
            </a>
            <a className="btn btn-ash" href="#/about">
              About the Band
            </a>
          </div>
        </div>
      </section>
      <section className="home-shows">
        <div className="container-xl d-flex flex-wrap justify-content-between align-items-end gap-3">
          <div>
            <h2>Upcoming Shows</h2>
            <p className="mb-0">
              {upcomingShows().length
                ? "See where Bestemmia Aeternalis plays next."
                : "New dates will be posted here as they’re announced."}
            </p>
          </div>
          <a className="text-link" href="#/events">
            View show calendar
          </a>
        </div>
      </section>
    </>
  );
}

function upcomingShows() {
  const now = new Date();
  const localDay = new Date(now.getTime() - now.getTimezoneOffset() * 60_000)
    .toISOString()
    .slice(0, 10);
  return shows
    .filter((show) => show.date >= localDay)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function Events() {
  const upcoming = upcomingShows();
  return (
    <Interior heading="Upcoming Shows">
      {upcoming.length ? (
        <ul className="list-unstyled mb-0">
          {upcoming.map((show) => (
            <li
              className="show-row"
              key={show.date + show.venue + show.location}
            >
              <time dateTime={show.date}>
                {new Date(show.date + "T12:00:00").toLocaleDateString(
                  undefined,
                  { dateStyle: "long" },
                )}
              </time>
              <div>
                <strong>{show.venue}</strong>
                <div>{show.location}</div>
              </div>
              {show.tickets && (
                <a className="btn btn-blood" href={show.tickets}>
                  Tickets
                </a>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="panel">
          <h2>Dates to be announced</h2>
          <p>Check back for confirmed dates, venues, and ticket links.</p>
        </div>
      )}
    </Interior>
  );
}

function About() {
  return (
    <Interior heading="About the Band">
      <div className="panel">
        <h2>{name}</h2>
        <p className="about-copy">
          {biography || "The story behind Bestemmia Aeternalis is coming soon."}
        </p>
      </div>
      <div className="panel mt-3">
        <h2>Lineup</h2>
        {lineup.length ? (
          <ul className="list-unstyled mb-0">
            {lineup.map((member) => (
              <li key={member.name + member.role}>
                <strong>{member.name}</strong> · {member.role}
              </li>
            ))}
          </ul>
        ) : (
          <p>Band member profiles are coming soon.</p>
        )}
      </div>
    </Interior>
  );
}

function Interior({ heading, children }) {
  return (
    <section className="interior">
      <div className="container-xl">
        <h1>{heading}</h1>
        <div className="interior-content">{children}</div>
      </div>
    </section>
  );
}

createRoot(document.getElementById("root")).render(<App />);

import { useState } from "react";

// A fixed week gives visitors the same sample slots in every local time zone.
const cities = {
  Cairo: "Africa/Cairo",
  London: "Europe/London",
  "New York": "America/New_York",
};
type City = keyof typeof cities;
const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const slots = [13, 14, 16, 13, 15];

export function Booking() {
  const [city, setCity] = useState<City>("Cairo");
  const [day, setDay] = useState(2);
  const event = new Date(Date.UTC(2026, 5, 8 + day, slots[day]));
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: cities[city],
    hour: "2-digit",
    minute: "2-digit",
  }).format(event);
  return (
    <div className="paper calendar">
      <div className="paper-top">
        <span>June 2026</span>
        <label data-needs-js>
          <span className="sr-only">Time zone</span>
          <select
            value={city}
            onChange={(event) => setCity(event.target.value as City)}
          >
            {Object.keys(cities).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>
      <div
        className="week"
        role="group"
        aria-label="Choose a sample day"
        data-needs-js
      >
        {days.map((name, i) => (
          <button onClick={() => setDay(i)} key={name} aria-pressed={day === i}>
            {name}
            <b>{8 + i}</b>
          </button>
        ))}
      </div>
      <div className="appointment" aria-live="polite" aria-atomic="true">
        <span>30 min call</span>
        <strong key={city + day}>
          {time}
          <span className="sr-only">
            {" "}
            {city} on {days[day]} {8 + day} June
          </span>
        </strong>
      </div>
    </div>
  );
}

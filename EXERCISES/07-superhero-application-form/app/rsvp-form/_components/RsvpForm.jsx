"use client";

import "./rsvp-form.css";
import { useState } from "react";

export default function RsvpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [numOfAttendees, setNumOfAttendees] = useState(null);
  const [dietaryPref, setDietaryPref] = useState("");
  const [additionalGuests, setAdditionalGuests] = useState(false);
  const [submit, setSubmit] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmit(true);
  }

  return (
    <form className="container" onSubmit={handleSubmit}>
      <h1>Event RSVP Form</h1>
      <label htmlFor="name">Name</label>
      <input
        type="text"
        name="name"
        id="name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Sam Skywalker"
      />
      <label htmlFor="email">Email</label>
      <input
        type="email"
        name="email"
        id="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="sam@example.com"
      />
      <label htmlFor="numOfAttendees">Number of Attendees</label>
      <input
        type="number"
        name="numOfAttendees"
        id="numOfAttendees"
        required
        min="1"
        value={numOfAttendees}
        onChange={(e) => setNumOfAttendees(e.target.value)}
        placeholder="1 (At least)"
      />
      <label htmlFor="dietaryPref">Dietary Preferences</label>
      <input
        type="text"
        name="dietaryPref"
        id="dietaryPref"
        value={dietaryPref}
        onChange={(e) => setDietaryPref(e.target.value)}
        placeholder="Veg or Non-Veg or Pescatarian"
      />
      <label htmlFor="additionalGuests" className="guest-checkbox">
        Bringing Additional Guests?
      </label>
      <input
        type="checkbox"
        name="additionalGuests"
        id="additionalGuests"
        value={additionalGuests}
        onChange={() => setAdditionalGuests(!additionalGuests)}
      />
      <button
        type="submit"
        disabled={name === "" || email === "" || numOfAttendees === null}
      >
        Submit RSVP
      </button>
      {submit && (
        <section className="rsvp-confirmation">
          <h3>RSVP Confirmation</h3>
          <div>
            <p>Name: {name}</p>
            <p>Email: {email}</p>
            <p>Number of Attendees: {numOfAttendees}</p>
            <p>
              Dietary Preferences: {dietaryPref === "" ? "None" : dietaryPref}
            </p>
            <p>Additional Guests: {additionalGuests ? "Yes" : "No"}</p>
          </div>
        </section>
      )}
    </form>
  );
}

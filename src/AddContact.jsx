import React, { useState } from "react";

function AddContact({ addContactHandler }) {
  const [contact, setContact] = useState({
    name: "",
    email: "",
  });

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;
    setContact({
      ...contact,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();
    // Validation check
    if (contact.name === "" || contact.email === "") {
      alert("All fields are mandatory!");
      return;
    }

    // Send data to the parent component (App)
    addContactHandler(contact);
    // Reset the contact state
    setContact({ name: "", email: "" });
  };

  return (
    <div className="ui main">
      <h2>Add Contact</h2>
      <form className="ui form" onSubmit={handleSubmit}>
        <div className="field">
          <label>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={contact.name}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label>Email</label>
          <input
            type="text"
            name="email"
            placeholder="Email"
            value={contact.email}
            onChange={handleChange}
          />
        </div>

        <button className="ui button blue">Add</button>
      </form>
    </div>
  );
}

export default AddContact;

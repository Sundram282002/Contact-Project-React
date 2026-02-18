import React from "react";
import { Link } from "react-router-dom";
import user from "./contact.png";
function ContactCard({ contact, clickHandler }) {
  if (!contact) {
    return <div>No contact data available</div>;
  }

  const { id, name, email } = contact;  // Destructure the contact prop

  return (
    <div className="item">
       <img className="ui avatar image" src={user} alt="User" />
      <div className="content">
        <Link to={'/contact/${id}'}>
        <div className="header">{name}</div>
        <div>{email}</div>
        </Link>
      </div>
      <i
        className="trash alternate outline icon"
        style={{ color: "red", marginTop: "7px", cursor: "pointer" }}
        onClick={() => clickHandler(id)}  // Pass id to the click handler
      ></i>
    </div>
  );
}

export default ContactCard;

import React from "react";
import { Plus } from "lucide-react";
import "./ContactUs.css";

const ContactUs = () => {
  return (
    <div>
      <div className="contactUs-bg"></div>
      <div>
        <p className="contact-title">
          Contact us for the service you want to use
        </p>
      </div>

      <div className="contact-ellipse1"></div>
      <div className="contact-ellipse2"></div>

      <Plus color="white" size={46} strokeWidth={2} className="add-4" />

      <div className="contact-btn">
        <span>Contact us</span>
      </div>
    </div>
  );
};

export default ContactUs;

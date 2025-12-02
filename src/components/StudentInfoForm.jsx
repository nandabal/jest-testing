import React, { useState } from "react";

const StudentInfoForm = () => {
  const [inputs, setInputs] = useState({ fullName: "", userEmail: "", userAge: "" });
  const [formErrors, setFormErrors] = useState({});
  const [statusMsg, setStatusMsg] = useState("");

  const validateFields = () => {
    const errs = {};

    if (!inputs.fullName.trim()) {
      errs.fullName = "Full name is required";
    }

    if (!inputs.userEmail) {
      errs.userEmail = "Email cannot be empty";
    } else if (!/\S+@\S+\.\S+/.test(inputs.userEmail)) {
      errs.userEmail = "Please provide a valid email";
    }

    if (!inputs.userAge) {
      errs.userAge = "Age is required";
    } else if (isNaN(inputs.userAge) || Number(inputs.userAge) <= 5) {
      errs.userAge = "Age must be more than 5";
    }

    return errs;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const validation = validateFields();

    if (Object.keys(validation).length === 0) {
      setFormErrors({});
      setStatusMsg("Student registered successfully!");
    } else {
      setStatusMsg("");
      setFormErrors(validation);
    }
  };

  return (
    <div>
      <h2>Register Student</h2>

      <form onSubmit={handleFormSubmit}>
        <div>
          <label htmlFor="fullNameInput">Full Name:</label>
          <input
            id="fullNameInput"
            type="text"
            placeholder="Enter full name"
            value={inputs.fullName}
            onChange={(e) =>
              setInputs({ ...inputs, fullName: e.target.value })
            }
          />
          {formErrors.fullName && <p role="alert">{formErrors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="emailInput">Email:</label>
          <input
            id="emailInput"
            type="email"
            placeholder="Enter email address"
            value={inputs.userEmail}
            onChange={(e) =>
              setInputs({ ...inputs, userEmail: e.target.value })
            }
          />
          {formErrors.userEmail && <p role="alert">{formErrors.userEmail}</p>}
        </div>

        <div>
          <label htmlFor="ageInput">Age:</label>
          <input
            id="ageInput"
            type="number"
            placeholder="Enter age"
            value={inputs.userAge}
            onChange={(e) =>
              setInputs({ ...inputs, userAge: e.target.value })
            }
          />
          {formErrors.userAge && <p role="alert">{formErrors.userAge}</p>}
        </div>

        <button type="submit">Add Student</button>
      </form>

      {statusMsg && <p role="status">{statusMsg}</p>}
    </div>
  );
};

export default StudentInfoForm;

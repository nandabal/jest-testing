import { render, screen, fireEvent } from "@testing-library/react";
import StudentInfoForm from "./components/StudentInfoForm";
import "@testing-library/jest-dom";

describe("Student Registration Component", () => {
  test("renders all form fields", () => {
    render(<StudentInfoForm />);
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/age/i)).toBeInTheDocument();
  });

  test("displays validation errors when submitting empty form", () => {
    render(<StudentInfoForm />);

    fireEvent.click(screen.getByText(/add student/i));

    expect(screen.getByText(/full name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/email cannot be empty/i)).toBeInTheDocument();
    expect(screen.getByText(/age is required/i)).toBeInTheDocument();
  });

  test("shows success message when valid information is submitted", () => {
    render(<StudentInfoForm />);

    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: "Alex Morgan" },
    });

    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "alex@example.com" },
    });

    fireEvent.change(screen.getByLabelText(/age/i), {
      target: { value: "12" },
    });

    fireEvent.click(screen.getByText(/add student/i));

    expect(
      screen.getByText(/student registered successfully!/i)
    ).toBeInTheDocument();
  });
});

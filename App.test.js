// app.test.js
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

describe("Email and Password Validation Form", () => {
  test("shows error message for invalid email", () => {
    render(<App />);
    const emailInput = screen.getByLabelText(/email/i);
    fireEvent.change(emailInput, { target: { value: "invalidemail" } });
    const passwordInput = screen.getByLabelText(/password/i);
    fireEvent.change(passwordInput, { target: { value: "password123" } });

    fireEvent.blur(emailInput);
    expect(screen.getByText(/invalid email address/i)).toBeInTheDocument();
  });

  test("disables submit button if form is invalid", () => {
    render(<App />);
    const submitButton = screen.getByRole("button", { name: /submit/i });
    expect(submitButton).toBeDisabled();
  });

  test("enables submit button when form is valid", () => {
    render(<App />);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const submitButton = screen.getByRole("button", { name: /submit/i });

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "password123" } });

    expect(submitButton).not.toBeDisabled();
  });
});

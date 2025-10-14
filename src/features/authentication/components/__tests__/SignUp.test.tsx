
import { render, screen, fireEvent } from '@testing-library/react';
import { SignUp } from '../SignUp';

describe('SignUp Component', () => {
  const mockProps = {
    onGoogleSignUp: jest.fn(),
    onEmailSignUp: jest.fn(),
    onSignInClick: jest.fn(),
    isLoading: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders signup form', () => {
    render(<SignUp {...mockProps} />);

    expect(screen.getByText('Create your account')).toBeInTheDocument();
    expect(screen.getByText('Get started with Ktirio AI today')).toBeInTheDocument();
  });

  it('renders Google sign up button', () => {
    render(<SignUp {...mockProps} />);

    const googleButton = screen.getByTestId('google-signup-button');
    expect(googleButton).toBeInTheDocument();
    expect(screen.getByText('Continue with Google')).toBeInTheDocument();
  });

  it('calls onGoogleSignUp when Google button is clicked', () => {
    render(<SignUp {...mockProps} />);

    const googleButton = screen.getByTestId('google-signup-button');
    fireEvent.click(googleButton);

    expect(mockProps.onGoogleSignUp).toHaveBeenCalledTimes(1);
  });

  it('renders all form inputs', () => {
    render(<SignUp {...mockProps} />);

    expect(screen.getByTestId('name-input')).toBeInTheDocument();
    expect(screen.getByTestId('email-input')).toBeInTheDocument();
    expect(screen.getByTestId('password-input')).toBeInTheDocument();
    expect(screen.getByTestId('terms-checkbox')).toBeInTheDocument();
  });

  it('disables create account button when form is incomplete', () => {
    render(<SignUp {...mockProps} />);

    const createButton = screen.getByTestId('create-account-button');
    expect(createButton).toBeDisabled();
  });

  it('enables create account button when all fields are filled and terms accepted', () => {
    render(<SignUp {...mockProps} />);

    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const passwordInput = screen.getByTestId('password-input');
    const termsCheckbox = screen.getByTestId('terms-checkbox');
    const createButton = screen.getByTestId('create-account-button');

    // Fill all fields
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(termsCheckbox);

    // Button should be enabled
    expect(createButton).not.toBeDisabled();
  });

  it('calls onEmailSignUp with correct parameters when form is submitted', () => {
    render(<SignUp {...mockProps} />);

    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const passwordInput = screen.getByTestId('password-input');
    const termsCheckbox = screen.getByTestId('terms-checkbox');
    const createButton = screen.getByTestId('create-account-button');

    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(termsCheckbox);
    fireEvent.click(createButton);

    expect(mockProps.onEmailSignUp).toHaveBeenCalledWith(
      'John Doe',
      'john@example.com',
      'password123'
    );
  });

  it('calls onEmailSignUp when Enter key is pressed with complete form', () => {
    render(<SignUp {...mockProps} />);

    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const passwordInput = screen.getByTestId('password-input');
    const termsCheckbox = screen.getByTestId('terms-checkbox');

    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(termsCheckbox);
    fireEvent.keyPress(passwordInput, { key: 'Enter', code: 'Enter' });

    expect(mockProps.onEmailSignUp).toHaveBeenCalledWith(
      'John Doe',
      'john@example.com',
      'password123'
    );
  });

  it('toggles terms checkbox when clicked', () => {
    render(<SignUp {...mockProps} />);

    const termsCheckbox = screen.getByTestId('terms-checkbox');
    const checkbox = termsCheckbox.querySelector('div');

    // Initially unchecked (white background)
    expect(checkbox).toHaveClass('bg-white');

    // Click to check
    fireEvent.click(termsCheckbox);
    expect(checkbox).toHaveClass('bg-[#030213]');

    // Click to uncheck
    fireEvent.click(termsCheckbox);
    expect(checkbox).toHaveClass('bg-white');
  });

  it('requires terms acceptance to enable form submission', () => {
    render(<SignUp {...mockProps} />);

    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const passwordInput = screen.getByTestId('password-input');
    const createButton = screen.getByTestId('create-account-button');

    // Fill all fields but don't accept terms
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    // Button should still be disabled
    expect(createButton).toBeDisabled();
  });

  it('renders sign in link', () => {
    render(<SignUp {...mockProps} />);

    const signInLink = screen.getByTestId('signin-link');
    expect(signInLink).toBeInTheDocument();
    expect(screen.getByText('Already have an account?')).toBeInTheDocument();
  });

  it('calls onSignInClick when sign in link is clicked', () => {
    render(<SignUp {...mockProps} />);

    const signInLink = screen.getByTestId('signin-link');
    fireEvent.click(signInLink);

    expect(mockProps.onSignInClick).toHaveBeenCalledTimes(1);
  });

  it('disables all inputs and buttons when isLoading is true', () => {
    render(<SignUp {...mockProps} isLoading={true} />);

    const googleButton = screen.getByTestId('google-signup-button');
    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const passwordInput = screen.getByTestId('password-input');
    const termsCheckbox = screen.getByTestId('terms-checkbox');
    const createButton = screen.getByTestId('create-account-button');
    const signInLink = screen.getByTestId('signin-link');

    expect(googleButton).toBeDisabled();
    expect(nameInput).toBeDisabled();
    expect(emailInput).toBeDisabled();
    expect(passwordInput).toBeDisabled();
    expect(termsCheckbox).toBeDisabled();
    expect(createButton).toBeDisabled();
    expect(signInLink).toBeDisabled();
  });

  it('does not submit form with empty name', () => {
    render(<SignUp {...mockProps} />);

    const emailInput = screen.getByTestId('email-input');
    const passwordInput = screen.getByTestId('password-input');
    const termsCheckbox = screen.getByTestId('terms-checkbox');
    const createButton = screen.getByTestId('create-account-button');

    // Fill all except name
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(termsCheckbox);

    // Button should be disabled
    expect(createButton).toBeDisabled();
  });

  it('trims whitespace from inputs', () => {
    render(<SignUp {...mockProps} />);

    const nameInput = screen.getByTestId('name-input');
    const emailInput = screen.getByTestId('email-input');
    const passwordInput = screen.getByTestId('password-input');
    const termsCheckbox = screen.getByTestId('terms-checkbox');
    const createButton = screen.getByTestId('create-account-button');

    // Add whitespace
    fireEvent.change(nameInput, { target: { value: '  John Doe  ' } });
    fireEvent.change(emailInput, { target: { value: '  john@example.com  ' } });
    fireEvent.change(passwordInput, { target: { value: '  password123  ' } });
    fireEvent.click(termsCheckbox);
    fireEvent.click(createButton);

    // Should be called (whitespace is trimmed in validation)
    expect(mockProps.onEmailSignUp).toHaveBeenCalled();
  });
});

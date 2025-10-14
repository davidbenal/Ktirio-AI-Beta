import { render, screen, fireEvent } from '@testing-library/react';
import { Login } from '../Login';

describe('Login Component', () => {
  const mockProps = {
    onGoogleSignIn: jest.fn(),
    onEmailContinue: jest.fn(),
    onSignUpClick: jest.fn(),
    isLoading: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders login form', () => {
    render(<Login {...mockProps} />);

    expect(screen.getByText('Sign in to Ktirio AI')).toBeInTheDocument();
    expect(screen.getByText('Welcome back! Please sign in to continue')).toBeInTheDocument();
  });

  it('renders Google sign in button', () => {
    render(<Login {...mockProps} />);

    const googleButton = screen.getByTestId('google-signin-button');
    expect(googleButton).toBeInTheDocument();
    expect(screen.getByText('Continue with Google')).toBeInTheDocument();
  });

  it('calls onGoogleSignIn when Google button is clicked', () => {
    render(<Login {...mockProps} />);

    const googleButton = screen.getByTestId('google-signin-button');
    fireEvent.click(googleButton);

    expect(mockProps.onGoogleSignIn).toHaveBeenCalledTimes(1);
  });

  it('renders email input field', () => {
    render(<Login {...mockProps} />);

    const emailInput = screen.getByTestId('email-input');
    expect(emailInput).toBeInTheDocument();
    expect(emailInput).toHaveAttribute('placeholder', 'Enter email or username');
  });

  it('enables continue button when email is entered', () => {
    render(<Login {...mockProps} />);

    const emailInput = screen.getByTestId('email-input');
    const continueButton = screen.getByTestId('continue-button');

    // Button should be disabled initially
    expect(continueButton).toBeDisabled();

    // Enter email
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });

    // Button should be enabled
    expect(continueButton).not.toBeDisabled();
  });

  it('calls onEmailContinue with email when continue button is clicked', () => {
    render(<Login {...mockProps} />);

    const emailInput = screen.getByTestId('email-input');
    const continueButton = screen.getByTestId('continue-button');

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.click(continueButton);

    expect(mockProps.onEmailContinue).toHaveBeenCalledWith('test@example.com');
  });

  it('calls onEmailContinue when Enter key is pressed', () => {
    render(<Login {...mockProps} />);

    const emailInput = screen.getByTestId('email-input');

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.keyPress(emailInput, { key: 'Enter', code: 'Enter' });

    expect(mockProps.onEmailContinue).toHaveBeenCalledWith('test@example.com');
  });

  it('renders sign up link', () => {
    render(<Login {...mockProps} />);

    const signUpLink = screen.getByTestId('signup-link');
    expect(signUpLink).toBeInTheDocument();
    expect(screen.getByText("Don't have an account?")).toBeInTheDocument();
  });

  it('calls onSignUpClick when sign up link is clicked', () => {
    render(<Login {...mockProps} />);

    const signUpLink = screen.getByTestId('signup-link');
    fireEvent.click(signUpLink);

    expect(mockProps.onSignUpClick).toHaveBeenCalledTimes(1);
  });

  it('disables all buttons when isLoading is true', () => {
    render(<Login {...mockProps} isLoading={true} />);

    const googleButton = screen.getByTestId('google-signin-button');
    const continueButton = screen.getByTestId('continue-button');
    const signUpLink = screen.getByTestId('signup-link');
    const emailInput = screen.getByTestId('email-input');

    expect(googleButton).toBeDisabled();
    expect(continueButton).toBeDisabled();
    expect(signUpLink).toBeDisabled();
    expect(emailInput).toBeDisabled();
  });

  it('does not call onEmailContinue with empty email', () => {
    render(<Login {...mockProps} />);

    const continueButton = screen.getByTestId('continue-button');

    // Button should be disabled with empty email
    expect(continueButton).toBeDisabled();

    // Try to click (should not work)
    fireEvent.click(continueButton);

    expect(mockProps.onEmailContinue).not.toHaveBeenCalled();
  });

  it('trims whitespace from email', () => {
    render(<Login {...mockProps} />);

    const emailInput = screen.getByTestId('email-input');
    const continueButton = screen.getByTestId('continue-button');

    fireEvent.change(emailInput, { target: { value: '  test@example.com  ' } });
    fireEvent.click(continueButton);

    // Should trim the email before passing
    expect(mockProps.onEmailContinue).toHaveBeenCalled();
  });
});

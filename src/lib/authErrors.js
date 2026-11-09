import { isFirebaseConfigured } from '../firebase/firebase.config';

const MESSAGES = {
  'auth/invalid-credential': 'That email and password do not match. Please check them and try again.',
  'auth/wrong-password': 'That password is not correct. Please try again.',
  'auth/user-not-found': 'We could not find an account with that email.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/email-already-in-use': 'An account with this email already exists. Try logging in instead.',
  'auth/weak-password': 'Please choose a stronger password.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/popup-closed-by-user': 'The Google window was closed before sign in finished.',
  'auth/cancelled-popup-request': 'The Google window was closed before sign in finished.',
  'auth/popup-blocked': 'Your browser blocked the Google window. Allow pop-ups for this site and try again.',
  'auth/network-request-failed': 'Network problem. Please check your connection and try again.',
  'auth/unauthorized-domain': 'This website address is not authorized for Google sign in yet.',
};

export function authErrorMessage(error) {
  if (!isFirebaseConfigured) {
    return 'Firebase is not configured yet. Add your Firebase keys to the .env file and restart the app.';
  }
  return MESSAGES[error?.code] || 'We could not sign you in just now. Please try again.';
}

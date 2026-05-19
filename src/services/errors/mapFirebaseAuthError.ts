import { FirebaseError } from 'firebase/app';

export type SignUpErrorCode =
  | 'EMAIL_ALREADY_IN_USE'
  | 'UNAUTHENTICATED'
  | 'INVALID_EMAIL'
  | 'WEAK_PASSWORD'
  | 'UNKNOWN';

export function mapFirebaseAuthError(error: unknown): { code: SignUpErrorCode; message: string } {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case 'auth/email-already-in-use':
        return {
          code: 'EMAIL_ALREADY_IN_USE',
          message: 'Este email ja esta em uso.',
        };
      case 'auth/invalid-email':
        return {
          code: 'INVALID_EMAIL',
          message: 'Email invalido.',
        };
      case 'auth/weak-password':
        return {
          code: 'WEAK_PASSWORD',
          message: 'Senha muito fraca.',
        };
      default:
        return {
          code: 'UNKNOWN',
          message: 'Erro inesperado.',
        };
    }
  }

  if (error instanceof Error && error.message.includes('Unauthenticated')) {
    return {
      code: 'UNAUTHENTICATED',
      message: 'Sua sessao expirou. Tente novamente.',
    };
  }

  return {
    code: 'UNKNOWN',
    message: 'Erro inesperado.',
  };
}

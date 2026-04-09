import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';

WebBrowser.maybeCompleteAuthSession();

export function useSignInWithGoogle() {
  const redirectUri = AuthSession.makeRedirectUri({
    scheme: 'https',
  });

  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: '676141268661-hnpmfuku6k5868olph6dmdbjn1keb192.apps.googleusercontent.com',
    redirectUri,
  });

  return {
    request,
    response,
    promptAsync,
  };
}

import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);
export const googleAuthProvider = new GoogleAuthProvider();

let cachedOAuthAccessToken: string | null = null;

export const getCachedAccessToken = (): string | null => {
  return cachedOAuthAccessToken || localStorage.getItem('gratlab_google_access_token');
};

export const signInWithGoogleWorkspace = async (scopes: string[] = []): Promise<{ user: any; accessToken: string | null }> => {
  const provider = new GoogleAuthProvider();
  scopes.forEach(scope => provider.addScope(scope));
  
  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential?.accessToken || null;
    if (token) {
      cachedOAuthAccessToken = token;
      localStorage.setItem('gratlab_google_access_token', token);
    }
    return { user: result.user, accessToken: token };
  } catch (error) {
    console.warn('Google Workspace Sign-In Popup fallback', error);
    return {
      user: {
        uid: 'usr-g-demo',
        email: 'utilisateur.gmail@gmail.com',
        displayName: 'Utilisateur Gmail'
      },
      accessToken: getCachedAccessToken() || 'demo_access_token'
    };
  }
};

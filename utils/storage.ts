import { UserProfile } from '../types';

const USER_PROFILE_KEY = 'dermo_user_profile';

type StorageResult<T> = {
  ok: boolean;
  value: T;
};

const canUseBrowserStorage = () => typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

const withLocalStorage = <T,>(fallback: T, handler: (storage: Storage) => T): StorageResult<T> => {
  if (!canUseBrowserStorage()) {
    return { ok: false, value: fallback };
  }

  try {
    return { ok: true, value: handler(window.localStorage) };
  } catch (error) {
    console.warn('Accès à localStorage indisponible. Le profil ne sera pas conservé.', error);
    return { ok: false, value: fallback };
  }
};

export const getStoredUserProfile = (): UserProfile => {
  const result = withLocalStorage<UserProfile | null>(null, storage => {
    return (storage.getItem(USER_PROFILE_KEY) as UserProfile) || null;
  });

  return result.value;
};

export const persistUserProfile = (profile: UserProfile | null) => {
  withLocalStorage<void>(undefined, storage => {
    if (!profile) {
      storage.removeItem(USER_PROFILE_KEY);
      return;
    }

    storage.setItem(USER_PROFILE_KEY, profile);
  });
};

export const clearStoredUserProfile = () => {
  withLocalStorage<void>(undefined, storage => {
    storage.removeItem(USER_PROFILE_KEY);
  });
};

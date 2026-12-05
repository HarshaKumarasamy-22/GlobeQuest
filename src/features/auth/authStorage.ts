import * as Keychain from 'react-native-keychain';

import type { AuthUser } from './types';

const KEYCHAIN_SERVICE = 'com.globequest.auth';

export type StoredAuthSession = {
  accessToken: string;
  user: AuthUser;
};

/**
 * Stores the authentication token and minimal user metadata in the OS secure
 * Keychain/Keystore. Never persists tokens in AsyncStorage or MMKV.
 */
export async function saveAuthSession(
  accessToken: string,
  user: AuthUser,
): Promise<boolean> {
  const payload: StoredAuthSession = { accessToken, user };
  const result = await Keychain.setGenericPassword(
    user.username,
    JSON.stringify(payload),
    {
      service: KEYCHAIN_SERVICE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
    },
  );
  return Boolean(result);
}

export async function getAuthSession(): Promise<StoredAuthSession | null> {
  try {
    const credentials = await Keychain.getGenericPassword({
      service: KEYCHAIN_SERVICE,
    });
    if (!credentials) {
      return null;
    }

    const parsed = JSON.parse(credentials.password) as Partial<StoredAuthSession>;
    if (!parsed.accessToken || !parsed.user) {
      return null;
    }

    return {
      accessToken: parsed.accessToken,
      user: parsed.user,
    };
  } catch {
    return null;
  }
}

export async function clearAuthSessionStorage(): Promise<void> {
  await Keychain.resetGenericPassword({
    service: KEYCHAIN_SERVICE,
  });
}

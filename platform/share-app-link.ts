import { Platform, Share } from 'react-native';

import { toWebAddress } from '../lib/app-links';

/** Shares a link. Browsers without a share dialog get it on the clipboard instead. */
export async function shareAppLink(title: string, link: string): Promise<'shared' | 'copied'> {
  if (Platform.OS !== 'web') {
    await Share.share({ title, message: link });
    return 'shared';
  }
  const url = toWebAddress(link);
  if (!navigator.share) {
    await navigator.clipboard.writeText(url);
    return 'copied';
  }
  try {
    await navigator.share({ title, url });
  } catch (error) {
    // The user closed the share dialog.
    if (!(error instanceof Error) || error.name !== 'AbortError') throw error;
  }
  return 'shared';
}

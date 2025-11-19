import { UserProfile } from '../types';

export const MINOR_RESTRICTED_PAGE_IDS = new Set(['questionnaire']);

export const MINOR_REDIRECT_PAGE_ID = 'find-dermatologist';
export const DEFAULT_REDIRECT_PAGE_ID = 'home';

export function isPageAllowedForProfile(pageId: string, profile: UserProfile): boolean {
    if (!profile) {
        return true;
    }

    if (profile === 'minor') {
        return !MINOR_RESTRICTED_PAGE_IDS.has(pageId);
    }

    return true;
}

export function filterNavItemsForProfile<T extends { id: string }>(navItems: T[], profile: UserProfile): T[] {
    if (!profile) {
        return navItems;
    }

    return navItems.filter(item => isPageAllowedForProfile(item.id, profile));
}

export function getRestrictedRedirectPageId(profile: UserProfile): string {
    if (profile === 'minor') {
        return MINOR_REDIRECT_PAGE_ID;
    }

    return DEFAULT_REDIRECT_PAGE_ID;
}

import { describe, expect, it } from 'vitest';
import { DEFAULT_REDIRECT_PAGE_ID, MINOR_REDIRECT_PAGE_ID, filterNavItemsForProfile, getRestrictedRedirectPageId, isPageAllowedForProfile } from './userAccess';
import { UserProfile } from '../types';

describe('user access helpers', () => {
    const navItems = [
        { id: 'home', label: 'Accueil' },
        { id: 'questionnaire', label: 'Auto analyse' },
        { id: 'find-dermatologist', label: 'Trouver un dermato' },
    ];

    it('allows all pages when no profile is selected', () => {
        expect(isPageAllowedForProfile('questionnaire', null)).toBe(true);
        expect(filterNavItemsForProfile(navItems, null)).toEqual(navItems);
    });

    it('blocks questionnaire page for minors', () => {
        expect(isPageAllowedForProfile('questionnaire', 'minor')).toBe(false);
        expect(isPageAllowedForProfile('find-dermatologist', 'minor')).toBe(true);
    });

    it('filters restricted nav entries for minors', () => {
        const filtered = filterNavItemsForProfile(navItems, 'minor');
        expect(filtered).toHaveLength(2);
        expect(filtered.map(item => item.id)).not.toContain('questionnaire');
    });

    it('redirects minors to dermatologist finder', () => {
        expect(getRestrictedRedirectPageId('minor')).toBe(MINOR_REDIRECT_PAGE_ID);
    });

    it('redirects adults or unknown profiles to the default page', () => {
        const adult: UserProfile = 'adult';
        expect(getRestrictedRedirectPageId(adult)).toBe(DEFAULT_REDIRECT_PAGE_ID);
        expect(getRestrictedRedirectPageId(null)).toBe(DEFAULT_REDIRECT_PAGE_ID);
    });
});

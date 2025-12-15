// src/lib/utils.ts

/**
 * Assumes input is a date string (YYYY-MM-DD) and formats it 
 * to a more readable format (e.g., 'Dec 15, 2025' or '15/12/2025').
 * * @param dateString The date string, usually in YYYY-MM-DD format.
 * @returns A formatted date string.
 */
export const formatDate = (dateString: string): string => {
    if (!dateString) return '';
    
    try {
        const date = new Date(dateString);
        
        // Check if the date is valid
        if (isNaN(date.getTime())) {
            return dateString; // Return original string if invalid
        }

        // Use standard Intl API for localized, readable format
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
        
    } catch (e) {
        // Fallback in case of parse error
        return dateString;
    }
};

// Example utility function (often used with Tailwind CSS class merging)
export function cn(...inputs: (string | undefined | null | false)[]): string {
    return inputs.filter(Boolean).join(' ');
}
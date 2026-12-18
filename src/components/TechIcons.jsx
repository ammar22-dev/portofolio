/**
 * Monochrome vector brand icons for each technology in the stack,
 * harmonized with the editorial obsidian palette via currentColor.
 */
export function TechIcon({ name, className = 'w-4 h-4' }) {
  switch (name) {
    case 'html':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8 7.5H16L15.6 11.5H9.2L9.5 14.5L12 15.2L14.5 14.5L14.7 12.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3L5.6 19.2L12 21L18.4 19.2L20 3H4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8 7.5H16L15.4 15L12 16L8.6 15L8.4 12.8M9 11.2H15.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M11 10.5V16C11 17.1 10.2 17.5 9.2 17.5C8.5 17.5 8 17.2 7.7 16.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16.8 11.3C16.4 10.7 15.7 10.4 15 10.4C14 10.4 13.4 11 13.4 11.8C13.4 12.7 14.1 13.1 15.2 13.5C16.3 13.9 17 14.4 17 15.5C17 16.7 16.1 17.5 14.8 17.5C13.8 17.5 13 17 12.6 16.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.5 10.5C7.3 7.5 9.2 6 12 6C15.5 6 16.2 8.4 18 8.8C19.2 9.1 20.2 8.6 21 7.6C20.2 10.6 18.3 12.1 15.5 12.1C12 12.1 11.3 9.7 9.5 9.3C8.3 9 7.3 9.5 6.5 10.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M3 16.4C3.8 13.4 5.7 11.9 8.5 11.9C12 11.9 12.7 14.3 14.5 14.7C15.7 15 16.7 14.5 17.5 13.5C16.7 16.5 14.8 18 12 18C8.5 18 7.8 15.6 6 15.2C4.8 14.9 3.8 15.4 3 16.4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5L20 7.2V16.8L12 21.5L4 16.8V7.2L12 2.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M9.2 14.8V9.2L14.8 14.8V9.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 9.5H11.5M7 12H10.5M7 14.5H11.5M13.5 9.5L17 14.5M17 9.5L13.5 14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="9.5" ry="6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.8 14.2V9.8H8.6C9.5 9.8 10 10.3 10 11.1C10 11.9 9.5 12.4 8.6 12.4H6.8M11.6 9.8V14.2M11.6 11.8H14M14 9.8V14.2M15.8 14.2V9.8H17.5C18.3 9.8 18.8 10.3 18.8 11.1C18.8 11.9 18.3 12.4 17.5 12.4H15.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 6V18C4.5 19.66 7.86 21 12 21C16.14 21 19.5 19.66 19.5 18V6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.5 12C4.5 13.66 7.86 15 12 15C16.14 15 19.5 13.66 19.5 12" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 4C8.2 4 5.5 6.5 5.5 10.3C5.5 13.5 7.4 16 10.2 16.5V19.5C10.2 20.3 11 21 11.8 20.8C12.7 20.6 13.2 19.8 13.2 18.8V16.6C16.3 16.2 18.5 13.6 18.5 10.3C18.5 6.5 15.8 4 12 4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="9.8" cy="9.5" r="0.9" fill="currentColor" />
          <circle cx="14.2" cy="9.5" r="0.9" fill="currentColor" />
          <path d="M12 11.5V15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3C12 3 17 7.5 17 13C17 16.6 14.5 19.2 12 20.5C9.5 19.2 7 16.6 7 13C7 7.5 12 3 12 3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12 8V21.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="2" transform="rotate(45 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="8.5" r="1.3" fill="currentColor" />
          <circle cx="12" cy="15.5" r="1.3" fill="currentColor" />
          <circle cx="15.5" cy="12" r="1.3" fill="currentColor" />
          <path d="M12 9.8V14.2M12.9 9.4L14.6 11.1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 19C4.5 20.3 4.5 16.5 3 16M15 21V17.5C15 16.5 15.1 16.1 14.5 15.5C17.3 15.2 20 14.1 20 9.5C20 8.2 19.5 7 18.7 6.1C19.1 5.1 19 3.9 18.6 3C18.6 3 17.5 2.7 15.1 4.3C13.1 3.8 10.9 3.8 8.9 4.3C6.5 2.7 5.4 3 5.4 3C5 3.9 4.9 5.1 5.3 6.1C4.5 7 4 8.2 4 9.5C4 14.1 6.7 15.2 9.5 15.5C8.9 16.1 8.9 16.7 9 17.5V21"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M16.5 3.5L20 5.3V18.7L16.5 20.5L8.2 13.8L4.8 16.4L3.5 15.5V8.5L4.8 7.6L8.2 10.2L16.5 3.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16.5 3.5V20.5" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'postman':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9.5 14.5L15.5 8.5M11.5 8.5H15.5V12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9.5 3.5H12V9H9.5C8 9 6.8 7.8 6.8 6.25C6.8 4.7 8 3.5 9.5 3.5Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 3.5H14.5C16 3.5 17.2 4.7 17.2 6.25C17.2 7.8 16 9 14.5 9H12V3.5Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9.5 9H12V14.5H9.5C8 14.5 6.8 13.3 6.8 11.75C6.8 10.2 8 9 9.5 9Z" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="14.6" cy="11.75" r="2.75" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9.5 14.5H12V17.25C12 18.8 10.8 20 9.25 20C7.7 20 6.8 18.8 6.8 17.25C6.8 15.7 8 14.5 9.5 14.5Z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
  }
}

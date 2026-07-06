# Changelog

All notable changes to Google Clean Search are documented here.

## [4.2.1] - 2026-07-06

### Fixed
- Service worker reloads settings from storage on every wake, so toggles no longer reset after Chrome unloads the background script
- Google Search rules now match regional domains (google.co.uk, google.de, etc.) and URLs without www
- X-Client-Data header is stripped on direct navigation, not only when the request starts from a Google page
- DNR rule update errors are logged instead of failing silently

### Changed
- Cookie filtering logic moved to shared `cookie-filter.js` used by background and popup
- README version references updated to match the manifest

## [4.2] - 2026-06-30

### Added
- Cookie sanitization to block header injection via malformed cookie values
- NID cookie change suppression to prevent infinite rule rebuild loops
- applyRules mutex with dirty flag so concurrent rebuilds always apply the latest settings
- SafeSearch bypass is opt-in only with a confirmation dialog in the popup

### Changed
- Removed Google Fonts from popup HTML (CSP-safe local fonts only)
- Added `.gitattributes` for consistent LF line endings

## [4.1] - 2026-06-30

### Added
- README translations: Russian, Chinese, and Hindi
- Languages section in README
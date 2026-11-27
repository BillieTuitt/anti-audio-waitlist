// What the sign up form accepts as a name. Shared by the form (to filter typing) and the API route (to
// enforce, since a bot can skip the form). The first word of the name is printed in the welcome
// email, which is sent to whatever address was typed, so a name must never be able to carry a web
// address or an email address. This cannot tell whether a name is real.

export const NAME_MAX_LENGTH = 60;

// Letters in any language (with their accents and joiners), spaces, apostrophes, hyphens, full stops.
// Built from strings because the compiler target predates \p{...} in regex literals.
const NAME_CHARACTERS = "\\p{L}\\p{M}\\u200C\\u200D '\\u2018\\u2019\\-\\u2010\\u2011.";
const ALLOWED = new RegExp(`^[${NAME_CHARACTERS}]+$`, "u");
const NOT_ALLOWED = new RegExp(`[^${NAME_CHARACTERS}]`, "gu");
const HAS_LETTER = new RegExp("\\p{L}", "u");
// A full stop must end a word ("Jr.", "J. Smith") or sit between initials ("J.K."). Anything else,
// such as "site.com", is how a web address looks.
const INITIALS = new RegExp("(^|[ \\-])(\\p{L}\\.)+(?=\\p{L}\\.)", "gu");
const STOP_INSIDE_WORD = new RegExp("\\.(?! |$)", "u");

/** Used while typing, so numbers and symbols simply don't appear in the field. */
export function stripNonNameCharacters(raw: string): string {
  return raw.replace(NOT_ALLOWED, "");
}

/** Trims and collapses runs of whitespace. */
export function cleanName(raw: string): string {
  return raw.normalize("NFC").replace(/\s+/g, " ").trim();
}

/** Expects a cleaned name. */
export function isValidName(name: string): boolean {
  if (!name || name.length > NAME_MAX_LENGTH) return false;
  if (!ALLOWED.test(name) || !HAS_LETTER.test(name)) return false;
  // Take the joined initials out first, so the only full stops left are ones that must end a word.
  return !STOP_INSIDE_WORD.test(name.replace(INITIALS, "$1"));
}

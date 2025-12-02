/**
 * Normalize a UTF-8 string: remove diacritics and unwanted characters.
 * @param {string} input
 * @param {Object} [opts]
 * @param {boolean} [opts.lower=true] convert to lowercase
 * @param {boolean} [opts.keepSpaces=true] keep spaces (otherwise they'll be removed or replaced)
 * @param {string|null} [opts.spaceReplacement=null] if set, replaces spaces with this string (e.g. '-')
 * @param {RegExp|null} [opts.allowed=null] extra allowed characters (besides a-zA-Z0-9 and space)
 * @returns {string}
 */
function normalize(input, opts = {}) {
    if (input == null) return '';
  
    const {
      lower = true,
      keepSpaces = true,
      spaceReplacement = null,
      allowed = null,
    } = opts;
  
    // 1) Normalize: decompose combined characters (NFD) so accents become separate code points
    //    Example: "é" => "e" + "́" (combining accent)
    let str = String(input).normalize('NFD');
  
    // 2) Remove combining diacritics (unicode range U+0300 to U+036F)
    str = str.replace(/[\u0300-\u036f]/g, '');
  
    // 3) Optionally convert to lower case
    if (lower) str = str.toLowerCase();
  
    // 4) Remove characters that are not letters, numbers, or space (optionally allow extra chars)
    //    Build a regex that keeps a-z, 0-9 and space, plus any allowed characters.
    const allowedPattern = allowed ? allowed.source : '';
    const pattern = new RegExp(`[^a-z0-9 ${allowedPattern}]`, 'g');
    str = str.replace(pattern, '');
  
    // 5) Handle spaces: keep, replace, or remove
    if (!keepSpaces) {
      if (spaceReplacement !== null) {
        // collapse multiple spaces first
        str = str.replace(/\s+/g, spaceReplacement);
      } else {
        str = str.replace(/\s+/g, '');
      }
    } else if (spaceReplacement !== null) {
      str = str.replace(/\s+/g, spaceReplacement);
    } else {
      // collapse multiple spaces to single space
      str = str.replace(/\s+/g, ' ').trim();
    }
  
    return str;
  }
  
  module.exports = { normalize };

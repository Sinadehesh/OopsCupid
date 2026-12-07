/**
 * Is this visitor probably in the UK or EU? Read from the browser's time zone,
 * like the site's consent banner. Unknown or privacy-masked time zones count
 * as UK/EU, so the stricter rules apply when in doubt.
 *
 * Used where those rules differ: express consent to instant access at checkout,
 * and joining the email list as its own unticked box.
 */
const EU_TZ =
  /^(Europe|Arctic)\/|^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe|Faeroe)$|^Asia\/(Nicosia|Famagusta)$|^Indian\/(Reunion|Mayotte)$|^America\/(Guadeloupe|Martinique|Cayenne|Marigot|St_Barthelemy)$|^(UTC|GMT|Etc\/.+|WET|CET|MET|EET|GB|GB-Eire|Eire|Iceland|Portugal|Poland)$/;

export function inUkOrEu(): boolean {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    return !tz || EU_TZ.test(tz);
  } catch {
    return true;
  }
}

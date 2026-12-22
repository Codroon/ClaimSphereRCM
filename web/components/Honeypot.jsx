import { HONEYPOT_NAME } from '../lib/submitLead';

// Spam trap rendered inside every lead form. It sits off-screen and is hidden
// from screen readers and the tab order, so people never fill it in; bots that
// fill every input do, and /api/lead quietly drops those submissions.
export default function Honeypot() {
  return (
    <div
      aria-hidden="true"
      style={{ position: 'absolute', left: '-10000px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}
    >
      <label>
        Leave this field empty
        <input type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

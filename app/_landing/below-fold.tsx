/**
 * Everything under the hero, in Atul's approved order. Bands alternate
 * canvas / canvas-2 in this order; dropping a section flips everything below
 * it, so re-check the backgrounds if one goes.
 *
 *   2 Problem ......... canvas, closing on a navy band
 *   3 Solution ........ warm cream, closing on a navy panel
 *   4 Who it's for .... canvas
 *   5 Craft teaser .... navy
 *   6 Proof ........... canvas
 *   7 Meet Kaizen ..... canvas-2
 *   8 FAQ ............. canvas
 *   9 Last push ....... canvas     (premium peak, data-final; its gold glow separates it from FAQ)
 */
import Craft from './craft';
import Faq from './faq';
import { Colophon, LastPush } from './last-push';
import Meet from './meet';
import Problem from './problem';
import Proof from './proof';
import Solution from './solution';
import Who from './who';

export default function BelowFold() {
  return (
    <>
      <Problem />
      <Solution />
      <Who />
      <Craft />
      <Proof />
      <Meet />
      <Faq />
      <LastPush />
      <Colophon />
    </>
  );
}

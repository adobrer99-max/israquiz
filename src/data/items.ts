/* ============================================================
   Item bank — spec §3
   50 scored statements across five blocks, plus diagnostic and
   cross-cutting items that never touch the axes or the match.

   Coding key: A = agree · N = neutral or deliberately ambiguous
               D = disagree · "-" = no position on record
                                    (excluded from that party's denominator)

   `sign` is the item's polarity on its block's axis: +1 means
   "agree" moves you toward the positive pole named in BLOCKS.
   ============================================================ */

import { MATRIX_ORDER, PARTIES, type PartyCode } from "./parties";

export type Position = "A" | "N" | "D" | "-";
export type BlockId = "A" | "B" | "C" | "D" | "E";

export interface Block {
  id: BlockId;
  label: string;
  short: string;
  /** true for the two blocks rendered as the results grid (§4.6) */
  grid: boolean;
  neg: string;
  pos: string;
}

export const BLOCKS: Record<BlockId, Block> = {
  A: { id: "A", label: "Security & Territory", short: "security", grid: true, neg: "Dove", pos: "Hawk" },
  B: { id: "B", label: "Religion & State", short: "religion-and-state", grid: true, neg: "Secular", pos: "Religious" },
  C: { id: "C", label: "Institutions & Rule of Law", short: "institutions", grid: false, neg: "Parliamentary supremacy", pos: "Judicial constraint" },
  D: { id: "D", label: "National Identity", short: "national identity", grid: false, neg: "Ethnonational", pos: "Civic-egalitarian" },
  E: { id: "E", label: "Economy & Society", short: "economics", grid: false, neg: "Market", pos: "Social-democratic" },
};

export const BLOCK_IDS: BlockId[] = ["A", "B", "C", "D", "E"];

export interface Item {
  id: string;
  block: BlockId;
  sign: 1 | -1;
  text: string;
  pos: Record<PartyCode, Position>;
}

type Row = [id: string, block: BlockId, sign: 1 | -1, text: string, codings: string];

/**
 * §5 event-dependent items.
 *
 * A5 is pinned to a live negotiation, which makes it the only item in the bank
 * that can be invalidated by a news cycle rather than merely re-coded. The
 * durable replacement captures the same cleavage — sequencing of withdrawal
 * against disarmament — but survives the plan's acceptance, collapse or
 * supersession. It flips polarity cleanly, so every A/D coding inverts and
 * every N stays N.
 *
 * Swap by changing A5_VARIANT. Nothing else in the codebase moves.
 *
 * Swapped to durable in August, before the live wording became false rather
 * than after. Hamas has accepted the roadmap framework, Israel has rejected the
 * present sequencing and force deployment is under negotiation, so the live row
 * was about to describe a proposal nobody was any longer arguing about in those
 * terms. The cleavage it was built to measure — whether withdrawal precedes or
 * follows disarmament — is the durable one, and it does not depend on the Board
 * of Peace surviving under that name.
 */
export type A5Variant = "live" | "durable";
export const A5_VARIANT: A5Variant = "durable";

export const A5_ROWS: Record<A5Variant, Row> = {
  live: [
    "A5", "A", -1,
    "Israel should accept the Board of Peace's phased disarmament plan, withdrawing its forces in stages as Hamas decommissions its weapons.",
    "DD-N-DDNANAAA",
  ],
  durable: [
    "A5", "A", 1,
    "Israeli forces should withdraw from Gaza only once Hamas has completely disarmed.",
    "AA-N-AANDNDDD",
  ],
};

/** The Joint List merge resolves to A on the live wording, which inverts to D. */
const A5_JL: Record<A5Variant, Position> = { live: "A", durable: "D" };

/* --- the 13-column matrix, in MATRIX_ORDER --- */
const RAW: Row[] = [
  // Yashar moved from N to D in August. Eisenkot, asked directly about the
  // two-state solution, called anyone still thinking about it after 7 October
  // "delusional" — the first flatly stated position from a column whose N
  // codings otherwise mean genuinely unstated rather than centrist.
  ["A1", "A", -1, "Israel should accept the establishment of a Palestinian state as part of a wider regional normalization agreement.", "D-DDDDDDADAAA"],
  ["A2", "A", 1, "Israel should retain indefinite overriding security control over the entire area west of the Jordan River.", "AAANNAAADADDD"],
  ["A3", "A", 1, "Israel should apply Israeli sovereignty to parts of the West Bank.", "A-DN-AAADDDDD"],
  ["A4", "A", 1, "Jewish civilian settlement in the Gaza Strip should be permitted to resume.", "NDDN-AADDDDDD"],
  A5_ROWS[A5_VARIANT],
  ["A6", "A", -1, "The Palestinian Authority should be given a governing role in post-war Gaza.", "D-ND-DDDADAAA"],
  // UTJ back to N on 17 December 2026: the ynet survey it was moved to A on has
  // no written answer from UTJ, only ynet's own summary (see CODING_NOTES).
  ["A7", "A", 1, "Settlement construction in the West Bank should continue to expand.", "ANDNNAANDNDDD"],
  // Was "the state should vigorously enforce the law against...". The
  // intensifier made the disagreeing side sound like it was endorsing
  // lawlessness, which fails §5's both-sides test; but simply deleting it left
  // a statement nobody could refuse. Naming the two concrete acts restores a
  // real disagreement — the parties coded D favour retroactive legalisation
  // rather than demolition, and have called for pardons rather than
  // prosecutions. Codings unchanged; the row was never about enforcement in
  // the abstract.
  ["A8", "A", -1, "Illegal outposts should be removed and settler violence prosecuted.", "DAANNDDAAAAAA"],
  ["A9", "A", 1, "Israel should be prepared to take major military action against Iran without American approval.", "AA-N-AAADNDDD"],
  ["A10", "A", -1, "Israel should be willing to negotiate indirectly with Hamas to reach long-term arrangements.", "DD-N-DDDADAAA"],
  ["A12", "A", 1, "The death penalty should be available for convicted terrorists.", "ADDA-AAADDDDD"],
  // A13 added after §4.7 validation: nothing else in the bank separated The
  // Democrats, Ra'am and the Joint List, all three of which were coded
  // identically on the other twelve security items.
  ["A13", "A", 1, "Armed attacks on Israeli soldiers in the West Bank should be condemned without qualification.", "AAAAAAAAAAAND"],
  // A14 sits on the security axis, not religion-and-state, even though the cut
  // it makes is a religious one. Shas and UTJ disagree *because* they hold the
  // strictest rabbinic position — haredi authorities forbid ascending at all —
  // so scoring it on the religion axis would drive the two most religious
  // parties toward the secular pole. As a sovereignty assertion it reads
  // correctly: agree is hawkish.
  ["A14", "A", 1, "Jewish prayer should be permitted on the Temple Mount.", "NNNDDAANDDDDD"],
  // A15 asks about the policy three ballot entities campaign on and the bank
  // was silent about: Otzma Yehudit, Religious Zionism and People of Israel,
  // for the last of which it is the central Gaza plank. A4 asks whether Jewish
  // settlement in Gaza may resume, which is adjacent and a different question —
  // the two rows differ on Yashar, Yisrael Beiteinu, Unity and People of Israel.
  //
  // Wording follows D8. It names the policy as its supporters name it, because
  // §5 requires a supporter to accept the statement as a fair description of
  // their own position, and it asks about state action rather than about anyone's
  // opinion of Gazans. As with D8 it should be said plainly that this item asks
  // Arab and Palestinian respondents about a policy aimed at people like them,
  // and that no wording makes that comfortable.
  ["A15", "A", 1, "Israel should actively encourage the emigration of Gaza's population.", "NDNN-AANDDDDD"],
  // A16, rewritten in August after an external audit showed the first wording
  // misdescribed the choice. It said security control should pass to "a force
  // of Arab and Muslim states", which is wrong twice over. The stabilisation
  // force under discussion is not Arab and Muslim — Albania, Indonesia,
  // Kazakhstan, Kosovo, Uganda and Burundi are among those named — so the
  // phrase added an identity cue the actual proposal does not carry, which is
  // exactly what §5 forbids. And the force does not receive security control:
  // the roadmap has it monitoring the ceasefire, supporting demilitarisation
  // and training police, while Palestinian civilian police do the policing.
  // The old row compressed a three-actor structure into two and would have
  // produced coding errors from correct sources.
  //
  // The rewrite names the institutional choice — permanent IDF control against
  // Palestinian policing under international backing — and survives changes in
  // which countries contribute troops.
  //
  // The original justification is void and should not be quietly reused. A16
  // was defended partly as the row that finally gave Together a security
  // signal; under the corrected wording Together is "-", because Bennett's
  // stated mechanism is Egyptian troops rather than Palestinian police and the
  // list has resolved nothing. What survives is the substantive case: nothing
  // else in the bank asks who polices Gaza.
  ["A16", "A", -1, "Day-to-day security inside Gaza should pass to Palestinian police backed by an international force, rather than remain under permanent IDF control.", "D----DDNAAAAA"],

  // Religious Zionism stays N here. Smotrich's August backing of the haredi
  // exemption bill was tried as a D and reverted: it collapsed Religious
  // Zionism onto Shas and UTJ at religion 100, and a party whose own base is
  // reported as furious about that backing is not a party that has adopted the
  // haredi position on service. See the note.
  ["B1", "B", -1, "Haredi yeshiva students should be subject to the military draft on the same terms as other citizens.", "DAADD-NAAA---"],
  ["B2", "B", -1, "Public transport should operate on Shabbat in municipalities that want it.", "DANDDDDAAN-A-"],
  ["B3", "B", -1, "State funding for yeshivot should be conditional on teaching the core curriculum (mathematics, English, science).", "NAADDDDAAA-A-"],
  ["B4", "B", -1, "Civil marriage should be available in Israel.", "DAADDDDAAADAN"],
  ["B5", "B", 1, "The Chief Rabbinate should retain exclusive authority over Jewish marriage, divorce and conversion.", "ADDAAAADDD-D-"],
  ["B6", "B", -1, "Reform and Conservative Judaism should receive state recognition and funding on par with Orthodoxy.", "DANDDDDNAA-N-"],
  ["B7", "B", 1, "Where Israeli law conflicts with halakha, halakha should take precedence.", "DDDAAAADDD-D-"],
  ["B8", "B", -1, "Businesses should be free to open on Shabbat.", "NANDDDDAAN-A-"],
  ["B9", "B", 1, "Gender separation should be permitted at publicly funded events and in public spaces.", "NDDAAAADDDND-"],
  // Split after tester feedback: marriage and adoption were one item, and they
  // are not one question in Israel. There is no civil marriage for anyone, so
  // same-sex marriage is entangled with the Rabbinate's monopoly, while
  // adoption was opened by the courts and draws a softer opposition.
  ["B10", "B", -1, "Same-sex couples should be able to marry in Israel.", "DANDDDDAAADAN"],
  ["B13", "B", -1, "Same-sex couples should have full adoption rights.", "NANDDDDAAADAN"],
  // B11: signed 2016, frozen 2017, never enacted. Likud is coded N rather than
  // D because the freeze was an act of coalition management that the platform
  // never repudiated — the §7 rule of coding the stated position and
  // documenting the choice.
  ["B11", "B", -1, "The Western Wall egalitarian plaza agreement should be implemented.", "NANDDDDAAA-N-"],
  // B12 is deliberately concrete. The abstractions in this block — halakha's
  // precedence, the Rabbinate's authority — invite people to answer on
  // principle; a hospital ward is where the principle is actually enforced.
  ["B12", "B", -1, "Chametz should be permitted in public hospitals during Passover.", "DANDDDDAAA-A-"],
  // B14 is on the religion axis, not security: it is a question about how far
  // rabbinic authority reaches into military policy, and nothing about it is
  // hawkish or dovish. Placed on A it would have pulled Religious Zionism —
  // sitting at the hawk pole — toward the doves for holding a religious view.
  // It is the one item that separates Religious Zionism from Otzma Yehudit,
  // which have campaigned very differently on it.
  ["B14", "B", -1, "Women should be eligible to serve in every military combat role.", "NAADDNDAAA-N-"],

  ["C1", "C", 1, "The Supreme Court should have the power to strike down Basic Laws.", "DNNDDDDNANAAA"],
  ["C3", "C", -1, "A Knesset majority should be able to override Supreme Court rulings.", "NDDAAAADDDDDD"],
  ["C5", "C", 1, "The Attorney General's legal opinions should be binding on the government.", "DNADDDDNAAAAA"],
  ["C6", "C", 1, "A state commission of inquiry into the failures of 7 October, with a judicially appointed chair, should be established.", "DAADDDDAAAAAA"],
  ["C8", "C", -1, "Ministers should be able to appoint and dismiss their own ministry legal advisers.", "ADDANAANDDDDD"],
  ["C9", "C", 1, "Operational policing decisions should be insulated from ministerial direction.", "DAANNDDAAAAAA"],

  ["D1", "D", -1, "Israel should be defined first and foremost as a Jewish state, even where this limits full equality for non-Jewish citizens.", "ANDANAANDNDDD"],
  ["D2", "D", 1, "Arab parties should be legitimate partners in a governing coalition.", "DDDDDDDDADAAA"],
  ["D3", "D", 1, "The Nation-State Basic Law should be amended to add a clause guaranteeing equality.", "DNNDDDDDANAAA"],
  ["D4", "D", 1, "Government investment in Arab towns should be substantially increased and insulated from coalition politics.", "NAANNDDNAAAAA"],
  ["D6", "D", -1, "The Law of Return's “grandchild clause” should be narrowed.", "NDDAAAADDD---"],
  // D8 asks about state policy, not about who anyone should marry — a compass
  // measures what governments should do. The wording names the programmes
  // themselves, because supporters call this preventing assimilation and would
  // not accept a statement phrased as their opponents describe it (§5).
  //
  // Shas, UTJ and Noam are all coded A and arrive there by different routes:
  // the haredi parties object on halachic grounds, which bar marriage to any
  // non-Jew, while Noam objects on ethnic grounds and targets Arabs
  // specifically. The bank records positions, not reasons, so the matrix
  // cannot show that difference — see the editorial notes.
  ["D8", "D", -1, "The state should fund programmes that discourage romantic relationships between Jewish and Arab citizens.", "NDDAAAADDDDDD"],
  // D7 added after §4.7 validation. Zionism belongs on the identity axis, not
  // the security one: The Democrats are dovish and Zionist, and an item that
  // scored those together as hawkishness would wreck the horizontal axis.
  ["D7", "D", -1, "Zionism is a legitimate expression of Jewish national self-determination.", "AAAANAAAAANDD"],

  ["E1", "E", 1, "The state should substantially increase spending on health and welfare, even if this requires higher taxes.", "DNNAAA-NANAAA"],
  ["E2", "E", 1, "Child allowances and stipends for full-time yeshiva students should be increased.", "NDDAAAADNDAAA"],
  ["E3", "E", -1, "Israel should cut regulation and open the market to more imports to reduce the cost of living.", "AAAANAAAAANDN"],
  ["E4", "E", 1, "The state should build and own housing for long-term rent, rather than mainly subsidising home purchases.", "DNNND--NA--N-"],
  ["E5", "E", -1, "The defence budget should grow even at the expense of civilian spending.", "AAA--AAADADDD"],
  ["E6", "E", 1, "Labour protections and the minimum wage should be strengthened.", "DNNAN-NNANAAA"],
  ["E7", "E", -1, "Remaining state monopolies (ports, electricity, land) should be further privatized.", "AANNN--ADNNDD"],
  ["E8", "E", 1, "Israel should adopt binding emissions-reduction targets even at economic cost.", "DANDDDDNANNAN"],
];

/* --- §3.7 The Joint List: merged ballot column (Hadash + Ta'al + Balad) --- */
const JL_POS: Record<string, Position> = {
  A1: "A", A2: "D", A3: "D", A4: "D", A15: "D", A16: "A", A5: A5_JL[A5_VARIANT], A6: "A", A7: "D", A8: "A", A9: "D", A10: "A", A11: "A", A12: "D", A13: "N", A14: "D",
  B1: "-", B2: "A", B3: "A", B4: "N", B5: "D", B6: "N", B7: "D", B8: "A", B9: "D", B10: "N", B11: "N", B12: "A", B13: "N", B14: "N",
  C1: "A", C2: "D", C3: "D", C4: "A", C5: "A", C6: "A", C7: "D", C8: "D", C9: "A", C10: "D",
  D1: "D", D2: "A", D3: "A", D4: "A", D5: "D", D6: "-", D7: "D", D8: "D",
  E1: "A", E2: "A", E3: "N", E4: "N", E5: "D", E6: "A", E7: "D", E8: "N",
};

/**
 * Cells where the merge rule (§3.7) did work worth disclosing.
 * "component" = one component coded, the other silent.
 * "divergent" = components disagreed; resolved to the less committal value.
 */
export const JL_MERGE_FLAGS: Record<string, "component" | "divergent"> = {
  B2: "component", B3: "component", B5: "component", B6: "component",
  B7: "component", B8: "component", B9: "component", B11: "component", B12: "component",
  B14: "component", E4: "component",
  // A13 is the first divergence outside religion-and-state and economics.
  // The spec's claim that the three components are identical on security held
  // only because the bank had not asked the question that divides them.
  A13: "divergent",
  B4: "divergent", B10: "divergent", B13: "divergent", E3: "divergent", E8: "divergent",
};

/**
 * Cells that rest on reasoning rather than on something the party said.
 *
 * The thin columns used to claim "a third of those inferred" in prose, with
 * nothing recording which cells those were — an unfalsifiable number, and a
 * third of sixteen is not an integer. This is the JL_MERGE_FLAGS treatment
 * applied to inference: name the cells, render them in the matrix, and let a
 * reader disagree with a specific one instead of with an adjective.
 *
 * Only overlay columns appear here. The thirteen matrix columns are coded from
 * published platforms; where they are not, the cell is "-" or the doubt is in
 * the editorial notes.
 */
export const INFERRED: Partial<Record<PartyCode, string[]>> = {
  // Coded before the list had a platform, from Erdan's and Edelstein's records
  // in Likud rather than from anything the new list has published.
  UNI: ["A7", "A9", "C6", "D2", "E2", "E3"],
  // Everything except the three stated planks (B1, B3, E2). See the note on
  // why the haredi baseline is a defensible reading and what breaks if it is not.
  HPP: ["B2", "B4", "B5", "B6", "B7", "B8", "B9", "B10", "B11", "B12", "B13", "B14"],
  // Coded from a narrow platform; these are the cells extrapolated from the
  // Har Hamor stream's positions rather than stated by the party.
  NOAM: ["A4", "A13", "C1", "C3", "C5", "C6", "C8", "C9"],
  // Half the column. A1, B1, D2 and D7 were said outright; these were not.
  AMY: ["A2", "A4", "A10", "A13"],
};

/* --- §3.6 Unity (HaAchdut), the Erdan–Edelstein list ------------------------
 *
 * Eighteen entries, of which sixteen hit live items: C4 and D5 were retired in
 * the redundancy cut and are kept here so the codings survive if either item is
 * ever restored. Coverage is therefore 17/50 = 34%, well under the floor.
 */
const UNI_POS: Record<string, Position> = {
  A1: "D", A2: "A", A6: "D", A7: "N", A9: "N", A10: "D", A15: "N",
  B1: "A", B3: "A", B7: "D",
  C4: "N", C6: "N",
  D1: "A", D2: "D", D5: "A", D7: "A",
  E2: "D", E3: "A", E5: "A",
};

/* --- The Haredi Public Party ------------------------------------------------
 *
 * An ultra-Orthodox faction campaigning for conscription, core-curriculum
 * education and economic reform within haredi society. It is the first haredi
 * column in the bank on the pro-conscription side, which is the whole reason it
 * is worth coding at all: B1 and B3 invert Shas and United Torah Judaism, and
 * nothing else in the bank produces that cut.
 *
 * Three cells are stated policy — B1, B3 and E2. The other twelve follow Shas
 * and UTJ exactly, on the reading that this is a reform faction *within*
 * ultra-Orthodox society: its quarrel is about integration into the state —
 * army, work, secular subjects — and not about halakha, so nothing suggests it
 * differs on the Rabbinate, Shabbat or gender separation. Security,
 * institutions and national identity are left unstated rather than inferred
 * from UTJ, which is what the coverage floor exists to prevent. Fifteen of 50
 * items is 31% coverage, so the party is suppressed from the ranking and the
 * grid and appears under insufficient position data.
 *
 * E2 was flagged as the cell to check hardest, on the worry that "economic
 * reform" might mean redirecting subsidy rather than cutting it — which would
 * have made it N. Reported platform detail settles it as D. The traditional
 * haredi parties demand that daycare and student subsidies stay intact
 * regardless of whether men enlist; this party wants funding restructured to
 * incentivise service and workforce participation, and describes the present
 * arrangement as locking families into state-subsidised poverty. E2 asks about
 * increasing stipends for full-time yeshiva students, which is precisely the
 * category it wants to stop funding unconditionally.
 *
 * B1 is now the cell to check hardest instead, and for a subtler reason — see
 * the instrument notes on what the item conflates for this party alone.
 */
const HPP_POS: Record<string, Position> = {
  // stated planks
  B1: "A", B3: "A", E2: "D",
  // haredi baseline, inferred from the party's own framing
  B2: "D", B4: "D", B5: "A", B6: "D", B7: "A", B8: "D", B9: "A",
  B10: "D", B11: "D", B12: "D", B13: "D", B14: "D",
};

/* --- Noam For Israel: a narrow platform, coded as narrow -------------------
 *
 * Complete on religion-and-state and national identity, thin on security, and
 * silent on economics. That is a description of the party, not a gap in the
 * research: it is a single-purpose "Jewish identity" list whose security
 * positions are inherited from the bloc and which has never published an
 * economic platform. The coverage rule will report it accordingly.
 *
 * A14 is the cell to check hardest. Noam is the political arm of the Har
 * Hamor stream, whose rabbinic authority forbids ascending the Temple Mount —
 * so it is coded D where Otzma Yehudit and Religious Zionism are A. If that
 * holds, it is the sharpest thing separating Noam from the rest of the
 * religious right, and it is the sort of cell that is easy to get wrong by
 * assuming the far right is uniform.
 */
const NOAM_POS: Record<string, Position> = {
  A1: "D", A2: "A", A3: "A", A4: "N", A6: "D", A7: "A", A8: "D", A10: "D", A13: "A", A14: "D", A15: "N",
  B1: "N", B2: "D", B3: "N", B4: "D", B5: "A", B6: "D", B7: "A", B8: "D", B9: "A",
  B10: "D", B11: "D", B12: "D", B13: "D", B14: "D",
  C1: "D", C3: "A", C5: "D", C6: "D", C8: "A", C9: "D",
  D1: "A", D2: "D", D3: "D", D4: "N", D6: "A", D7: "A", D8: "A",
  // A4 is N rather than A. Noam is Kookist and would not oppose settlement in
 // principle, but Otzma Yehudit and Religious Zionism campaigned actively for
 // Gaza resettlement and Noam did not — the Har Hamor stream is
 // characteristically quietist about territorial activism, which is the same
 // trait that produces its D on A14. Read Noam as simply another
 // religious-Zionist list and this becomes A; that is the alternative to check.
  // A5, A9, A12 and the whole economy block: no position on record.
};

/* --- People of Israel (Amcha Yisrael) ---------------------------------------
 *
 * Ten items of 50. Coded from reporting of the launch speech, not a platform,
 * which is the thinnest source in the bank and is why half these cells are
 * flagged as inferred.
 *
 * Four are stated outright: there can never be a Palestinian state (A1),
 * integrating the haredim into the IDF (B1), a right-wing government of Zionist
 * partners with the Arab parties rejected (D2), and the Zionist frame running
 * through the whole speech (D7).
 *
 * A4 follows the Noam precedent rather than the party's general direction.
 * Winter said the only solution in Gaza is Palestinian emigration and that an
 * enemy "will pay a heavy territorial price" — territorial maximalism, but not
 * a resettlement pledge, and the bank already settled that campaigning on Gaza
 * resettlement earns A while not campaigning on it earns N, even for a party
 * that would not oppose it in principle.
 *
 * Block C is empty on purpose. "A significant change in the justice system" is
 * a direction, and every institutions item asks about a mechanism. Religion and
 * economics were not addressed at all.
 */
const AMY_POS: Record<string, Position> = {
  A1: "D", A2: "A", A4: "N", A10: "D", A13: "A", A15: "A",
  B1: "A",
  D2: "D", D7: "A",
};

/* --- The Reservists and the Economic Party (Hendel) ------------------------
 *
 * Five cells from six paragraphs, which is what a single-issue party looks
 * like when it is coded honestly rather than filled in. Conscription is the
 * party, and B1 is the strongest-stated cell in the bank on that axis: full
 * national service for every citizen, secular and religious, Jewish or Arab,
 * with draft exemptions ended.
 *
 * Deliberately not coded on A1. Hendel calls the conflict a clash of
 * civilizations and says peace needs generational change, which is a view
 * about how likely peace is, not a position on whether Israel should accept a
 * Palestinian state inside a normalisation agreement. Those come apart, and A1
 * is the most consequential item in the bank — the wrong place to make the
 * thinnest column's first inference.
 * ------------------------------------------------------------------------ */
const RES_POS: Record<string, Position> = {
  B1: "A",
  C3: "N",
  C6: "A",
  D2: "D",
  D7: "A",
};

/**
 * Every registry column starts at "-", not undefined. The overlays below then
 * fill in the ones that have a position. Building this from PARTIES rather than
 * from a literal means adding a party to the registry cannot leave holes in the
 * matrix: a column nobody has coded reads as no position on record, which is
 * true, instead of reading as undefined, which crashes the coverage arithmetic
 * and slips past a coding-key check that only knows about A, N, D and "-".
 */
const EMPTY_POS = (): Record<PartyCode, Position> => {
  const pos = {} as Record<PartyCode, Position>;
  for (const code of Object.keys(PARTIES) as PartyCode[]) pos[code] = "-";
  return pos;
};

export const ITEMS: Item[] = RAW.map(([id, block, sign, text, codings]) => {
  if (codings.length !== MATRIX_ORDER.length) {
    throw new Error(`Item ${id}: expected ${MATRIX_ORDER.length} codings, got ${codings.length}`);
  }
  const pos = EMPTY_POS();
  MATRIX_ORDER.forEach((code, i) => {
    pos[code] = codings[i] as Position;
  });
  pos.JL = JL_POS[id] ?? "-";
  pos.UNI = UNI_POS[id] ?? "-";
  pos.NOAM = NOAM_POS[id] ?? "-";
  pos.HPP = HPP_POS[id] ?? "-";
  pos.AMY = AMY_POS[id] ?? "-";
  pos.RES = RES_POS[id] ?? "-";
  return { id, block, sign, text, pos };
});

export const ITEMS_BY_ID: Record<string, Item> = Object.fromEntries(
  ITEMS.map((it) => [it.id, it]),
);

/* ============================================================
   Retired items — spec §4.7, "publish what you cut and why"
   Each of these carried a coding row identical to another item's,
   so no pair of parties was separated by one and not the other.
   They are kept here, and shown in the app, rather than deleted:
   a cut is an editorial act and should be auditable.
   ============================================================ */

export interface RetiredItem extends Item {
  /** the item kept in its place */
  duplicateOf: string;
  reason: string;
}

const RETIRED_ROWS: (readonly [Row, string, string])[] = [
  [
    ["A11", "A", -1, "Israel should allow humanitarian aid into Gaza without limiting its volume.", "DN-NNDDNANAAA"],
    "A5",
    "Identical contribution to the security axis as A5. A5 was kept because it has a succession plan — §5's durable replacement is drafted and one line swaps it in — where this item had none. The closest of the six calls, and the easiest to reverse.",
  ],
  [
    ["C2", "C", -1, "Elected politicians should hold a decisive majority on the Judicial Selection Committee.", "ADDAAAANDDDDD"],
    "C3",
    "Identical contribution to the institutions axis as C3. C3 was kept because it states the underlying principle where this states a mechanism for reaching it, and §5 prefers the principle to the proposal.",
  ],
  [
    ["C4", "C", 1, "A prime minister under criminal indictment should be required to step down.", "DAADDDDAAAAAA"],
    "C6",
    "Identical contribution to the institutions axis as C6. C6 was kept because §3.6 turns on the distinction it draws — a state commission with a judicially appointed chair against a 'national' probe — and because this item ran close to being a second Netanyahu question, which F1 already asks and deliberately keeps out of the scoring.",
  ],
  [
    ["C7", "C", -1, "The government should have greater control over public broadcasting and media regulation.", "ADDNNAADDDDDD"],
    "C9",
    "Identical contribution to the institutions axis as C9. C9 was kept because §3.8 added it deliberately, for a party fielding a former police commander for the national security portfolio, and because it is the cell most likely to stop being a duplicate once Ra'am's column is re-coded.",
  ],
  [
    ["C10", "C", -1, "Foreign-government funding of Israeli civil-society organisations should be heavily taxed or restricted.", "ADDNNAANDDDDD"],
    "A3",
    "Carried the same coding row as A3 across all thirteen columns. A3 was kept as the more consequential question; this one cost a slot without separating any party A3 does not.",
  ],
  [
    ["D5", "D", -1, "Parties and candidates who reject Israel's definition as a Jewish and democratic state should be barred from running.", "AAAANAAADADDD"],
    "A2",
    "Carried the same coding row as A2 across all thirteen columns. A2 was kept as the more consequential question, and D2 and D3 already cover the legitimacy of Arab parties from two other angles.",
  ],
];

export const RETIRED: RetiredItem[] = RETIRED_ROWS.map(([row, duplicateOf, reason]) => {
  const [id, block, sign, text, codings] = row;
  const pos = EMPTY_POS();
  MATRIX_ORDER.forEach((code, i) => {
    pos[code] = codings[i] as Position;
  });
  pos.JL = JL_POS[id] ?? "-";
  pos.UNI = UNI_POS[id] ?? "-";
  pos.NOAM = NOAM_POS[id] ?? "-";
  pos.HPP = HPP_POS[id] ?? "-";
  pos.AMY = AMY_POS[id] ?? "-";
  pos.RES = RES_POS[id] ?? "-";
  return { id, block, sign, text, pos, duplicateOf, reason };
});

/* --- Drafted for the September bank revision (§8.7). Not live. -------------
 *
 * B1 asks whether haredi yeshiva students should be drafted on the same terms
 * as other citizens, and for fifteen of sixteen columns that is one question:
 * a party that wants haredim serving also wants the exemption ended. The
 * Haredi Public Party splits it — enlistment yes, sanctions no — so B1 records
 * its answer to half the question and cannot show the other half.
 *
 * This is the other half. It is held rather than added because adding an item
 * shifts every party's coverage denominator, forces a storage-key bump that
 * ends every in-flight session, and re-opens the §4.6 clustering check — and
 * §8.7 already schedules exactly that work against the lists filed in
 * September. Doing it now means doing it twice.
 *
 * Two things to weigh when that revision comes, both arguments against:
 *
 * 1. The row is B1's row with one cell changed. Only the Haredi Public Party
 *    column moves, so the item's entire value rests on one column that is weeks
 *    old and coded from press reporting rather than a platform. The party is
 *    now confirmed running, which retires the sharper half of this objection —
 *    it will not simply fail to appear — but confirmed is not filed, and the
 *    thin-column half is untouched. None of that changes when B15 goes in: it
 *    was never held because the party might not run.
 * 2. The wording avoids "draft evaders" deliberately. §5 requires a supporter
 *    of the haredi position to accept the statement as a fair description of
 *    what they oppose, and they do not accept that full-time students are
 *    evading anything. "Do not report for service" is the neutral form.
 */
const draft = (row: Row, overlays: Overlays): Item => {
  const [id, block, sign, text, codings] = row;
  const pos = EMPTY_POS();
  MATRIX_ORDER.forEach((c, i) => {
    pos[c] = codings[i] as Position;
  });
  pos.JL = overlays.jl;
  pos.UNI = overlays.uni;
  pos.NOAM = overlays.noam;
  pos.HPP = overlays.hpp;
  pos.AMY = overlays.amy;
  pos.RES = overlays.res;
  return { id, block, sign, text, pos };
};

export const PENDING: { item: Item; rationale: string }[] = [
  {
    item: draft(
      [
        "B15", "B", -1,
        "Haredi men who do not report for military service should face the same legal consequences as any other citizen who does not.",
        "DAADD-NAAA---",
      ],
      // Otzma Yehudit moved to '-' with B1 in November: Hediot found no
      // position on the haredi draft at all, which covers enforcement too.
      // HPP is the only column taking a different position from B1: it wants
      // haredim serving and opposes compelling them. Noam is N on both —
      // haredi conscription is not its fight. People of Israel wants them
      // drafted and has said nothing about enforcement, so it differs from B1
      // by silence rather than by disagreeing.
      { jl: "-", uni: "A", noam: "N", hpp: "D", amy: "-", res: "A" },
    ),
    rationale:
      "Separates enforcement from enlistment. B1 collects \"draft them and penalise refusal\" and \"draft them by restructuring funding\" as the same answer, which was harmless until a haredi party took the second position. Held for the September bank revision rather than added now, because a new item shifts every coverage denominator, invalidates saved sessions and re-opens the clustering check — all of which that revision does anyway.",
  },
];

export const ITEMS_BY_BLOCK: Record<BlockId, Item[]> = BLOCK_IDS.reduce(
  (acc, b) => {
    acc[b] = ITEMS.filter((i) => i.block === b);
    return acc;
  },
  {} as Record<BlockId, Item[]>,
);

/* --- §3F diagnostic items. Never enter the axes or the match. --- */
export interface Diagnostic {
  id: string;
  text: string;
  /** F2 is presentation-only and has no party codings */
  pos?: Record<PartyCode, Position>;
}

/**
 * Overlays are named rather than positional. With four of them a call like
 * `diagnosticPos("ADDAAAADDDDDD", "D", "N", "A", "-")` is unreadable and one
 * transposition would be invisible.
 */
type Overlays = { jl: Position; uni: Position; noam: Position; hpp: Position; amy: Position; res: Position };

function diagnosticPos(codings: string, o: Overlays): Record<PartyCode, Position> {
  const pos = EMPTY_POS();
  MATRIX_ORDER.forEach((c, i) => {
    pos[c] = codings[i] as Position;
  });
  pos.JL = o.jl;
  pos.UNI = o.uni;
  pos.NOAM = o.noam;
  pos.HPP = o.hpp;
  pos.AMY = o.amy;
  pos.RES = o.res;
  return pos;
}

export const F1: Diagnostic = {
  id: "F1",
  text: "Benjamin Netanyahu should continue as prime minister.",
  // Unity explicitly declined to rule out sitting with Netanyahu. People of
  // Israel was N while Winter promised a broad right-wing government without
  // naming a candidate; he has since endorsed Netanyahu outright, so A.
  pos: diagnosticPos("ADDAAAADDDDDD", { jl: "D", uni: "N", noam: "A", hpp: "-", amy: "A", res: "N" }),
};

export const F2: Diagnostic = {
  id: "F2",
  text: "I would rather see a broad national-unity government than a narrow ideological one.",
};

/**
 * Block G — cross-cutting. Coded, reported, never scored.
 *
 * These load on none of the five axes. Each one is discriminating, and each
 * would corrupt whichever axis it was forced onto: G1 measures coalitionability
 * rather than ideology, G2 measures party size, and G3 is intra-Jewish communal
 * politics that would load wrongly on an identity axis about Arab citizens.
 * They are reported as a separate readout, which is the honest place for an
 * item that discriminates on something other than issue position.
 */
export const G1: Diagnostic = {
  id: "G1",
  text: "An Arab party should be willing to join a coalition led by a Zionist party.",
  pos: diagnosticPos("NNNNNDDNANADD", { jl: "D", uni: "-", noam: "D", hpp: "-", amy: "-", res: "-" }),
};

export const G2: Diagnostic = {
  id: "G2",
  text: "The electoral threshold should be raised above its current 3.25%.",
  pos: diagnosticPos("AANDDDDADDDDD", { jl: "D", uni: "-", noam: "D", hpp: "-", amy: "-", res: "-" }),
};

/**
 * G3 has no party coded D. That is exactly why it cannot be scored: §5 requires
 * a scored statement to draw both agreement and disagreement, and one that
 * nobody opposes inflates every match percentage uniformly. As an unscored
 * readout it still does real work — the A/N split is the Shas-versus-UTJ
 * communal cut, which nothing else in the bank produces.
 */
export const G3: Diagnostic = {
  id: "G3",
  text: "The state should acknowledge and compensate for discrimination against Mizrahi immigrants in its early decades.",
  pos: diagnosticPos("ANNANANNANNA-", { jl: "A", uni: "-", noam: "N", hpp: "-", amy: "-", res: "-" }),
};

/** Cross-cutting items, asked after the topic weighting. */
export const CROSS_CUTTING: Diagnostic[] = [G1, G2, G3];

/** Every unscored item, in the order asked (§3F). */
export const DIAGNOSTICS: Diagnostic[] = [F1, F2, ...CROSS_CUTTING];


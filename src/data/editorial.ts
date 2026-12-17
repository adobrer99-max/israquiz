/* ============================================================
   Editorial notes — spec §7
   Surfaced as a page the user can reach from anywhere, not
   buried. Publishing the doubts is what makes the coding matrix
   auditable rather than merely visible.
   ============================================================ */

export const VERSION = "v0.5.7 — results";
export const VERSION_DATE = "17 December 2026";

/** What changed for someone coming back, newest first. The start screen shows the first one.
 *  Add an entry whenever a statement, a coding or the results change, in a sentence a
 *  returning respondent can act on; the full reasoning goes in CODING_NOTES. */
export const UPDATES: { date: string; text: string }[] = [
  {
    date: "17 Dec",
    text: "UTJ's list leader is Asher, per the Central Elections Committee; UTJ's settlement answer (A7) is back to neutral, because the ynet piece had no UTJ answer.",
  },
  {
    date: "9 Nov",
    text: "Eisenkot given the first mandate to form a government; status updated.",
  },
  {
    date: "7 Nov",
    text: "The housing statement now asks about state-built rental against purchase subsidies, and Otzma Yehudit's economics were recoded from its own answers. Your match with some parties may shift a little.",
  },
  {
    date: "5 Nov",
    text: "Results of the 27 October vote added, with what happened to every party you match and the coalition builder.",
  },
];

export const ELECTION = {
  knesset: 26,
  date: "27 October 2026",
  /**
   * Final date for filing party lists. Everything this project defers to "the
   * September revision" depends on it: before it, a column can still merge,
   * withdraw or change its number two, and re-coding against a slate that is
   * not final is work that has to be redone. Unity withdrawing three days out
   * is the argument for the date rather than against it.
   */
  listsFiled: "8 September 2026",
  threshold: 3.25,
  seats: 120,
  majority: 61,
};

export interface Note {
  items: string;
  issue: string;
  /** true = flagged as the highest-risk entries */
  severe?: boolean;
}

export const CODING_NOTES: Note[] = [
  {
    items: "Otzma Yehudit's economics · E3",
    issue: "Rewording E4 left UTJ with the same economics score as Noam and Otzma Yehudit, mostly because Otzma's economics column was almost all '-'. A pre-election search found little to fill it. Hediot found no list position on taxes, the cost of living, wages or economic policy, and the Jerusalem Post's guide (24 September) calls the platform overwhelmingly about security. The one usable line is the party's own quiz answer to The Petek, received 13 October: 'A free economy with less bureaucracy, alongside targeted spending and tax breaks.' On that, E3 moves from '-' to A. It is a weak A: the answer supports cutting regulation but says nothing about imports. E4, E6 and E7 stay '-'. On housing, the record is a supply bill by MK Kroizer to convert unused commercial space, plus Yishai Fleisher's call (Times of Israel blogs, 26 October) to make it easier for new immigrants to buy. Neither speaks to rental against purchase. Nothing was found on wages, labour protections or privatisation. The economics tie is gone.",
  },
  {
    items: "E4 reworded · housing",
    issue: "E4 used to read 'Public housing construction should be significantly expanded.' Nobody campaigned against that: two pre-election roundups (Nadlan Center, 26 and 27 October; Buy It in Israel, 27 October) found no party opposing public housing, rental schemes or purchase subsidies, and noted that housing barely featured in the campaign. Likud's D, the item's only one, rested on nothing more than keeping Mehir Lamishtaken. That left the item with no honest disagreement. It now asks where the state's housing effort should go: 'The state should build and own housing for long-term rent, rather than mainly subsidising home purchases.' Likud stays D, now on what it did in office: discounted target-price lotteries, half of them for reservists, and no rental programme. UTJ moves to D, because under Goldknopf the maximum purchase discount in priority areas doubled to NIS 900,000 and a grant was added for buying second-hand homes. The Democrats are A: they would require public housing in every new neighbourhood and build price-controlled rental complexes. Together is N, because its 100,000 long-term rentals would be built by private developers on incentives, and it also offers reservists a NIS 1 million purchase benefit. Yashar is N, with rental incentives and some purchase priority for reservists. Shas is N: MK Azoulay backed giving 7% of new construction to public housing, but Shas MKs also co-sponsored the bill letting public-housing tenants buy their homes at a discount. The Joint List is N, and Hadash with it: it wants more public building and rent caps, but also interest-free loans for first-time buyers. Yisrael Beiteinu stays N: as finance minister, Liberman renewed Dira Behanacha and taxed investors. Religious Zionism, Otzma Yehudit, Ra'am, Blue and White and Balad are '-': nothing on record addresses rental versus buying. With one A and two Ds the item now separates weakly, but every code rests on something said or done before the vote. Both Ds come from records in government, not platforms. Sessions saved under the old wording are cleared rather than resumed, so no answer to the old E4 is carried onto the new one.",
  },
  {
    items: "November scan, third pass · UTJ, Shas, Otzma Yehudit",
    issue: "From Hediot's party pages, pre-election evidence only. Shas moves E3 from D to A, since it would keep removing import barriers on food and cosmetics and cut regulation (Israel Hayom questionnaire, 17 September). It moves E7 from D to N: MK Azoulay said he would privatise or close the Israel Land Authority, which undercuts the D without being a party line. UTJ moves A7 from N to A on its written ynet answer, given by Goldknopf, to strengthen settlement in the homeland areas. Checked on 17 December 2026, and A7 is back to N. UTJ's 2026 list is led by Asher, so Goldknopf's words are only a lead (rules 35 and 37). The ynet piece (Yedioth Ahronoth and ynet's survey of the parties on Judea and Samaria, 28 September) has no written answer from UTJ. Its UTJ section is ynet's own summary: the party's views are divided, Goldknopf has attended settlement events, and neither half has a plan for the West Bank. The Goldknopf line stays here as a lead. Degel HaTorah's view on settlement is not recorded, and A3 stays '-' because Degel voted against the sovereignty bill. Otzma Yehudit moves E3, E6 and E7 from N to '-', and B1 with them (so too the drafted B15). Hediot found no position on taxes, wages, economic policy in general or the haredi draft, so N there was silence, not equivocation. The same rule moved UTJ's security block in the first pass. Ra'am's page changed nothing: it found no position on enlistment, Shabbat, kashrut or marriage, which is what its '-' cells already say.",
  },
  {
    items: "November scan, second pass · six more cells",
    issue: "Read from Hediot's party pages, which collect platforms, questionnaire answers and Knesset bills, again limited to evidence from before the vote. The Democrats move E3 from N to A: they would open the market to imports and end exclusive import deals (Israel Hayom questionnaire, 17 September). Religious Zionism–Zehut has no joint platform, so its economics cells follow the merge rule. E3 goes to A because both halves point the same way: Zehut would phase out customs and import quotas, and Religious Zionism would break up monopolies and cap market share. E7 and E1 go to '-' because the halves disagree. On land, Zehut would dismantle the Israel Land Authority and hand state land to the public while Smotrich wants to run it. On welfare, Zehut's flat tax and private National Insurance are a clear D, while Smotrich points to state money for hospitals. Yisrael Beiteinu moves A16 from '-' to N: responsibility for Gaza would pass to an agreed international body and Israel would keep freedom of action, which is a stated position between the item's two poles rather than silence. It also moves E1 from D to N, because its platform adds hospitals, medical posts and long-term care while saying nothing about taxes. One proposed change was not made. Likud's E4 D rests on nothing beyond keeping the Mehir Lamishtaken scheme, but it is the only D on E4, so recoding it would leave the item with no party disagreeing. Either the D stands until something better is found, or E4 needs rewording. E4 was reworded on 7 November; see the note above.",
  },
  {
    items: "November scan · 21 cells recoded from pre-election evidence",
    severe: true,
    issue: "A scan of the six thinnest seat-winning columns, using only votes, platforms and statements from before 27 October, so the promise that codings stand as they did on election day still holds; nothing said in coalition talks was used. Votes are the strongest evidence. On the death penalty for terrorists (final passage 30 March 2026, 62–47), Shas moves N to A: Deri voted in person and Shas also voted for the 2023 preliminary reading. UTJ moves to '-' because its halves split, Degel HaTorah for and Agudat Yisrael against. On the October 2025 sovereignty bill (A3) UTJ split again, Agudah for and Degel against, and goes to '-'. Yisrael Beiteinu, which voted for that bill and whose 4 October plan says to apply sovereignty in Area C, moves N to A. Together moves A3 from D to '-': Bennett, speaking as list chairman in June, said Area C will be part of the State of Israel, and Lapid has opposed annexation, so the merge rule applies. The audit rule does the most work in UTJ's column: the Jerusalem Post's guide says UTJ has developed no independent position on Gaza, Lebanon or Iran, so A4, A5, A6, A9, A10 and A15 move from N to '-'. N there was silence, not equivocation. UTJ and Shas also move to '-' on E5 because neither campaigned on defence spending. Yashar moves D2 from N to D, because its coalition terms exclude Ra'am and the Joint List, and A6 from '-' to N, because Eisenkot would prefer the PA to Hamas but has proposed no PA role. Likud moves C3 from A to N: Netanyahu dropped the override in 2023 and Likud declined Ynet's 2026 judiciary questionnaire, so the A rested on 2022. Yisrael Beiteinu's platform rules out an override clause and moves C3 from N to D, though Ynet's guide lists it as unstated. Shas moves A2 from A to N, because it opposes indefinite Israeli control of Gaza. Together's column gains four cells from the Hediot summary of its platform: a binding, funded climate law with sector targets (E8 to A), about 100,000 long-term rental flats, 40% of them discounted (E4 to A, the weakest of the four, since these are subsidised rentals rather than public housing), Bennett on there being no security without eliminating Hamas and fully demilitarising Gaza (A5 to A), and a Zionist-only alliance (D2 to D, which Lapid's 2021 government with Ra'am makes the most contestable cell here). The party's own site could not be read for this scan, so A1, A6 and A16 remain '-'. Sources: Times of Israel on the death penalty law; IDI on the haredi parties and the death penalty; Ynet on the sovereignty vote and on every party's judiciary position; the Jerusalem Post party guides for Yashar, Shas and UTJ; Arutz Sheva on Bennett and Areas A, B and C; the Jewish Chronicle on Beyachad; Hediot and The Petek party pages.",
  },
  {
    items: "Two parties added at filing, coded on nothing",
    severe: true,
    issue: "The published list of filed parties runs to seventeen and this bank had fifteen. The Reservists and the Economic Party, led by Yoaz Hendel, and Israel First are both on the ballot and were both absent, which is a worse failure than any miscoded cell: a wrong coding gives a voter a number that is off, a missing column gives them a ranking that silently omits something they can actually vote for, with no marker anywhere to say so. Both now exist as columns with no codings at all. That is deliberate and it is what the coverage machinery is for — a party at 0% is suppressed from the ranking and the grid and appears under insufficient position data, so the respondent is told the party exists and that the instrument cannot place it. Coding them from the news summaries available here would be the sourcing this project spent August removing. Both are unaligned because their bloc is unknown, not because they have declared themselves unaligned; Hendel's own record is anti-Netanyahu, and coding a bloc from a leader's history is the inference that stopped in August. Israel First is thinner still — the name is all that is currently known, including who leads it. The list also confirms three things already recorded: Unity is absent, so its withdrawal is right; Religious Zionism filed as Religious Zionist Party–Zehut, confirming the Feiglin merger; and Ra'am filed as the United Arab List. The registry now carries the ballot names.",
  },
  {
    items: "The Reservists · C3, and an N that earns the name",
    issue: "Coded N on whether a Knesset majority should override the Supreme Court, and worth naming because it is one of the few N codings in this bank that meets the standard the August audit set. N is supposed to mean affirmative evidence that a party is equivocal, not absence of evidence. Here the equivocation is the stated position: the party opposed the original Levin plan, says some judicial reform is necessary but cannot be imposed on the country, wants only reform carrying broad consensus, and has not said whether it accepts the scaled-back 2025 version. That is a party deliberately holding the middle of a question, which is exactly what N is for, and it stands in contrast to the 134 other N cells most of which are silence wearing a coding. Its C6 is a different matter and is coded A outright: it calls for a state commission of inquiry into 7 October, and in Israel that phrase names the mechanism C6 asks about rather than a general wish for accountability — the distinction the People of Israel note turns on.",
  },
  {
    items: "B15 · the case for promoting it just got stronger",
    issue: "The drafted enforcement item has been held for a bank revision on the grounds that it separated only one column, the Haredi Public Party, from B1. The filed lists changed that. The Reservists and the Economic Party is built on the enforcement dimension specifically — evasion equated in law with desertion, sanctions running to the vote, welfare, a driving licence and the right to leave the country — and sits at the opposite pole from the Haredi Public Party, which wants haredim serving and opposes compelling them. B1 collects both of those as agreement, and People of Israel, which demands a conscription law as a coalition condition but has said nothing about penalties, sits between them and is coded '-' on B15 for that reason. Three ballot parties now differ on a dimension the live bank cannot express. Against that: promoting it moves every coverage denominator, ends every saved session and reopens the clustering check, and this bank has already taken three storage bumps in a month. The judgement is no longer that the item is thin; it is whether another mid-cycle addition is worth it, and that is a decision to take deliberately rather than by accumulation.",
  },
  {
    items: "The N sweep · 134 cells, and where they are",
    severe: true,
    issue: "Scoped now that the audit's first task can begin. There are 134 N codings across the fifteen ballot columns, a little over a quarter of every party-item cell, and each has to answer whether there is affirmative evidence the party is genuinely equivocal or whether N is standing in for silence. The concentration says where to start. United Torah Judaism carries 20, almost all of them across security and economics, which is the shape of a party that has no stated position on those questions rather than a considered middle one. Yashar has 17 even after four moved to '-' in August. Yisrael Beiteinu has 15, Likud and Blue & White 13 each. By block, security holds 40 and economics 38, and those are precisely the blocks where a small or single-issue party says nothing. Two things follow. The sweep is a research task and not a code change: every one of those cells needs a source consulted, and reclassifying them from the armchair would replace a false centrism with a false silence. And the parties most affected are large ones — UTJ, Likud, Yisrael Beiteinu — so unlike the August pass, which moved thin columns, this one will move coverage and axis positions for parties that rank near the top of real results.",
  },
  {
    items: "Unity (HaAchdut) · withdrawn",
    issue: "Not running, confirmed September 2026. The registry entry for this column ended with an instruction to verify the list still existed at filing, because Likud breakaways have a mixed survival record, and it did not survive. Withdrawal is handled differently from suppression and the difference matters to a voter: a suppressed party is one the bank knows too little about and still shows, under insufficient position data, while a withdrawn one is not a choice and must not appear at all. It is out of the ranking, the grid, the intro list and every diagnostic, and it is still in the registry and in the coding matrix, struck through, because deleting it would erase both the work and the judgement. The practical effect is small — it was never more than 34% coded and the coverage rule had suppressed it from the ranking for a month, so the floor was right about this column before the news was. Two lessons for the columns still standing: the Haredi Public Party and People of Israel are new lists at similar coverage and either could go the same way, and the September revision now has one confirmed case of a party that had to be removed rather than re-coded.",
  },
  {
    items: "All Together rows",
    severe: true,
    issue: "Together HAS now published a platform, at be-yahad.org.il/en/plans, and this column has not been re-coded against it. That is a materially different admission from the one this note used to make, and a worse one: coding a column from press statements is defensible while no document exists and indefensible once one does. Two sections have since been read in — education and ageing — and B3 is the only cell they settle, the first in this column sourced to the party's own document. Every other cell is still derived from Yesh Atid's prior platform plus Bennett's public statements, and the two diverge — on religion-state and settlements, and, as of the August reporting on Bennett's security thinking, on the Palestinian state and the Palestinian Authority as well. That is the whole security core of the bank, so the divergence can no longer be described as confined to two blocks. The column is nonetheless coded on every item and therefore ranked in full, which is the exposure: the riskiest column in the bank is not the one the coverage floor suppresses. Reading the rest of the platform in is the highest-value single task outstanding on the bank, ahead of the sixteen flagged Joint List cells, because this column is ranked and that one is a merge artefact. The sections that matter most are the ones the education plan does not touch: security, Gaza and the Palestinian Authority, where A1, A6 and A16 remain the exposure.",
  },
  {
    items: "All Yashar rows",
    issue: "Eisenkot's positioning is deliberately broad, and N was doing duty for that broadness in cells where the party had simply said nothing. A5, A6, A9 and A10 are now '-' rather than N, which is what this note had recommended and had not acted on; coverage reads 92% and is honest rather than 100% and flattering. A1 is no longer one of them: asked directly in August about the two-state solution, he called anyone still thinking about it after 7 October delusional, and the cell moved from N to D. The same interview confirms three cells that were already coded — A7, A8 and C9 — since he called E1 a mistake costing Israel internationally, described settler violence as endangering the settlement movement, and named the transfer of the police to Ben Gvir and COGAT to Smotrich as the reason the IDF lost control of the West Bank. It is the first substantial evidence this column has had, and the direction of travel is that fewer of its N codings will survive contact with an interview, not more.",
  },
  {
    items: "N versus '-' · the distinction the scoring engine depends on",
    severe: true,
    issue: "N and '-' are not interchangeable and were being used as though they were. N maps to direction zero, which means a respondent answering neutral scores full agreement with it, a respondent answering either way scores half, and the cell counts toward the party's coverage. '-' leaves the denominator entirely. So an N standing in for an unknown does not merely fail to inform — it manufactures a centrist position and then rewards a centrist respondent for matching it. The Yashar note had said for months that A5, A6, A9 and A10 were N for want of evidence rather than because the party is equivocal; those four are now '-', and Yashar's coverage reads 92% instead of a false 100%. Together loses A1, A6 and D2 on the parallel argument below. What has not been done is the sweep: every remaining N in every column should be made to answer whether there is affirmative evidence the party is genuinely equivocal, and any that cannot should become '-'. That audit is worth more than any new item, and it is the first task of the September revision.",
  },
  {
    items: "A1, A6, D2 (Together) · divergence is not compromise",
    severe: true,
    issue: "Coding a merged list N where its components disagree asserts something specific: that the ballot entity has adopted a compromise. Where Bennett and Lapid have opposite public records and the list has published nothing resolving them, the true statement is that nobody knows what Together's position is, and that is '-'. A1 and A6 were coded D from Bennett alone and D2 was coded N under the merge rule; all three are now '-'. The effect is smaller than the argument implies and the difference is worth stating: it moves three cells, not forty, because only three are documented divergences. The rest of the column is inferred from Yesh Atid's prior platform where Bennett agrees or is silent, which is weak sourcing but not unresolved disagreement, and the rule does not reach it. Coverage falls from 100% to 94%. The published platform is what refills these, one section at a time.",
  },
  {
    items: "A3, A4 (Likud)",
    issue: "Likud's platform and its leadership's operative policy diverge on annexation and Gaza resettlement. Coded to the stated party position.",
  },
  {
    items: "A5 (all columns) · swapped to the durable wording",
    severe: true,
    issue: "Replaced a hostages item made obsolete when the last remains were returned in January, and has now been replaced in turn. The live wording asked about accepting the Board of Peace's phased disarmament plan and was the most perishable item in the bank by design: Hamas accepted the roadmap framework, Israel rejected the present sequencing, and force deployment moved into negotiation, so the row was about to describe a proposal nobody was still arguing about in those terms. A5_VARIANT is now durable — Israeli forces should withdraw from Gaza only once Hamas has completely disarmed — which measures the same cleavage, sequencing, without depending on one plan surviving under one name. Swapped before the live wording became false rather than after, and before the validation round rather than during it, which is the only cheap moment to do it."
  },
  {
    items: "Item selection · the ruler and the thing measured",
    severe: true,
    issue: "A standing methodological limit, recorded because it cannot be fully fixed from the inside. Several items exist, or sit where they do, because of what they did to party placement. A13 was added because The Democrats, Ra'am and the Joint List had collapsed onto one security coordinate; D7 was added to break another collapse; A14 sits on security and B14 on religion partly because the other placement would have put a party somewhere its politics says it does not belong. That makes party placement both an input to the instrument and an output of it, and the risk is circular: expect parties to differ, add items that make them differ, then report that they differ. The defence is not the same in every case. For A14 and B14 the argument is about which construct the item measures — Temple Mount prayer is a sovereignty assertion rather than a measure of religiosity, and the evidence that the other placement was wrong is that it scored the strictest rabbinic position as secular. That is abductive, not circular. For A13 and D7 the honest description is that a collapse prompted the search and the construct argument was made afterwards. A13 is the one to watch: condemning attacks on soldiers without qualification does distinguish the Arab parties, but a respondent can oppose the occupation, condemn the attacks and remain thoroughly dovish, so whether it belongs on the security axis is genuinely open. The test is item-axis correlation against real respondent answers, which is one of the things the collection endpoint exists to make possible and which no further argument substitutes for. Until that data exists, discrimination is a secondary criterion for keeping an item and is not evidence that it measures what its block claims.",
  },
  {
    items: "B1 (Otzma Yehudit, Religious Zionism)",
    issue: "Both are coded N because both voiced support for haredi conscription in principle while voting to protect exemptions. August reporting tested that. Smotrich is described as backing the ultra-Orthodox campaign to enshrine mass exemption in legislation, to the reported disillusionment of national-religious voters, and Religious Zionism was moved to D on that basis. The change was reverted after the §4.6 clustering check failed: coding it D makes Religious Zionism agree with the haredi parties on all fourteen religion items, putting it at religion 100 alongside Shas and United Torah Judaism and drawing all three on one point of the grid. A religious-Zionist party is not a haredi one, and the collapse was the instrument saying so. The better reading is the one §7 already applies to Likud on A3 and A4: backing an exemption bill his own base is angry about is coalition management, and the party's stated position on service has not moved. N survives, now with evidence considered rather than merely asserted."
  },
  {
    items: "B3 (Together) · the first cell read off the platform",
    issue: "Confirmed from the party's own education plan rather than inferred, which no other cell in this column can say. Its fourth plank — one nation, one state education system — ends state funding for partisan systems, institutions exempt from regulation and separatist sectoral schools, and requires 60 percent of the curriculum to be the national core. A was already the coding and the platform is stronger than the coding: B3 asks whether funding should be conditional on teaching the core curriculum, and Together's position is a mandated proportion, not a condition. Worth recording for the September revision that the item names yeshivot specifically while the policy actually on offer covers every non-state-supervised stream, haredi and Arab alike. That distinction changes nothing for Together, which is A either way, but it is the sort of narrowing that makes an item easier to answer and less accurate about what is being proposed.",
  },
  {
    items: "E1 (Together) · the cell the platform pushes hardest on",
    issue: "Left at N, and it is the least comfortable N in the column. Together's ageing plan is a large and specific welfare expansion: pensions indexed to wages rather than prices, differential increases for some 350,000 seniors with the poorest pensions doubled, wider property-tax and electricity discounts, higher nursing benefits, funded dementia and loneliness programmes, and an indexed Holocaust survivors' allowance. Read as willingness to spend on health and welfare that is plainly A. The item is not only about willingness to spend. It asks about spending more even where that requires higher taxes, and the same platform runs the other way on the funding side — market opening to cut food prices, further privatisation — and never proposes a tax rise. A party promising both is what N is for, and it is what Blue & White is coded for the same reason. Recorded for September alongside the B3 observation: the conditional clause is the whole difficulty. An item that bundles a spending preference with a tax preference cannot code a party that holds one and not the other, and this platform is the clearest case in the bank of a party that does.",
  },
  {
    items: "D2 (Together)",
    issue: "Bennett governed with Ra'am in 2021 and has since ruled it out; Lapid has not. Coded N for the merged list.",
  },
  {
    items: "A1, A6, A9 (Together)",
    severe: true,
    issue: "August press analysis of Bennett's security thinking is the fullest account of a Together position yet published, and it is still an account of Bennett rather than of the list — written largely in the subjunctive, as what he would say, with few direct quotations. Read as evidence about Bennett it confirms A8 and A10 firmly: he treats settler violence as a strategic cost and locates his diplomacy in Cairo rather than in talks with Hamas. It puts pressure on two other cells without settling either. A6 is coded D, but he is reported as willing to give the Palestinian Authority some role in Gaza while declining a full PA return — which is neither the item's agreement nor a flat refusal. A9 is coded A, and he is reported as responding to an American veto on overt strikes by shifting the Iran file back to the Mossad, which is the tactic of someone working inside the constraint rather than through it. Neither is changed here, for the reason the D2 note already gives: on exactly these questions Bennett and Lapid have opposite public records, Lapid having endorsed both a Palestinian state and a PA return to Gaza, and the merge rule resolves a genuine divergence to the less committal value. Coding A1 and A6 from Bennett alone would silently make the merged column mean its leader. Whether the list has actually adopted his line is the single most valuable thing a Together platform — or a Together tester — could settle.",
  },
  {
    items: "A16 (all columns) · rewritten after it was found wrong",
    severe: true,
    issue: "The first wording asked whether security control should pass to a force of Arab and Muslim states, and it was wrong twice. The stabilisation force actually under discussion is not Arab and Muslim — Albania, Indonesia, Kazakhstan, Kosovo, Uganda and Burundi are among those named — so the phrase attached an identity cue to a proposal that does not carry one, which is the §5 failure this bank exists to catch. And the force does not receive security control: the roadmap has it monitoring the ceasefire, supporting demilitarisation and training police, while Palestinian civilian police do the policing. The row compressed three actors into two and would have produced coding errors from sources that were themselves correct. The rewrite names the institutional choice instead — Palestinian policing under international backing against permanent IDF control — and survives changes in which countries contribute troops. What must not survive is the original justification. A16 was defended partly as the row that finally gave Together a security signal and partly on discrimination, at 72% of party pairs. Under the corrected wording Together is '-', because Bennett's stated mechanism is Egyptian troops rather than Palestinian police and the list has resolved nothing, and discrimination has fallen to 57% because five columns now honestly say nothing. The item stands on the one ground that was always the real one: nothing else in the bank asks who polices Gaza."
  },
  {
    items: "A16 (Likud, and the columns that went silent)",
    issue: "Likud is the only matrix column on the disagreeing side coded from statement rather than inference: its insistence on permanent Israeli freedom of action in Gaza is stated and repeated, so D is safe. Yisrael Beiteinu was D in the first version, on Liberman's standing argument that international forces do not fight — which he has made about UNIFIL for two decades and has not made about this structure. Under the rule that an unevidenced position is '-' rather than a guess it is now '-', and Shas and United Torah Judaism went the same way: neither has addressed who polices Gaza, and neither is plausibly equivocal about it rather than simply unasked."
  },
  {
    items: "Religion-and-state block (Ra'am, Balad)",
    issue: "Coded as no position on intra-Jewish religion-and-state questions. Correct, but it thins Ra'am's religion axis to three items — which is why its grid marker is drawn as low-confidence. Balad's silence is absorbed by the Joint List merge, which is that rule's single largest effect.",
  },
  {
    items: "The Joint List merge",
    severe: true,
    issue: "The technical-bloc structure means the merged column overstates unity on religion-and-state and economics, where all but one of the flagged and divergent cells fall. The exception is A13, added after validation, which is the first security item to divide the components — so the spec's claim that the three are genuinely identical outside those two blocks held partly because the bank had not asked the question. This note used to end by saying to re-examine once the joint slate was published. It now has been, and the re-examination has not been done: sixteen cells are flagged in the matrix as the merge doing interpretive work rather than reading a position off a platform, and every one of them is a cell a published slate could settle. Ten are component positions, where one component is coded and the other silent — B2, B3, B5, B6, B7, B8, B9, B11, B12 and B14. Six are divergences resolved to the less committal value — A13, B4, B10, B13, E3 and E8. The list's own ordering is the evidence to read them against, since it shows whose positions carry weight, and none of that has been read in here.",
  },
  {
    items: "Economy block (Otzma Yehudit, Religious Zionism)",
    severe: true,
    issue: "Economic positions are thin and subordinate to other commitments, and several N codings were already low-confidence. The Religious Zionism half of that got worse in August: the list merged with Moshe Feiglin's Zehut, with Feiglin at number two, and Zehut's defining feature was economic libertarianism — free markets, privatisation, a minimal state — which is not Smotrich's record as finance minister. E1, E3 and E7 are coded N for Religious Zionism, and the N in each case rests on thinness rather than on evidence the party is equivocal, which is precisely what the audit says N must not do. They are not recoded here. The Together case that produced the rule had documented divergence — Lapid on the record against Bennett on a named question — where this is divergence inferred from two parties' traditions, and inferring a disagreement is not better than inferring a position. What is recorded is that these three cells are now the clearest candidates in the bank for the September sweep to '-', and that the merged column has not been re-read since the merger. Nothing about the alliance touches territory or religion-and-state, where Feiglin and Smotrich agree and Feiglin's Temple Mount activism makes A14 better sourced than it was.",
  },
  {
    items: "All Unity (HaAchdut) rows",
    severe: true,
    issue: "Named Unity — HaAchdut in Hebrew — in August, having been launched on 6 August as an unnamed Erdan–Edelstein list. Naming a party does not give it a platform: 66% of items are still unstated (33 of 50), and most of the sixteen coded cells are inferred rather than stated. To be re-coded entirely once a platform exists. Also verify the list still exists at filing — Likud breakaways have a mixed survival record.",
  },
  {
    items: "All Haredi Public Party rows",
    severe: true,
    issue: "Codings rest on press reporting of the party's platform rather than on a published manifesto, which is a weaker source than most columns here and should be re-read against the filed list. Three cells are stated policy and twelve are inferred, which is the worst stated-to-inferred ratio in the bank and the reason the column is suppressed rather than ranked. B1, B3 and E2 are the party's own planks — conscription, core curriculum, and the money that sustains full-time study. The rest of the religion-and-state block follows Shas and United Torah Judaism exactly, on the reading that a reform faction within ultra-Orthodox society is quarrelling about integration into the state and not about halakha. That reading is the load-bearing judgement here: if the party turns out to differ from the haredi parties on the Rabbinate or on Shabbat, twelve cells are wrong at once. Security, institutions and national identity are left unstated rather than inferred from United Torah Judaism, which is the line between a thin column and a fabricated one.",
  },
  {
    items: "E2 (Haredi Public Party) · resolved",
    issue: "Coded D, against Shas and UTJ at A, and previously flagged as the cell most likely to be wrong: economic reform might have meant redirecting subsidy rather than cutting it, which would make the honest coding N. Reported platform detail settles it. The traditional haredi parties demand daycare and student subsidies stay intact regardless of whether men enlist; this party wants funding restructured to incentivise service and workforce participation, and describes the existing arrangement as locking families into state-subsidised poverty. E2 asks whether stipends for full-time yeshiva students should be increased — the exact category it wants to stop funding unconditionally. D stands, and it is now sourced rather than inferred.",
  },
  {
    items: "All People of Israel rows",
    severe: true,
    issue: "The thinnest column in the bank and the weakest-sourced. Ofer Winter launched Amcha Yisrael in Jerusalem on 25 August 2026, and these eight cells come from reporting of that launch speech rather than from any platform — half of them are flagged inferred for that reason. Four were said outright: there can never be a Palestinian state (A1), integrating the haredim into the IDF (B1), a right-wing government of Zionist partners with the Arab parties rejected (D2), and the Zionist frame running through the speech (D7). Block C is empty on purpose: a significant change in the justice system is a direction, and every institutions item asks about a mechanism. Religion-and-state and economics went unmentioned. At 17% coverage the column is suppressed, which is the correct outcome for a party three days old — it belongs in the published matrix so a reader can check it, and nowhere near a ranking.",
  },
  {
    items: "A4 (People of Israel)",
    issue: "Coded N on resuming Jewish settlement in Gaza, following the precedent already set for Noam rather than the party's general direction. Winter said the only solution in Gaza is Palestinian emigration and that an enemy will pay a heavy territorial price — territorial maximalism, and a reader could reasonably expect A. But the bank settled this question once already: campaigning on Gaza resettlement earns A, not campaigning on it earns N, even for a party that would not oppose it in principle. Winter campaigned on emigration and said nothing about settlement. Applying the rule consistently is worth more here than squeezing the last drop of signal out of a launch speech.",
  },
  {
    items: "Ra'am (D1, D7, C9)",
    issue: "Resolved, and resolved against the recoding. This note used to say that Yoav Segalovitz's move to Ra'am came with a precondition that the party recognise Israel as a Jewish state, and that if adopted D1 would flip and D7 move with it — the most consequential single recoding the bank was holding open. He has joined and is running, and he describes the terms himself: he has no intention of changing Ra'am and Ra'am will not change him, and the cooperation rests on trust, on recognition of their differences, and on working together despite a history neither pretends away. That is a statement that the positions are intact and the difference acknowledged, which is the opposite of the precondition being met. D1 stays D and D7 stays N, now on the record of the person the story was about rather than pending his arrival. C9 is untouched by any of this and remains open. Keep all of it apart from Ra'am's separate confirmation that it will not seek recognition of a Palestinian state as a coalition condition: recognising Israel as a Jewish state and declining to demand a Palestinian one are different commitments touching different items, and they are adjacent enough to be merged by accident. Neither settles the other, and neither has now moved a cell.",
  },
  {
    items: "D2 (all columns)",
    issue: "Coded from the pre-Segalovitz landscape, and now the most volatile cell in the matrix for a second reason. D2 asks whether Arab parties are legitimate coalition partners, and it is coded on every column except Ra'am's. Ra'am has confirmed it will not seek recognition of a Palestinian state as a condition of entering a coalition, which removes the obstacle on its own side and leaves the question entirely with the other parties. None of them has moved, so none of their cells has been recoded — coding what a party might do once an obstacle is gone would be inventing a position rather than recording one. These are the cells to watch between now and filing.",
  },
];

/**
 * §4.7 pre-launch validation, run against the codings themselves.
 * The §4.6 smoke test reproduces the expected clustering in most respects —
 * Otzma Yehudit and Religious Zionism top-right, the haredi parties top-centre,
 * Likud upper-right, Yisrael Beiteinu lower-right — and fails in two places.
 * Both failures are recorded here rather than fixed by moving coordinates.
 */
export const INSTRUMENT_NOTES: Note[] = [
  {
    items: "A13, D7 — items added after validation",
    issue: "The first run of the §4.6 check found the security axis coding The Democrats, Ra'am and the Joint List identically on all twelve items, so all three sat at exactly the same point and the axis carried no information about the largest difference between them. Two statements were added rather than the coordinates adjusted. A13, on whether attacks on soldiers should be condemned without qualification, separates them on security. D7, on the legitimacy of Zionism, does the same on national identity — and belongs there rather than on the security axis, since The Democrats are both Zionist and dovish and an item that scored those together as hawkishness would wreck the horizontal axis. Both collapses are now resolved.",
  },
  {
    items: "A13 · low discrimination, high value",
    issue: "A13 is the most lopsided statement in the bank: eleven of the thirteen ballot entities agree with it. Read by variance alone it looks like a dead item. It is not — it is one of only two things preventing an axis collapse, which is why the diagnostics report both numbers. An item almost everyone agrees with can still be the only thing holding two parties apart, and cutting it for low variance would undo exactly that. Among respondents, rather than parties, it should divide sharply.",
  },
  {
    items: "A13 · the Joint List merge",
    severe: true,
    issue: "A13 is the first item to divide the Joint List outside religion-and-state and economics. Hadash–Ta'al is coded N and Balad D, so the merged column resolves to N. The spec's observation that the three components are 'genuinely identical' on security, institutions and national identity held only because the bank had not yet asked the question that divides them. That is worth saying plainly: the unity the merge appeared to show was partly an artefact of the item set.",
  },
  {
    items: "The Joint List · confirmed, and what that settles",
    issue: "Hadash–Ta'al and Balad are now confirmed to be running together. Nothing in the codings changes, but a structural question closes: until now the alliance could have collapsed, and had it done so both would have become ballot entities in their own right and the merged column would have ceased to exist. The party registry is built to absorb exactly that, and it no longer has to. What follows is that the merge rule stops being a provisional convenience and becomes a permanent property of the ballot — which raises rather than lowers the standard the flagged cells have to meet, because they will still be there on election day.",
  },
  {
    items: "The Joint List · Balad's silence is now a settled limitation",
    issue: "Balad takes no position on intra-Jewish religion-and-state questions, and the merge absorbs that silence into a ballot column. While the alliance was provisional this was an artefact that might have dissolved; with the slate confirmed it will not. The concrete consequence is worth stating for what it costs a respondent rather than what it costs the matrix: someone whose views sit closest to Balad specifically cannot see that in the headline ranking, because Balad is not a thing anyone can vote for and its distinctive positions are averaged into a column it shares with Hadash–Ta'al. The component readout below the ranking is the only place that difference surfaces, which is the reason it exists and the reason those columns stay published.",
  },
  {
    items: "The Haredi Public Party · the cut nothing else made",
    issue: "Until now every haredi column in the bank sat on the same side of B1 and B3 — against conscription on the same terms, against conditioning yeshiva funding on the core curriculum. Those are the two items block B is built around, and having no haredi party opposed to the haredi position on them meant the religion axis could not distinguish a respondent who is observant and pro-integration from one who is simply secular. The Haredi Public Party is the first column to make that cut. It is worth having even suppressed: it changes what the two items mean, and it puts a party on the A side of both that a haredi respondent could actually recognise.",
  },
  {
    items: "B1 · what the item conflates, for one party only",
    severe: true,
    issue: "B1 asks whether haredi yeshiva students should be subject to the draft on the same terms as other citizens. For every other column that is one question, because supporting haredi enlistment and supporting equal legal compulsion are the same position — the parties that want haredim serving also want the exemption ended, and the parties that do not want neither. The Haredi Public Party splits them. It supports integrating haredi men into the military and wants state funding restructured to incentivise service, while arguing that aggressive external coercion — the legal and financial sanctions the secular opposition parties favour — fails, and that the change has to be driven from inside the community. Coded A, because on the direction the item measures it is the only haredi column that wants haredim in uniform. N was considered and rejected: it would place the party beside Otzma Yehudit and Religious Zionism, which are N for the opposite reason — support in principle while voting to protect exemptions — and merging those two positions would be a worse error than the imprecision it fixed. The honest statement is that the cell records the enlistment half of the item and is silent on the compulsion half, and that no cell in this bank can show the difference.",
  },
  {
    items: "People of Israel · Arab citizens in, Arab parties out",
    issue: "D2 is the best-sourced cell in this column and it is sourced twice — Winter promising a right-wing government with as many Zionist partners as possible, and Yoseph Haddad, the party's Arab-Israeli candidate for public diplomacy minister, attacking the Arab parties for representing Gaza, Jenin and Ramallah rather than their own communities. What makes it worth a note is the pairing: the same party runs an Arab candidate for the security cabinet, cites Arab soldiers, and campaigns on connecting Arabs who want the good of the country. Arab citizens in, Arab parties out. That is a real and coherent position, it is held by a party on the ballot, and D2 captures it exactly — which is unusual enough to record, since most of the notes here are about things the bank cannot express.",
  },
  {
    items: "G1 · an item whose frame does not fit a new party",
    issue: "G1 asks whether an Arab party should be willing to join a coalition led by a Zionist party. The frame assumes Arab political representation runs through Arab parties, which for every column coded so far it does. People of Israel's whole proposition is that it should not: Arabs in the security cabinet, on a Zionist list, with the existing Arab parties rejected as unrepresentative. Neither A nor D records that, so the cell is left as no position. The coding is not the problem — the item's frame is, and it is worth saying so rather than forcing an answer that would misreport the party in either direction.",
  },
  {
    items: "A15 · Gaza emigration, added mid-cycle",
    issue: "The bank asked nothing about encouraging the emigration of Gaza's population while three ballot entities campaigned on it — Otzma Yehudit, Religious Zionism, and People of Israel, for which it is the central Gaza plank. A compass silent on a position that openly held is not describing the choice in front of voters, so the item was added rather than deferred to September. It earns its place on the numbers as well as the principle: it separates 68% of party pairs, above A4's 64%, and it is the sole thing keeping one pair off an identical security coordinate. A4, on whether Jewish settlement in Gaza may resume, is the adjacent item and a genuinely different question — the two rows differ on Yashar, Yisrael Beiteinu, Unity and People of Israel. Adding it mid-cycle cost a storage-key bump to v4, which ends every session saved before it: a resumed session would have produced a result computed over a questionnaire the respondent never saw. Coverage denominators moved from 48 to 49 for every column and no party crossed the 70% floor.",
  },
  {
    items: "A gap the bank now has: how to enforce conscription, not whether",
    issue: "With a haredi party arguing for enlistment by incentive and against enforcement by sanction, the live argument in Israeli politics has moved to a question the bank does not ask. Nothing here separates a respondent who wants haredim drafted and penalised for refusing from one who wants them drafted through funding incentives and communal persuasion — B1 collects both as agreement. An item on the enforcement mechanism would make a cut that currently exists nowhere: it would put the Haredi Public Party on one side, Yisrael Beiteinu and The Democrats on the other, and Shas and United Torah Judaism opposed to the premise of both. It is not added here, because adding an item shifts every party's coverage denominator, forces a storage-key bump that invalidates in-flight sessions, and re-opens the §4.6 clustering check — a decision that belongs to a bank revision rather than to a party edit.",
  },
  {
    items: "People of Israel · a coalition condition from the other side",
    issue: "Winter has endorsed Netanyahu continuing as prime minister, which moves this column from unaligned to the pro-Netanyahu bloc and F1 from N to A. The registry entry named that trigger in advance and it has fired cleanly. He attaches a condition — he will not enter a coalition until a universal conscription law passes — and that moves no coded cell. The Ra'am note below sets out the reasoning from the opposite direction: Ra'am declining to demand recognition of a Palestinian state did not change what it thinks Israel should do, and Winter demanding a conscription law does not change what he thinks about conscription. B1 already recorded him wanting haredim drafted, from the launch speech, and elevating that to a precondition demonstrates the position rather than altering it. The pair of cases is worth keeping together because they are the same distinction from either end, and because the bank cannot express either of them: a party's coalition conduct and its platform are different things, and only one of them is coded. B15, the drafted enforcement item, stays '-' for this column. A universal conscription law says who is obliged to serve, not what happens to those who refuse, and that gap is the whole reason B15 exists. The same applies to his merger criterion, which is that partnerships will only be made with new and clean people — meaning nobody who was a sitting politician on 7 October 2023. It is an accountability posture and it is not a position on C6, which asks for a state commission of inquiry with a judicially appointed chair. The test that pins this column's empty institutions block says a direction is not a mechanism, and this is the case it was written for: wanting the people responsible out of politics and wanting a judicially chaired commission to establish what they did are different commitments, and the right has generally supported the first while resisting the second. Block C stays empty. The criterion does sit oddly against the endorsement, and the oddity is the party rather than the coding: the man he endorses for prime minister was himself a sitting politician on 7 October and so fails his own partnership test. Read together they say he wants Netanyahu at the top of a government built from people who were not there, which is a coherent position and a narrow one. It also bears on whether this column survives to the ballot at all. Small new lists are usually absorbed, and Winter has publicly disqualified the obvious absorbers — Likud, Otzma Yehudit and Religious Zionism are all led by ministers who were in office that day. That makes the column more likely to persist than the base rate suggests, which is a reason to keep coding it rather than wait.",
  },
  {
    items: "A1 · Ra'am, and what a coalition condition is not",
    severe: true,
    issue: "Ra'am has confirmed it will not seek recognition of a Palestinian state as a condition of entering a coalition. A1 asks whether Israel should accept the establishment of a Palestinian state as part of a wider regional normalisation, and Ra'am is coded A on it. The cell does not move. A1 asks what Israel should do; the confirmation is about what Ra'am will not demand, and the gap between those two is Ra'am's entire strategy since 2021 — park the national question, join on civic terms, extract material gains for the constituency. A party can hold a position and decline to make it a precondition. Coding A1 as D would assert the party opposes a Palestinian state, which nothing supports. N was the defensible alternative and was rejected: it would record a change in coalition conduct as a change in stated policy, where §7's rule is to code the stated position and document the choice. The D8 note already settled the neighbouring case — the matrix records positions, not reasons — and this is the same shape: positions, not preconditions. What the bank cannot show is that a party's coalition behaviour and its platform can point different ways, which for Ra'am is the most important thing about it.",
  },
  {
    items: "G1 · the same confirmation, where it does land",
    issue: "G1 asks whether an Arab party should be willing to join a coalition led by a Zionist party, and codes Ra'am A against the Joint List's D — the sharpest divide between them in the bank, and the reason the item is asked at all. Ra'am declining to make a Palestinian state a coalition condition is that cell being demonstrated rather than changed. Nothing is recoded; the coding is simply better sourced than it was. This is also the answer to why G1 is unscored: it measures coalitionability rather than ideology, and the confirmation is a coalitionability fact that leaves every ideological cell where it was.",
  },
  {
    items: "The Haredi Public Party · confirmed running",
    issue: "Confirmed to be contesting the election. Nothing structural follows: the column was already coded and already suppressed at 31% coverage, which stays correct, and confirmation is not polling, so the threshold caveat stands. Its one real effect is on the drafted B15 item, whose recorded objections included that the party might simply not appear. That half retires — though confirmed is not filed, and the deadline is still weeks away — while the other half stands untouched: B15 is B1's row with one cell changed, and that cell belongs to a column coded from press reporting. B15 stays held for the September bank revision regardless, because it was never held on this question.",
  },
  {
    items: "The Haredi Public Party · it is UTJ with three flips",
    issue: "Said plainly rather than left for a reader to notice: across the fifteen cells coded, the column is identical to United Torah Judaism except on B1, B3 and E2. That is what the party is by its own account — an internal reform faction, not a new religious tendency — so the resemblance is a finding rather than a coding failure. It does mean the column carries almost no independent information outside those three cells, and that a respondent matching it closely is really matching UTJ. The coverage floor keeps it out of the ranking, which is the right outcome for a column whose distinctiveness rests on three items.",
  },
  {
    items: "Unity (HaAchdut) · two name collisions",
    issue: "The Erdan–Edelstein list is now named Unity, and the name lands awkwardly twice. First, the recalled-vote question offers National Unity, which is Gantz's 2022 list and a different party — that option keeps its name because it has to match what was on the 2022 ballot, so the compass now shows a reader two similar names for unrelated parties. The party is therefore carried here as Unity (HaAchdut), with the Hebrew doing the disambiguating. Second, F2 asks about preferring a broad national-unity government, which is the standard term for a government type but can now read as a question about the party. The wording is kept: national-unity government is the term Israeli politics actually uses, F2 is unscored, and renaming a concept to avoid a party is how you end up describing neither. It is the first thing to check if testers stumble on it.",
  },
  {
    items: "D7 · United Torah Judaism",
    issue: "Coded N, not A. Agudat Yisrael was historically anti-Zionist and Degel HaTorah non-Zionist; United Torah Judaism participates fully in the state without affirming Zionism as an ideology. The single item that separates it from the rest of the Netanyahu bloc is therefore not a security question but Zionism itself. Defensible either way, and the most interesting cell added in this revision.",
  },
  {
    items: "D7 · Ra'am",
    issue: "Coded N, and this is one of the few N codings in the bank that survived the August audit unchanged and came out better sourced. Ra'am is a non-Zionist party that has deliberately avoided fighting this question, in contrast to Balad, which campaigns on it. The audit's rule is that N must mean affirmative evidence of equivocation rather than absence of evidence, and a Jewish candidate joining the list on terms he describes as recognition of their differences — neither side changing the other — is that evidence: the ambiguity is being maintained deliberately and in public, not merely unexamined. Still a cell to re-read against the filed list, but no longer the first one.",
  },
  {
    items: "Religion block · Yashar",
    issue: "Yashar plots at −60 on the religion axis rather than near the origin. This is not obviously an artefact to correct. Eisenkot's party has published no platform, and its five coded religion-and-state cells all lean secular while the other five are genuinely unstated — a party that has said little, and has leaned one way in the little it has said. The compass reports the stated positions and nothing else. Whether the silence is strategy or an absence of settled policy is a question about the party, not about the instrument.",
  },
  {
    items: "Religion block · Ra'am",
    issue: "Ra'am is coded on three of ten religion-and-state items, which places it at +67 — far above the 'slightly above the secular half' the spec anticipates. The marker is drawn as low-confidence for this reason.",
  },
  {
    items: "A14 · why the Temple Mount sits on the security axis",
    issue: "Otzma Yehudit and Religious Zionism agree, Shas and United Torah Judaism disagree, Likud is neutral — a cut nothing else in the bank produces. It is nonetheless coded on security rather than religion-and-state, because the haredi parties oppose Jewish prayer there precisely by holding the strictest rabbinic position: the Chief Rabbinate and haredi authorities forbid entering the compound at all. On the religion axis the item would have driven the two most religious parties toward the secular pole. As a sovereignty assertion, agree reads correctly as hawkish.",
  },
  {
    items: "B11 · the Western Wall agreement, and Likud's N",
    issue: "Signed in 2016, frozen in 2017 under haredi coalition pressure, never enacted. Likud is coded N rather than D because the freeze was an act of coalition management that the platform never repudiated — the §7 rule of coding the stated position and documenting the choice. It is the item most likely to separate a reader's intuitions about Israeli religious politics from the way those politics actually run, since it matters more to Jews outside Israel, most of whom are not Orthodox, than to Israelis.",
  },
  {
    items: "Block G · items that load on no axis",
    issue: "Three statements are coded and reported but never scored. G1 measures whether an Arab party should be willing to join a Zionist-led coalition — coalitionability rather than ideology, and the sharpest Ra'am/Joint List divide there is. G2 asks whether the electoral threshold should be raised, which parties answer from self-interest: it is the only configuration in the bank where Otzma Yehudit and Balad land on the same side. G3 asks about acknowledging discrimination against Mizrahi immigrants, which looks like an identity-block item but would load wrongly on an axis about Arab citizens. Forcing any of them onto an axis would score something other than a political position.",
  },
  {
    items: "G3 · no party disagrees",
    issue: "Not one column is coded D. §5 requires a scored statement to draw both agreement and disagreement, and an item nobody opposes inflates every match percentage uniformly — which is the concrete reason block G exists rather than a sixth weighted topic. As an unscored readout the item still works: the agree-versus-neutral split is the Shas-against-United Torah Judaism communal cut, which nothing else in the bank produces. If a sharper version is wanted later, the contested form is affirmative action in senior public appointments rather than historical acknowledgment.",
  },
  {
    items: "Noam For Israel · a narrow column, coded as narrow",
    issue: "Running separately for the first time in 2026; its single seat in 2021 and 2022 came inside the Religious Zionism list. Coded complete on religion-and-state and national identity, thin on security, and silent on economics — a description of the party rather than a gap in the research, since it is a single-purpose Jewish-identity list whose security positions are inherited from the bloc and which has never published an economic platform. Coverage lands at 75%, just above the floor, so it is ranked; it will be the first column to fall below if any coding is tightened.",
  },
  {
    items: "Noam · A14, the cell to check hardest",
    severe: true,
    issue: "Coded D on Jewish prayer on the Temple Mount, where Otzma Yehudit and Religious Zionism are A. The basis is that Noam is the political arm of the Har Hamor stream, whose rabbinic authority forbids ascending the compound at all. If that holds it is the sharpest single thing separating Noam from the rest of the religious right, and it is exactly the sort of cell that is easy to get wrong by assuming the far right is uniform. Verify against the filed list before launch.",
  },
  {
    items: "Noam · A4, the same trait in a second place",
    issue: "Coded N on resuming Jewish settlement in Gaza, where Otzma Yehudit and Religious Zionism are A. Noam is Kookist and would not oppose settlement in principle, but its rivals campaigned actively for Gaza resettlement and it did not — the Har Hamor stream is characteristically quietist about territorial activism, which is the same trait producing its D on the Temple Mount. Read Noam as simply another religious-Zionist list and this cell becomes A. Together with A14, B3, B14 and D4 it is one of five cells separating Noam from Otzma Yehudit; two of those five rest on the same reading of one rabbinic stream, so if that reading is wrong the column loses much of what makes it distinct.",
  },
  {
    items: "D8 · the matrix records positions, not reasons",
    issue: "Shas, United Torah Judaism and Noam are all coded A, and they arrive there by different routes. The haredi parties object to intermarriage on halachic grounds, which bar marriage to any non-Jew and single out no ethnicity; Noam objects on ethnic grounds and targets relationships with Arabs specifically. Those are different politics reaching the same cell, and the coding scheme has no way to show it — a limitation worth stating rather than smoothing over, because a reader who sees the haredi parties beside Noam here will otherwise assume a shared motive that does not exist.",
  },
  {
    items: "D8 · wording, and who it asks about",
    issue: "The statement asks about state policy rather than about whom anyone should marry, because a compass measures what governments should do. It names the programmes as their supporters would — preventing assimilation is a funded activity of Israeli municipal and national bodies — rather than as their opponents describe them, which is what §5's both-sides test requires. It should also be said plainly that this item asks Arab respondents about a policy aimed at them, and that no wording makes that comfortable.",
  },
  {
    items: "Presentation order · blocks now shuffled",
    issue: "§8.9 says to randomise items within each block and never across blocks, because interleaving topics raises abandonment. That left a gap it did not anticipate: the blocks themselves ran in a fixed order, so every respondent met twelve security statements before anything else, and the resulting primacy effect landed on one of the two axes the grid is built from. Blocks are now shuffled as whole units and items shuffled within them. Topic coherence — the thing §8.9 was protecting — is untouched.",
  },
  {
    items: "B14 · women in combat roles, and Otzma Yehudit's N",
    issue: "The item exists to separate Religious Zionism from Otzma Yehudit, which nothing else in the bank does. Religious Zionism and its rabbis have campaigned directly and repeatedly against expanding women's combat service; Otzma Yehudit, whose politics runs through policing and deterrence rather than rabbinic authority, has not made it a cause. Otzma is therefore coded N. That is the cell doing all the discriminating work here, which makes it the one to check hardest against the filed list — if it should read D, the item stops separating them and should be reconsidered.",
  },
  {
    items: "B14 · why it is not a security item",
    issue: "It concerns how far rabbinic authority reaches into military policy, and nothing about it is hawkish or dovish. Scored on the security axis it would have pulled Religious Zionism — sitting on the hawk pole — toward the doves for holding a religious view, in the same way the Temple Mount item would have pulled the haredi parties toward the secular pole. Same trap, opposite direction.",
  },
  {
    items: "A7 · why there is no E1 item",
    issue: "Considered in August after Smotrich's Negev and Galilee plan and rejected on the numbers. E1 is the most consequential single settlement decision live in this cycle, and it does mark a real cleavage — Likud has frozen it under American pressure where Religious Zionism and Otzma Yehudit push it — so the case for asking about it directly is not weak. Coded and measured, though, it fails outright. The first pass put Likud at N on its record of freezing E1 under American pressure, which was already out of date: the government approved the project and has since tendered over a thousand homes, so Likud is A. With that correction the row is character-for-character identical to A3 across all thirteen columns — the exact test under which six items were retired. Asked instead as construction proceeding over American objection it reaches 67% and sits two cells from four existing items, still making no cut nothing else makes. Twenty live items already separate Likud from both parties to its right. There is also a §5 problem that would bite first: E1 cannot be identified in under thirty words without taking a side, since describing it by what it would sever is the opponents' framing and a supporter would not accept it. B12 works as a concrete item because a hospital ward at Passover needs no explanation. This one does.",
  },
  {
    items: "Security axis (Yashar, Blue & White)",
    issue: "The two now sit on the same security coordinate, at -13.3. The collision is new and was caused by moving Yashar to D on A1; before that its silence there held it slightly apart. It is recorded rather than corrected, because the reading is defensible: two former chiefs of staff running anti-Netanyahu lists, both hawkish on the conduct of the war and both opposed to annexation, are genuinely close on this axis. Unlike the older Democrats-Ra'am collision they are not far apart on the other grid axis either — 36 points on religion against that pair's 167 — so they plot near each other rather than merely sharing a number. If the September platforms separate them, this resolves itself; if they do not, the honest description is that the instrument cannot tell these two apart on security, and it should say so rather than manufacture a difference.",
  },
  {
    items: "A8 · rewritten as two concrete acts",
    issue: "The statement read 'the state should vigorously enforce the law against illegal outposts and settler violence'. An intensifier makes the disagreeing side sound like it is endorsing lawlessness, which fails §5's test that a supporter and an opponent both accept the statement as a fair description of their position. Deleting the intensifier alone would have left a statement nobody could refuse, and an item nobody opposes carries no information. Naming the two acts — removal and prosecution — restores a real disagreement: the parties coded D favour retroactive legalisation rather than demolition, and have called for pardons rather than prosecutions. Codings are unchanged, because the row was never about enforcement in the abstract.",
  },
  {
    items: "B10, B13 · marriage and adoption split",
    issue: "These were one item and they are not one question in Israel. There is no civil marriage for anyone, so same-sex marriage is entangled with the Rabbinate's monopoly and asks something close to B4; adoption was opened through the courts and draws a softer opposition. Likud is the cell that moves — coded D on marriage and N on adoption, which is the honest reading of a party that has made gestures on gay rights while blocking the surrogacy expansion under coalition pressure.",
  },
  {
    items: "B12 · chametz in hospitals",
    issue: "The rest of the religion-and-state block asks about principles — halakha's precedence, the Rabbinate's authority, recognition of non-Orthodox streams — and principles invite people to answer as they would like to think of themselves. A hospital ward during Passover is where the principle is actually enforced, on patients and visitors having their bags searched at the door. It is the smallest question in the block and probably the one that predicts best.",
  },
  {
    items: "Six statements cut after validation",
    issue: "A11, C2, C4, C7, C10 and D5 each carried a coding row identical to another item's, so no pair of parties was separated by one and not the other. They are retired rather than deleted, with the item kept in each one's place and the reason recorded, and they remain visible under Diagnostics. Three of the six were in institutions and rule of law, which is a finding rather than an accident: the judicial overhaul was a pure bloc fight, and every party's position on every judicial question was fixed by which side of the coalition it sat on. The institutions block is correspondingly the one where a compass learns least.",
  },
  {
    items: "A8 and C9 · a duplicate kept on purpose",
    issue: "These two still carry the same coding row. They were kept because they sit in different blocks, so neither axis is made redundant, and because §3.8 added C9 for a specific reason — a party fielding a former police commander for the national security portfolio — that should make it diverge once Ra'am's column is re-coded from the filed list. If it has not diverged by then, cut it.",
  },
  {
    items: "Security block · The Democrats and Ra'am",
    issue: "A13 lifts the Joint List clear of the other two dovish parties, but The Democrats and Ra'am remain on the same point: they are coded identically on all thirteen security items, which is a fair reading of two parties whose operative positions on Gaza, Iran and the West Bank genuinely coincide. They are 167 points apart on the vertical axis, so the markers do not collide on the grid.",
  },
  {
    items: "Institutions block · remaining collapses",
    issue: "Two three-way coincidences survive, both on institutions and rule of law: Likud with Otzma Yehudit and Religious Zionism at one pole, The Democrats with Ra'am and the Joint List at the other. Unlike the security collapse these look real rather than artefactual — each trio takes identical positions on judicial review, the Attorney General, the 7 October commission and police independence. Institutions is a reported bar rather than a grid axis, so the cost is lower, but it should be re-checked if any of the six moves.",
  },
  {
    items: "Collection · the one thing that leaves the device",
    issue: "Until now nothing could be transmitted: the source contained no fetch, no beacon and no cookie, and the fonts were self-hosted so the page made no third-party request either. That is still true of a default build, and it is still true of every screen before the last one. Collection is a build-time option, off unless an endpoint is configured, and when it is on it changes nothing until a respondent ticks an unticked box and presses a button. Consent to the statement answers and consent to the background block are separate controls, because §6.5.1 treats them as two tables and it would be incoherent to bind them into one decision. What is sent is shown in full before it is sent rather than described. Withdrawal deletes both rows and needs no email, because the response id lives on the device that sent it — which is the rare case where holding an identifier improves the privacy position rather than worsening it.",
  },
  {
    items: "Collection · what is stripped, and why the list is written out",
    issue: "The payload names every field it carries instead of spreading the session object, so a field added to the session later cannot start transmitting itself by accident. Three things are dropped deliberately. The tester initials from validation mode are free text about a person drawn from a cohort of fifteen, which §6.5.4 forbids and which would be re-identifying at that cohort size. The random seed and the stored index describe the device's progress rather than the respondent's politics. The declared vote is kept, because it is a party code chosen from a fixed list and it is the single most useful field for the §4.7 recovery check. Presentation order is kept too: §8.9 changed it after testers found a primacy problem, and order effects cannot be measured after the fact unless the order is recorded.",
  },
  {
    items: "Item discrimination",
    issue: "No statement in the bank is unanimous. Response variance and item–axis correlation can only be computed once there are live responses, which is the post-launch half of §4.7 and the point at which items should actually be cut.",
  },
];

export const LIMITS: string[] = [
  "A match percentage measures issue agreement only. It is not coalition arithmetic, not leadership, not electoral viability under a 3.25% threshold, and not advice about how to vote.",
  "Party codings are judgements, and some could be wrong. They were checked against the platforms and statements of the lists that actually filed, up to election day, and every change since and every remaining doubt is recorded in the editorial notes.",
  "Parties are coded at full intensity because a party either takes a position or it does not. Most people hedge. That is why the parties spread wider on the grid than you will.",
  "Differences of under about three points are noise given the coding uncertainty. The top result is a closest match, not your party.",
];

/**
 * The last limit depends on how the build was configured, so it is kept out of
 * LIMITS rather than asserted. A build with no collection endpoint genuinely
 * cannot transmit anything; one with an endpoint can, on request, and should
 * not claim otherwise.
 */
export const STORAGE_LIMIT = {
  local:
    "Nothing you answer leaves your browser. Progress is saved to this device's local storage so you can close the tab and come back.",
  collected:
    "Progress is saved to this device's local storage so you can close the tab and come back. Nothing is transmitted while you answer. Contributing your response to the research is a separate opt-in at the end, unticked by default, separable from the background questions, and withdrawable from this device at one click.",
};

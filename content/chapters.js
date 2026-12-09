/* Global Trade Reference: site content.
   Each chapter has groups; each group has items.
   Item fields: id, t (title), side (Import/Export/Both), sum (one-line summary),
   body (longer HTML), facts ([label, value] pairs), links ([label, url] official sources),
   deep ([section title, HTML] 'Go deeper' sections), rel (ids of related items). */
window.TR={
 "overview": "\n<p class=\"intro\">Trade compliance makes sure goods, software and technology cross borders legally, with the right paperwork and the right amount of duty, and helps companies lower duty spend and enforcement risk. Almost all of the work falls into four areas.</p>\n<div class=\"pill\">\n <article class=\"card import\"><div class=\"ch\"><h3>Customs & import compliance</h3><span class=\"badge import\">Import</span></div><p>Classifying, valuing and determining the origin of goods; filing entries correctly; paying the right duties; managing CBP audits, penalties and forced-labor rules.</p></article>\n <article class=\"card export\"><div class=\"ch\"><h3>Export controls</h3><span class=\"badge export\">Export</span></div><p>Deciding whether a product, software or technology needs a license (EAR or ITAR), to where and to whom, and documenting it on every shipment and technology release.</p></article>\n <article class=\"card export\"><div class=\"ch\"><h3>Sanctions</h3><span class=\"badge export\">Export</span></div><p>Keeping clients out of prohibited dealings with sanctioned countries, entities and people (OFAC and foreign regimes), across sales, sourcing and payments.</p></article>\n <article class=\"card\"><div class=\"ch\"><h3>Trade strategy & duty savings</h3><span class=\"badge\">Both</span></div><p>Lowering landed cost and tariff exposure: FTAs, drawback, FTZs, first sale, sourcing and origin planning, and tariff scenario modeling.</p></article>\n</div>\n<section class=\"sec\" style=\"margin-top:34px\"><h2>Life of an import</h2>\n<ol class=\"flow i\"><li><b>Source & classify</b>Pick the HTS code, origin and value before the goods ship.</li><li><b>ISF filed</b>10+2 data due 24 hours before ocean loading abroad.</li><li><b>Arrival & entry</b>Entry (3461) filed and goods released by CBP and partner agencies.</li><li><b>Entry summary</b>7501 filed and duties paid within 10 working days.</li><li><b>Corrections window</b>PSCs before liquidation; reconciliation if values are open.</li><li><b>Liquidation</b>Duties final, about 314 days after entry.</li><li><b>Protest window</b>180 days to challenge; drawback claims up to 5 years.</li></ol></section>\n<section class=\"sec\"><h2>Life of an export</h2>\n<ol class=\"flow e\"><li><b>Jurisdiction</b>ITAR, EAR or not subject?</li><li><b>Classify</b>Find the USML category or ECCN (or EAR99).</li><li><b>Screen</b>Check every party against restricted lists and red flags.</li><li><b>Authorize</b>No license needed, license exception, or license application.</li><li><b>File & document</b>EEI in ACE, ITN and DCS on the paperwork.</li><li><b>Ship & deliver</b>Incoterm decides who handles each step.</li><li><b>Keep records</b>Generally 5 years (OFAC: 10).</li></ol></section>\n<section class=\"sec\"><h2>How a typical advisory project runs</h2>\n<ol class=\"flow p\"><li><b>Scope</b>Question, entities, years, products and countries in play.</li><li><b>Data request</b>ACE reports (e.g. ES-003), ERP data, BOMs, invoices, broker files.</li><li><b>Analyze</b>Test classifications, values, origin, screening and licenses; model savings.</li><li><b>Quantify</b>Exposure, refunds and savings in dollars.</li><li><b>Recommend</b>Findings, remediation roadmap, disclosure decisions.</li><li><b>Implement</b>Procedures, systems, training, filings.</li><li><b>Sustain</b>Monitoring, audits, managed services.</li></ol></section>\n<section class=\"sec\"><h2>Who you'll work with</h2>\n<div class=\"grid\">\n <article class=\"card\"><h3>Client side</h3><p>Trade compliance and customs managers, tax (indirect tax and transfer pricing), supply chain and logistics, procurement, legal and general counsel, finance, product engineering (for classification), and IT (for trade systems and data).</p></article>\n <article class=\"card\"><h3>Outside parties</h3><p>Licensed customs brokers, freight forwarders and carriers, trade counsel (law firms), suppliers providing origin and cost data, and the government agencies and courts in the Organizations chapter.</p></article>\n</div></section>\n<section class=\"sec\"><h2>Chapters in this guide</h2><div class=\"go\" id=\"go\"></div></section>",
 "chapters": [
  {
   "id": "overview",
   "name": "Overview",
   "custom": true
  },
  {
   "id": "how",
   "name": "How it works",
   "intro": "Plain-English explainers of the mechanics behind the work: how to read the rules, how imports and duty programs actually run, and how export controls and sanctions decisions are made. Open any topic to read it.",
   "groups": [
    {
     "name": "Reading the rules",
     "items": [
      {
       "id": "how-how-to-read-a-legal-citation-like-19-u-s-c-1592",
       "t": "How to read a legal citation like “19 U.S.C. §1592”",
       "side": "Both",
       "sum": "What each part of a statute, regulation, ruling or court citation means, and why practitioners call laws by numbers.",
       "body": "<div class=\"anat\"><span><b>19</b><i>Title: the subject area (Customs Duties)</i></span><span><b>U.S.C.</b><i>United States Code: laws passed by Congress</i></span><span><b>§1592</b><i>Section: penalties for fraud, gross negligence and negligence</i></span><span><b>(c)</b><i>Subsection: maximum penalties</i></span><span><b>(4)</b><i>Paragraph: prior disclosure</i></span></div>\n<p>So <b>19 U.S.C. §1592(c)(4)</b> reads “Title 19 of the United States Code, section 1592, subsection (c), paragraph (4)”. In conversation people just say “fifteen ninety-two”. The § symbol means “section”; §§ means “sections”.</p>",
       "deep": [
        [
         "Statutes vs. regulations",
         "<div class=\"anat\"><span><b>19</b><i>Title</i></span><span><b>CFR</b><i>Code of Federal Regulations: agency rules</i></span><span><b>152</b><i>Part: classification and appraisement</i></span><span><b>.103</b><i>Section 152.103: transaction value</i></span><span><b>(a)</b><i>Paragraph: price actually paid or payable</i></span></div>\n<ul><li><b>U.S.C.</b> is the law Congress passed, arranged by subject. <b>CFR</b> holds the regulations agencies write to carry those laws out. Both use titles, but CFR numbering is different from U.S.C. numbering.</li>\n<li>A regulation section number repeats its part number: section <b>152.103</b> lives in <b>Part 152</b>.</li>\n<li>Within 19 CFR, Chapter I is CBP (Parts 0–199), Chapter II is the USITC and Chapter III is Commerce (AD/CVD is Part 351).</li></ul>"
        ],
        [
         "The titles you'll use",
         "<table><thead><tr><th>Title</th><th>In the U.S. Code</th><th>In the CFR</th></tr></thead><tbody>\n<tr><td>19</td><td>Customs duties: Tariff Act, Trade Acts, FTZ Act</td><td>CBP, USITC and Commerce AD/CVD rules</td></tr>\n<tr><td>15</td><td>Commerce and trade</td><td>EAR (Parts 730–774), Foreign Trade Regulations (Part 30), FTZ Board (Part 400)</td></tr>\n<tr><td>22</td><td>Foreign relations: Arms Export Control Act (§2778)</td><td>ITAR (Parts 120–130)</td></tr>\n<tr><td>31</td><td>Money and finance</td><td>OFAC sanctions (Chapter V)</td></tr>\n<tr><td>50</td><td>War and national defense: IEEPA (§1701 et seq.), ECRA (§4801 et seq.)</td><td>—</td></tr>\n<tr><td>28</td><td>Judiciary: CIT jurisdiction (§1581)</td><td>—</td></tr></tbody></table>"
        ],
        [
         "“Section 232” is not 19 U.S.C. §232",
         "<p>Laws have their own internal section numbers, and those become nicknames. <b>Section 232</b> of the Trade Expansion Act of 1962 is codified at 19 U.S.C. §1862. <b>Section 301</b> of the Trade Act of 1974 is at 19 U.S.C. §2411, and <b>Section 201</b> is at §2251. For the Tariff Act of 1930 there's a shortcut: add 1000. Section 592 is §1592, Section 514 (protests) is §1514, Section 307 (forced labor) is §1307 and Section 337 is §1337.</p>"
        ],
        [
         "Other citations you'll see",
         "<ul><li><b>Pub. L. 114-125</b>: a public law, here the 125th law of the 114th Congress (TFTEA).</li>\n<li><b>91 FR 1234</b>: Federal Register volume 91 (the 2026 volume), page 1234. Proposed and final rules, notices and proclamations appear here first, then final rules are compiled into the CFR.</li>\n<li><b>et seq.</b>: “and the sections that follow”.</li>\n<li><b>Supp. No. 1 to Part 774</b>: a supplement attached to a CFR part. The CCL itself is a supplement.</li>\n<li><b>Proclamation 9705</b> or <b>E.O. 14xxx</b>: presidential proclamations and executive orders, often the legal instrument for tariffs.</li>\n<li><b>NY N312345</b>: a New York ruling from CBP's National Commodity Specialist Division. <b>HQ H301234</b>: a Headquarters ruling from Regulations & Rulings, usually more complex or a reconsideration.</li>\n<li><b>T.D.</b> (Treasury Decision) and <b>CBP Dec.</b>: published customs decisions and rules.</li>\n<li><b>Slip Op. 25-10</b>: a CIT opinion number (year, sequence). <b>123 F.4th 456 (Fed. Cir. 2025)</b>: volume 123 of the Federal Reporter, 4th series, page 456.</li>\n<li><b>CSMS # 12345678</b>: a numbered CBP Cargo Systems Messaging Service message.</li></ul>"
        ],
        [
         "How much weight each source carries",
         "<ol><li>The Constitution and statutes (U.S.C.).</li><li>Regulations (CFR), which have the force of law if validly issued.</li><li>Court decisions (Supreme Court, Federal Circuit, then CIT) interpreting them.</li><li>CBP rulings: binding on CBP for the transaction ruled on, persuasive otherwise.</li><li>Agency guidance: CSMS messages, FAQs, Informed Compliance Publications. Helpful, but not law.</li></ol>"
        ]
       ]
      },
      {
       "id": "how-how-to-read-an-hts-number",
       "t": "How to read an HTS number",
       "side": "Import",
       "sum": "Every digit of a tariff number, from the international chapter to the US statistical suffix, plus what Chapters 98 and 99 are for.",
       "body": "<div class=\"anat\"><span><b>84</b><i>Chapter: machinery and mechanical appliances</i></span><span><b>71</b><i>Heading 8471: automatic data processing machines</i></span><span><b>.30</b><i>Subheading 8471.30: portable machines (6 digits, international)</i></span><span><b>.01</b><i>US rate line: 8 digits set the duty rate</i></span><span><b>00</b><i>Statistical suffix: 10 digits for trade data</i></span></div>\n<p><b>8471.30.0100</b> covers laptop computers. The first 6 digits are the same in every Harmonized System country. Digits 7–8 are national and set the US duty rate. Digits 9–10 are for statistics only, but the full 10 digits must be reported on the entry.</p>\n<ul><li>The HTSUS has 22 <b>sections</b> and 99 <b>chapters</b>. Section and chapter notes are legally binding and often decide classification.</li>\n<li>Chapters 1–97 are the regular product chapters.</li>\n<li><b>Chapter 98</b> holds special classification provisions, such as US goods returned (9801) and goods assembled abroad (9802).</li>\n<li><b>Chapter 99</b> holds temporary and additional duties. Special tariffs such as Section 232 and 301 are usually implemented as 9903.xx.xx numbers reported <i>in addition to</i> the product's regular number.</li>\n<li>Each line shows a <b>General</b> rate (normal trade relations), a <b>Special</b> column with program codes for FTAs and preference programs, and a <b>Column 2</b> rate for a few countries without NTR status.</li>\n<li>The <b>General Notes</b> at the front of the schedule define the FTAs and programs (USMCA is General Note 11).</li></ul>",
       "deep": []
      },
      {
       "id": "how-how-to-read-an-eccn",
       "t": "How to read an ECCN",
       "side": "Export",
       "sum": "What each character of an Export Control Classification Number tells you.",
       "body": "<div class=\"anat\"><span><b>5</b><i>Category 5: telecommunications and information security</i></span><span><b>A</b><i>Product group A: systems, equipment and components</i></span><span><b>0</b><i>Type of control: 0 = national security (Wassenaar)</i></span><span><b>02</b><i>Entry number within the group</i></span><span><b>.a</b><i>Paragraph: the specific item described</i></span></div>\n<ul><li><b>Categories 0–9:</b> 0 nuclear and miscellaneous, 1 materials and chemicals, 2 materials processing, 3 electronics, 4 computers, 5 telecom (Part 1) and information security (Part 2), 6 sensors and lasers, 7 navigation and avionics, 8 marine, 9 aerospace and propulsion.</li>\n<li><b>Product groups:</b> A equipment and components, B test, inspection and production equipment, C materials, D software, E technology.</li>\n<li><b>Third character:</b> generally 0 national security, 1 missile technology, 2 nuclear, 3 chemical/biological, 9 anti-terrorism and other. Entries in the 600 series (e.g. 9A610) and the 9x515 entries hold items that moved off the USML.</li>\n<li>Each ECCN entry lists its reasons for control, license exceptions available, and technical parameters. Classification means matching your item's specs to a specific paragraph, not just the five characters.</li>\n<li>Items subject to the EAR that fit no ECCN are <b>EAR99</b>.</li></ul>",
       "deep": []
      },
      {
       "id": "how-how-a-new-tariff-reaches-the-border",
       "t": "How a new tariff reaches the border",
       "side": "Import",
       "sum": "The path from a legal authority to a duty actually collected on an entry: investigations, proclamations, Chapter 99 numbers and CSMS guidance.",
       "body": "<ol><li><b>Authority.</b> The government acts under a statute that permits it: Section 232 (Commerce investigates national security), Section 301 (USTR investigates unfair practices), Section 201 (USITC investigates import surges), AD/CVD law, or another authority.</li>\n<li><b>Investigation & comment.</b> Most authorities require an investigation, a report or findings, and often public comment or hearings, noticed in the Federal Register.</li>\n<li><b>Legal instrument.</b> The President issues a proclamation or executive order, or USTR or Commerce issues a notice. It's published in the Federal Register, usually with an annex that amends the HTSUS.</li>\n<li><b>HTSUS change.</b> The annex typically creates Chapter 99 subheadings (9903.xx.xx) stating the added rate and which products and countries are covered. The USITC posts the updated schedule.</li>\n<li><b>CBP implementation.</b> CBP issues CSMS messages with filing instructions: which Chapter 99 numbers to report, effective dates, in-transit rules, how measures stack, and exclusions.</li>\n<li><b>Filing.</b> The importer or broker reports the Chapter 99 number on the entry line alongside the regular HTS number. ACE calculates the extra duty.</li>\n<li><b>Adjustments.</b> Exclusions, amendments, rate changes and court decisions follow the same path: Federal Register, HTSUS, CSMS.</li></ol>\n<p class=\"note\">Effective dates usually key off when goods are entered (or withdrawn from a warehouse or FTZ) for consumption, not when they were ordered or shipped. In-transit exceptions are written measure by measure.</p>",
       "deep": []
      }
     ]
    },
    {
     "name": "Import mechanics",
     "items": [
      {
       "id": "how-entry-to-liquidation-the-life-of-an-import",
       "t": "Entry to liquidation: the life of an import",
       "side": "Import",
       "sum": "Every step from pre-arrival filings through payment, corrections, liquidation and the protest window.",
       "body": "<ol><li><b>Before arrival.</b> Ocean shipments need an ISF (10+2) 24 hours before loading abroad. The importer needs a customs bond and an importer number (CBP Form 5106) and usually appoints a broker by power of attorney.</li>\n<li><b>Entry (release).</b> Within 15 days of arrival, the broker files entry data (CBP Form 3461 or its electronic equivalent) with the partner agency data required for the goods. CBP and the other agencies release the cargo, hold it for exam, or refuse it.</li>\n<li><b>Entry summary.</b> Within 10 working days of release, the CBP Form 7501 data is filed: HTS numbers, value, origin, special program claims and duties. Duties are paid then or, under the Periodic Monthly Statement, by the 15th working day of the following month.</li>\n<li><b>Post-summary period.</b> Errors can be fixed with a Post Summary Correction (within 300 days of entry and at least 15 days before scheduled liquidation). Entries flagged for reconciliation stay open for later value, classification or FTA adjustments.</li>\n<li><b>CBP review.</b> CBP may send a CBP Form 28 (Request for Information) or CBP Form 29 (Notice of Action) proposing or making a change.</li>\n<li><b>Liquidation.</b> CBP finalizes duties, usually about 314 days after entry, and posts a notice in ACE. CBP can extend liquidation (up to 4 years from entry) and must suspend it when required, such as during AD/CVD reviews. If CBP doesn't act within a year and no extension applies, the entry is <i>deemed</i> liquidated as filed.</li>\n<li><b>After liquidation.</b> CBP can reliquidate on its own within 90 days. The importer can protest within 180 days. A denied protest can go to the CIT within 180 days. Bills and refunds include interest.</li></ol>\n<p class=\"note\">Liquidation is the line between easy and hard fixes. Before it, a PSC corrects an error simply. After it, you need a protest, a prior disclosure or litigation.</p>",
       "deep": []
      },
      {
       "id": "how-classification-step-by-step",
       "t": "Classification step by step",
       "side": "Import",
       "sum": "How a classifier moves from product facts to a defensible 10-digit HTS number using the GRIs.",
       "body": "<ol><li><b>Get the facts.</b> What it is, what it's made of (by weight and value), how it works, its principal use, how it's sold and packaged. Specs, photos and samples help.</li>\n<li><b>Find candidate headings.</b> Use the section and chapter notes first. They often include or exclude products outright.</li>\n<li><b>GRI 1.</b> Classify by the terms of the headings and the legal notes. Most products are settled here.</li>\n<li><b>GRI 2.</b> (a) Incomplete, unfinished or unassembled goods are classified as the finished article if they have its essential character. (b) Mixtures and composite goods are then sent to GRI 3.</li>\n<li><b>GRI 3.</b> When two or more headings apply: (a) the most specific description wins; (b) otherwise, the component giving essential character; (c) otherwise, the heading that comes last numerically.</li>\n<li><b>GRI 4.</b> Goods that fit nowhere go to the heading for the goods they're most akin to.</li>\n<li><b>GRI 5.</b> Cases, containers and packing are classified with the goods when normally sold with them.</li>\n<li><b>GRI 6.</b> Repeat the same logic at the subheading level, comparing only subheadings at the same level.</li>\n<li><b>Check authority.</b> Read the WCO Explanatory Notes, search CBP rulings in CROSS, and check CIT and Federal Circuit cases.</li>\n<li><b>Document it.</b> Record the rationale and sources. Consider a binding ruling for high-value or uncertain items.</li></ol>",
       "deep": [
        [
         "Concepts that come up constantly",
         "<ul><li><b>Eo nomine provisions</b> name an article (“bicycles”) and cover all its forms. <b>Use provisions</b> (“parts of machines of heading 8471”) depend on how the class of goods is principally used in the US, under the Additional US Rules of Interpretation.</li>\n<li><b>“Parts” vs. accessories</b> is a classic dispute: parts are integral to the article's function.</li>\n<li><b>“Other” or “basket” provisions</b> apply only when nothing more specific fits.</li></ul>"
        ]
       ]
      },
      {
       "id": "how-customs-valuation-building-the-dutiable-value",
       "t": "Customs valuation: building the dutiable value",
       "side": "Import",
       "sum": "How transaction value is built up from the invoice price, what's added and removed, and how related-party prices are supported.",
       "body": "<ol><li><b>Start with the price actually paid or payable</b> for goods sold for export to the US, including indirect payments to the seller.</li>\n<li><b>Add, if not already included:</b> packing costs paid by the buyer, selling commissions, the value of assists, royalties and license fees that are a condition of sale, and proceeds of resale that go to the seller.</li>\n<li><b>Exclude, if separately identified:</b> international freight and insurance, US duties and fees, costs of post-import construction, assembly or maintenance, and certain financing charges. Buying commissions are not dutiable.</li>\n<li><b>Convert currency</b> using the rate in effect on the date of exportation.</li>\n<li><b>Check the transaction qualifies.</b> Transaction value can't be used if there are certain restrictions on the buyer's use, conditions that can't be valued, or a related-party price that isn't acceptable.</li>\n<li><b>If it fails, go down the hierarchy:</b> identical merchandise, similar merchandise, deductive value (US resale price minus costs) and computed value (cost of production plus profit). Deductive and computed can be swapped at the importer's request.</li></ol>",
       "deep": [
        [
         "Example",
         "<table><tbody><tr><td>Invoice price (FOB foreign port)</td><td>$100,000</td></tr><tr><td>+ Molds supplied free to the factory (assist, apportioned)</td><td>$4,000</td></tr><tr><td>+ Royalty paid to the seller's parent as a condition of sale</td><td>$5,000</td></tr><tr><td>− Buying agent's commission included in the price</td><td>$(2,000)</td></tr><tr><td><b>Dutiable value</b></td><td><b>$107,000</b></td></tr></tbody></table>"
        ],
        [
         "Related parties and transfer pricing",
         "<p>When buyer and seller are related, the price is accepted only if the <b>circumstances of sale</b> show the relationship didn't influence it (for example, the price is settled the way the industry normally prices, or it covers costs plus normal profit), or if it closely approximates a <b>test value</b>. Transfer pricing studies can help but aren't automatically accepted. Year-end TP adjustments that change the price must be reported, usually through reconciliation or PSCs.</p>"
        ]
       ]
      },
      {
       "id": "how-rules-of-origin-fta-claims",
       "t": "Rules of origin & FTA claims",
       "side": "Import",
       "sum": "How a product qualifies for a free trade agreement, how the claim is made, and what supports it.",
       "body": "<ol><li><b>Confirm the agreement covers the trade.</b> The goods must come from a partner country and meet the agreement's shipping rules.</li>\n<li><b>Classify the finished good</b> and its non-originating inputs. Origin rules are keyed to HTS numbers.</li>\n<li><b>Find the product-specific rule</b> in the agreement (in the HTSUS General Notes, e.g. General Note 11 for USMCA).</li>\n<li><b>Apply the test.</b> Goods qualify if they are <i>wholly obtained</i> in the region, made entirely from originating materials, or meet the product rule: a <b>tariff shift</b>, a minimum <b>regional value content</b>, or both. De minimis allowances let a small share of non-originating material fail the shift. Accumulation counts partner-country production toward origin.</li>\n<li><b>Certify.</b> The importer, exporter or producer completes a certification of origin with the required data elements.</li>\n<li><b>Claim.</b> The entry line carries the agreement's Special Program Indicator (for example “S” for USMCA). If not claimed at entry, many agreements allow a post-importation claim (USMCA: within 1 year).</li>\n<li><b>Keep records & expect verification.</b> CBP can verify the claim with the importer, exporter or producer. Unsupported claims are denied and can lead to penalties.</li></ol>\n<p class=\"note\">Preferential origin (for FTA duty rates) and non-preferential origin (substantial transformation, used for marking and most special tariffs) are separate tests. A good can qualify for USMCA and still have a different country of origin for other purposes.</p>",
       "deep": []
      },
      {
       "id": "how-how-antidumping-countervailing-duties-work",
       "t": "How antidumping & countervailing duties work",
       "side": "Import",
       "sum": "The AD/CVD lifecycle from petition to order, annual reviews and sunset, and what it means for importers.",
       "body": "<ol><li><b>Petition.</b> A US industry files with Commerce and the USITC.</li>\n<li><b>ITC preliminary injury</b> (about 45 days). A negative finding ends the case.</li>\n<li><b>Commerce preliminary determination</b> (CVD around day 65, AD around day 140, both extendable). If affirmative, <b>liquidation is suspended</b> and importers start paying <b>cash deposits</b> at the preliminary rate.</li>\n<li><b>Final determinations</b> by Commerce, then the ITC.</li>\n<li><b>Order.</b> If both are affirmative, an order is issued listing company-specific rates and an “all others” rate. Non-market economies such as China have a country-wide rate for companies without a separate rate.</li>\n<li><b>Annual administrative reviews.</b> Each anniversary month, parties can request a review that sets final rates. Entries are then liquidated at the final rate, with refunds or bills plus interest. If no review is requested, entries liquidate at the deposit rate.</li>\n<li><b>Five-year sunset review</b> decides whether the order continues.</li></ol>",
       "deep": [
        [
         "Importer exposure",
         "<ul><li>Final duties can be far higher than deposits, years after entry.</li><li>Importers must certify they weren't reimbursed by the exporter for AD/CVD.</li><li>Scope rulings and circumvention inquiries decide whether products are covered.</li><li>Evasion (e.g. transshipment) is investigated under EAPA.</li></ul>"
        ]
       ]
      },
      {
       "id": "how-penalties-prior-disclosure-under-1592",
       "t": "Penalties & prior disclosure under §1592",
       "side": "Import",
       "sum": "Culpability levels, maximum penalties, the case process, and how a prior disclosure caps exposure.",
       "body": "<p>§1592 penalizes entering goods by means of a material false statement, document or omission. The penalty depends on <b>culpability</b>.</p>\n<table><thead><tr><th>Culpability</th><th>Meaning</th><th>Maximum penalty</th><th>With a valid prior disclosure</th></tr></thead><tbody>\n<tr><td>Negligence</td><td>Failure to use reasonable care</td><td>Lesser of domestic value or 2× loss of revenue (20% of dutiable value if no loss)</td><td>Interest on the loss of revenue</td></tr>\n<tr><td>Gross negligence</td><td>Wanton disregard of the facts or obligations</td><td>Lesser of domestic value or 4× loss of revenue (40% of dutiable value if no loss)</td><td>Interest on the loss of revenue</td></tr>\n<tr><td>Fraud</td><td>Knowing, intentional violation</td><td>Up to the domestic value of the goods</td><td>1× loss of revenue (10% of dutiable value if no loss)</td></tr></tbody></table>\n<p>Separately, CBP can require payment of the actual lost duties (§1592(d)) whatever the culpability.</p>",
       "deep": [
        [
         "The case process",
         "<ol><li>Pre-penalty notice, with an opportunity to respond.</li><li>Penalty notice.</li><li>Petition for mitigation under §1618, using CBP's mitigation guidelines (19 CFR Part 171).</li><li>If unresolved, the government sues at the CIT, which decides the case fresh.</li></ol>"
        ],
        [
         "Prior disclosure",
         "<ul><li>Must be made before, or without knowledge of, a formal investigation.</li><li>Describes the circumstances of the violation and the entries affected.</li><li>Tenders the actual loss of revenue at disclosure or within 30 days after CBP calculates it.</li><li>The statute of limitations is 5 years from the violation (from discovery for fraud).</li></ul>"
        ]
       ]
      }
     ]
    },
    {
     "name": "Duty programs",
     "items": [
      {
       "id": "how-foreign-trade-zones-everything-to-know",
       "t": "Foreign-Trade Zones: everything to know",
       "side": "Import",
       "sum": "What an FTZ is, who runs it, how goods move in and out, the status types, benefits, costs, controls and what can go wrong.",
       "body": "<p>A Foreign-Trade Zone is a secured, CBP-supervised area in or near a port of entry that is treated as <b>outside US customs territory for duty purposes</b>. Foreign goods can be admitted without formal entry or duty payment. Duty is owed only when goods leave the zone for the US market, and not at all if they're exported. It is the US version of what many countries call a free zone or special economic zone.</p>",
       "deep": [
        [
         "Legal basis & who's who",
         "<ul><li><b>Foreign-Trade Zones Act of 1934</b> (19 U.S.C. §§81a–81u). FTZ Board rules are in 15 CFR Part 400; CBP rules in 19 CFR Part 146.</li>\n<li><b>FTZ Board:</b> the Secretaries of Commerce and Treasury, staffed by Commerce. It approves zones, sites and production authority.</li>\n<li><b>Grantee:</b> usually a port authority or economic development agency that holds the zone grant and charges fees.</li>\n<li><b>Operator:</b> runs the zone site day to day and is responsible to CBP. Often the company itself.</li>\n<li><b>User:</b> the company storing or processing goods in the zone.</li>\n<li><b>CBP port director:</b> <i>activates</i> the site and supervises it, mainly through audits and spot checks rather than physical guards.</li></ul>"
        ],
        [
         "Types of sites",
         "<ul><li><b>General-purpose zones:</b> multi-user sites like industrial parks or port warehouses.</li>\n<li><b>Subzones:</b> sites dedicated to one company's operations, such as an auto plant or refinery.</li>\n<li><b>Alternative Site Framework (ASF):</b> the modern, faster way grantees organize zones, with <i>magnet sites</i> for multiple users and <i>usage-driven sites</i> designated for a single company.</li></ul>"
        ],
        [
         "Statuses",
         "<table><thead><tr><th>Status</th><th>What it means</th></tr></thead><tbody>\n<tr><td>Privileged foreign (PF)</td><td>Classification and value are locked at admission, before any processing. Duty is paid later at that locked-in classification and the rates in effect when goods are entered for consumption.</td></tr>\n<tr><td>Non-privileged foreign (NPF)</td><td>The default. Goods are classified and valued in their condition when they leave the zone. This is what makes inverted-tariff savings possible.</td></tr>\n<tr><td>Domestic</td><td>US-origin or duty-paid goods brought into the zone. No duty when they leave.</td></tr>\n<tr><td>Zone-restricted</td><td>Goods admitted only for export, destruction or storage. They can't go to the US market.</td></tr></tbody></table>\n<p class=\"note\">Many recent special tariffs (for example certain Section 232 and 301 measures) require covered goods to be admitted in privileged foreign status, which blocks inverted-tariff savings on them. Check each measure's terms.</p>"
        ],
        [
         "Benefits",
         "<ul><li><b>Duty exemption on re-exports:</b> goods exported from the zone never pay US duty.</li>\n<li><b>Duty deferral:</b> no duty until goods leave for the US market, which helps cash flow.</li>\n<li><b>Inverted tariff relief:</b> with production authority, finished goods can be entered at the finished product's lower rate instead of the components' rates.</li>\n<li><b>No duty on waste, scrap and yield loss</b> from production, if accounted for properly.</li>\n<li><b>Weekly entry:</b> one customs entry per week instead of per shipment. MPF is capped per entry, so the savings can be large.</li>\n<li><b>Direct delivery</b> lets qualifying goods go straight to the zone without stopping at the port.</li>\n<li><b>Exemption from state and local inventory taxes</b> on foreign and export-bound goods.</li>\n<li>Goods can be stored, tested, relabeled, repackaged, repaired and destroyed in the zone, and stored indefinitely.</li></ul>"
        ],
        [
         "Restrictions",
         "<ul><li><b>Production</b> (manufacturing that changes the goods' classification) needs FTZ Board approval, through a notification and, if needed, a full application. The Board can limit or condition it.</li>\n<li>Retail trade isn't allowed in a zone.</li>\n<li>Some goods face limits or must be in privileged foreign status (certain AD/CVD goods, quota goods, many special tariffs).</li>\n<li>Partner agency rules (FDA, EPA, etc.) still apply.</li></ul>"
        ],
        [
         "How goods move",
         "<ol><li><b>Admission:</b> goods are admitted to the zone on CBP Form 214 (electronically in ACE), choosing the status.</li><li><b>Activity in the zone:</b> storage, manipulation or approved production, all tracked in the inventory system.</li><li><b>Exit:</b> to the US market by entry for consumption (often weekly entry, paying duty then); to another zone by zone-to-zone transfer; or abroad by export (no duty).</li></ol>"
        ],
        [
         "Controls & compliance",
         "<ul><li>The operator must keep an <b>Inventory Control and Recordkeeping System (ICRS)</b> that tracks every admission, transfer, production consumption and removal.</li>\n<li>An annual reconciliation and an annual report to the FTZ Board are required.</li>\n<li>CBP audits zones. Inventory discrepancies or unaccounted goods can lead to liquidated damages, penalties (19 U.S.C. §1586(i)) and suspension of the zone.</li></ul>"
        ],
        [
         "Costs & the feasibility question",
         "<p>Costs include grantee fees, FTZ software, internal staff or consultants, a zone operator bond and process changes. A feasibility study weighs these against savings from re-exports, inverted tariffs, weekly-entry MPF, scrap and cash-flow deferral.</p>"
        ]
       ]
      },
      {
       "id": "how-how-duty-drawback-works",
       "t": "How duty drawback works",
       "side": "Both",
       "sum": "The drawback types, the matching logic, timelines, accelerated payment, and what can't be recovered.",
       "body": "<p>Drawback refunds up to <b>99%</b> of duties, certain taxes and fees paid on imports when the goods, or goods made from them, are exported or destroyed. It exists so US exporters aren't priced out by duties paid on inputs.</p>\n<table><thead><tr><th>Type</th><th>Statute</th><th>When it applies</th></tr></thead><tbody>\n<tr><td>Manufacturing, direct identification</td><td>§1313(a)</td><td>Imported goods used to make an exported article</td></tr>\n<tr><td>Manufacturing, substitution</td><td>§1313(b)</td><td>Substitute goods of the same 8-digit HTS used in manufacturing</td></tr>\n<tr><td>Unused, direct identification</td><td>§1313(j)(1)</td><td>The imported goods themselves are exported or destroyed unused</td></tr>\n<tr><td>Unused, substitution</td><td>§1313(j)(2)</td><td>Commercially interchangeable goods, generally the same 8-digit HTS, are exported unused</td></tr>\n<tr><td>Rejected merchandise</td><td>§1313(c)</td><td>Goods that didn't conform to sample or specs, or were shipped without consent, are returned</td></tr></tbody></table>",
       "deep": [
        [
         "How a claim works",
         "<ol><li>Identify imports (by entry and line) with duties paid.</li><li>Match them to exports or destructions under the rules for the claim type, within the time limits. Claims must be filed within 5 years of importation.</li><li>Gather proof of export (EEI, bills of lading) or destruction, and manufacturing records for manufacturing claims.</li><li>File the claim electronically in ACE. Manufacturers operate under a drawback ruling.</li><li>With a bond and CBP approval, <b>accelerated payment</b> gets refunds before the claim is liquidated, and a <b>waiver of prior notice</b> avoids notifying CBP before each export.</li><li>Keep records (generally 3 years after the claim liquidates).</li></ol>"
        ],
        [
         "Key rules",
         "<ul><li>A party that didn't import can still claim if import rights are transferred down the supply chain with the right documentation.</li><li>Substitution refunds are capped at the lesser of the duty on the import or on the substituted goods.</li><li>AD/CVD duties are never refundable through drawback. Other special tariffs depend on each measure's terms.</li><li>Exports to Canada and Mexico face USMCA limits on drawback.</li></ul>"
        ]
       ]
      },
      {
       "id": "how-comparing-duty-deferral-relief-programs",
       "t": "Comparing duty deferral & relief programs",
       "side": "Import",
       "sum": "FTZ vs. bonded warehouse vs. TIB vs. drawback vs. Chapter 98: which one fits which situation.",
       "body": "<table><thead><tr><th>Program</th><th>What it does</th><th>Time limit</th><th>Manufacturing?</th><th>Best for</th></tr></thead><tbody>\n<tr><td>Foreign-Trade Zone</td><td>Defers duty; none on re-exports; can change the duty rate via production</td><td>None</td><td>Yes, with FTZ Board approval</td><td>High volumes, mixed domestic and export flows, inverted tariffs</td></tr>\n<tr><td>Bonded warehouse</td><td>Defers duty while goods are stored; none if exported</td><td>Up to 5 years</td><td>Only in a manufacturing warehouse, and only for export</td><td>Storage pending sale or export, simple manipulation</td></tr>\n<tr><td>TIB</td><td>Duty-free temporary entry under bond</td><td>1 year, extendable up to 3 years total</td><td>No (limited processing only)</td><td>Samples, testing, repair, exhibitions</td></tr>\n<tr><td>Duty drawback</td><td>Refunds duty already paid</td><td>Claim within 5 years</td><td>Yes (manufacturing drawback)</td><td>Companies that pay duty, then export or destroy</td></tr>\n<tr><td>Chapter 98 (9801/9802)</td><td>Duty-free return of US goods; duty only on foreign value added</td><td>Per transaction</td><td>Assembly abroad (9802)</td><td>US goods sent abroad for processing and returned</td></tr></tbody></table>\n<p>Bonded warehouses come in 11 classes. Examples are private importer warehouses, public warehouses, manufacturing warehouses for export, warehouses for cleaning, sorting and repacking, and duty-free stores.</p>",
       "deep": []
      }
     ]
    },
    {
     "name": "Export controls & sanctions mechanics",
     "items": [
      {
       "id": "how-making-an-export-license-decision",
       "t": "Making an export license decision",
       "side": "Export",
       "sum": "The step-by-step analysis behind “do we need a license?” for a product, software or technology.",
       "body": "<p>BIS frames it as five questions: <b>What</b> is it? <b>Where</b> is it going? <b>Who</b> will receive it? <b>What</b> will they do with it? <b>What else</b> do they do?</p>\n<ol><li><b>Jurisdiction.</b> Is the item on the USML (ITAR) or “specially designed” for a defense article? If not, is it subject to the EAR, and not excluded (for example, published information)? If unclear, request a Commodity Jurisdiction.</li>\n<li><b>Classification.</b> Find the ECCN by matching technical parameters, or confirm EAR99. ITAR items get a USML category.</li>\n<li><b>Country Chart.</b> Read the ECCN's reasons for control, then check the Commerce Country Chart for the destination. An “X” means a license is required unless an exception applies.</li>\n<li><b>Parties & end use.</b> Screen everyone against the Entity List, Denied Persons List, Unverified List, MEU List and SDN List. Check Part 744 end-use controls (military, WMD, certain advanced computing) and resolve red flags.</li>\n<li><b>Embargoes.</b> Check Part 746 and OFAC rules for comprehensively sanctioned destinations, which can catch even EAR99 items.</li>\n<li><b>License exception.</b> If a license is needed, see whether an exception in Part 740 (e.g. LVS, TMP, RPL, ENC, STA) applies, meeting all its conditions.</li>\n<li><b>Apply.</b> Otherwise apply through SNAP-R (BIS) or DECCS (ITAR). Processing takes weeks to months. Licenses carry provisos to track.</li>\n<li><b>Ship & document.</b> File EEI where required with the ECCN and license or exception, add the Destination Control Statement, and keep records for 5 years.</li></ol>",
       "deep": [
        [
         "Don't forget technology",
         "<p>Emailing drawings, giving foreign colleagues server access, or showing technical data to a foreign national employee in the US can all be exports or <b>deemed exports</b>. That's why companies run Technology Control Plans.</p>"
        ],
        [
         "Reexports & foreign-made items",
         "<p>US controls follow the item. A US-origin item resold from Germany to a third country is a reexport subject to the EAR. Foreign-made items can also be caught if they contain more than the de minimis level of controlled US content, or under a Foreign Direct Product Rule.</p>"
        ]
       ]
      },
      {
       "id": "how-how-us-sanctions-work",
       "t": "How US sanctions work",
       "side": "Both",
       "sum": "Who is covered, what blocking means, the 50% rule, licenses, reporting, and how sanctions differ from export controls.",
       "body": "<ul><li><b>Comprehensive:</b> broad embargoes on a country or region (e.g. Cuba, Iran, North Korea). Nearly all dealings by US persons are prohibited.</li><li><b>List-based:</b> targeting specific people and entities on the SDN List, wherever they are.</li><li><b>Sectoral & activity-based:</b> narrower restrictions on certain types of dealings (debt, equity, services) with entities in certain sectors.</li></ul>",
       "deep": [
        [
         "Who must comply",
         "<ul><li><b>US persons:</b> US citizens and permanent residents anywhere, US-organized companies and their foreign branches, and anyone in the US.</li><li>Some programs also cover foreign subsidiaries of US companies (Cuba, Iran).</li><li><b>Non-US persons</b> can violate US sanctions by causing a US person to violate them, for example by routing US-dollar payments through US banks.</li><li><b>Secondary sanctions</b> threaten penalties against non-US persons who deal with certain targets, even with no US connection.</li><li><b>Facilitation:</b> US persons can't approve, finance or help a foreign person do what they themselves couldn't do.</li></ul>"
        ],
        [
         "Blocking vs. rejecting",
         "<p>Property and interests in property of an SDN that come into a US person's possession must be <b>blocked</b> (frozen) and reported to OFAC within 10 business days. Prohibited transactions that don't involve blockable property are <b>rejected</b> and also reported.</p>"
        ],
        [
         "The 50% rule",
         "<p>Any entity owned 50% or more, directly or indirectly, individually or in total, by one or more blocked persons is itself blocked, even if it's not on the list. Ownership research is part of screening.</p>"
        ],
        [
         "Licenses",
         "<ul><li><b>General licenses</b> are published authorizations anyone can use if they meet the conditions (e.g. for humanitarian trade or wind-down periods).</li><li><b>Specific licenses</b> are issued to an applicant for a particular activity.</li></ul>"
        ],
        [
         "Enforcement",
         "<p>Civil liability is strict (no intent required). OFAC weighs whether a case is egregious and whether it was voluntarily disclosed. The statute of limitations and recordkeeping period are both 10 years.</p>"
        ],
        [
         "Sanctions vs. export controls",
         "<p>Export controls attach to <b>items</b> (goods, software, technology) and where and to whom they go. Sanctions attach to <b>people and transactions</b>, including services, payments and investments, even when no goods move. Most trade compliance programs manage both together through screening.</p>"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "projects",
   "name": "Project types",
   "intro": "The engagements a trade advisory team is hired to do, grouped by what the client is trying to achieve. Each lists typical deliverables and the data or inputs you will need.",
   "groups": [
    {
     "name": "Duty savings & recovery",
     "items": [
      {
       "id": "projects-duty-drawback-program",
       "t": "Duty drawback program",
       "side": "Both",
       "sum": "Recovers up to 99% of duties paid on imports that are later exported or destroyed. Feasibility study, data matching of imports to exports, claim preparation in ACE, and an ongoing claim program.",
       "facts": [
        [
         "Deliverables",
         "Refund estimate, claim files, written procedures"
        ],
        [
         "Inputs",
         "ACE entry data, export records, BOMs, inventory records"
        ]
       ]
      },
      {
       "id": "projects-foreign-trade-zone-feasibility-activation",
       "t": "Foreign-Trade Zone feasibility & activation",
       "side": "Import",
       "sum": "Models FTZ benefits (inverted tariffs, duty-free re-exports, scrap and waste, weekly-entry MPF savings, cash-flow deferral), then supports the FTZ Board application, CBP activation and inventory controls.",
       "facts": [
        [
         "Deliverables",
         "Savings model, application, inventory-control procedures"
        ],
        [
         "Inputs",
         "Import volumes and rates, flows to US market vs. export"
        ]
       ]
      },
      {
       "id": "projects-fta-qualification-utilization",
       "t": "FTA qualification & utilization",
       "side": "Both",
       "sum": "Finds products that qualify for USMCA or other FTAs but aren't claimed, runs rules-of-origin analysis (tariff shift, RVC), collects supplier support, and files post-importation claims. On exports, certifies origin so customers can claim preference.",
       "facts": [
        [
         "Deliverables",
         "Qualification analyses, certifications, savings estimate"
        ],
        [
         "Inputs",
         "BOMs with HTS and origin of inputs, cost data, supplier declarations"
        ]
       ]
      },
      {
       "id": "projects-first-sale-for-export",
       "t": "First sale for export",
       "side": "Import",
       "sum": "Values goods at the factory-to-middleman price in multi-tier supply chains. Tests whether the first sale is bona fide and clearly destined for the US, and builds the documentation package.",
       "facts": [
        [
         "Deliverables",
         "Eligibility assessment, documentation protocol, savings estimate"
        ],
        [
         "Inputs",
         "Factory invoices, contracts, payment proof, production records"
        ]
       ]
      },
      {
       "id": "projects-valuation-optimization",
       "t": "Valuation optimization",
       "side": "Import",
       "sum": "Removes non-dutiable costs from declared value (international freight, buying commissions, certain post-import charges) and confirms assists and royalties are handled correctly.",
       "facts": [
        [
         "Deliverables",
         "Value build-up review, corrected declaration approach"
        ],
        [
         "Inputs",
         "Invoices, contracts, intercompany agreements, freight data"
        ]
       ]
      },
      {
       "id": "projects-duty-refund-recovery",
       "t": "Duty refund recovery",
       "side": "Import",
       "sum": "Finds overpaid duties and recovers them through post summary corrections, protests, reconciliation or court-ordered refunds, while tracking liquidation and protest deadlines.",
       "facts": [
        [
         "Deliverables",
         "Refund inventory, filings, deadline tracker"
        ],
        [
         "Inputs",
         "ACE data, liquidation dates, classification and rate history"
        ]
       ]
      },
      {
       "id": "projects-tariff-exclusion-inclusion-requests",
       "t": "Tariff exclusion & inclusion requests",
       "side": "Import",
       "sum": "Prepares requests and comments in Section 301, Section 232 and similar processes, and monitors grants, expirations and renewals.",
       "facts": [
        [
         "Deliverables",
         "Requests and comments, exclusion tracker"
        ],
        [
         "Inputs",
         "Product specs, sourcing data, domestic availability evidence"
        ]
       ]
      },
      {
       "id": "projects-temporary-import-programs",
       "t": "Temporary import programs",
       "side": "Both",
       "sum": "Sets up TIB, ATA Carnet and Chapter 98 (9801/9802) treatment for samples, repairs, US goods returned and goods assembled abroad.",
       "facts": [
        [
         "Deliverables",
         "Eligibility review, procedures"
        ],
        [
         "Inputs",
         "Shipment types, repair and return flows"
        ]
       ]
      }
     ]
    },
    {
     "name": "Tariff & supply chain strategy",
     "items": [
      {
       "id": "projects-tariff-impact-modeling",
       "t": "Tariff impact modeling",
       "side": "Import",
       "sum": "Maps import spend by HTS and origin, layers on special tariffs (232, 301, AD/CVD) and models scenarios for new or changing measures.",
       "facts": [
        [
         "Deliverables",
         "Exposure model, dashboards, mitigation options"
        ],
        [
         "Inputs",
         "ACE ES-003 data, spend forecasts, sourcing plans"
        ]
       ]
      },
      {
       "id": "projects-origin-planning-substantial-transformation",
       "t": "Origin planning & substantial transformation",
       "side": "Import",
       "sum": "Determines origin when production moves or is split across countries, and supports binding ruling requests to lock in the answer.",
       "facts": [
        [
         "Deliverables",
         "Origin memos, ruling requests"
        ],
        [
         "Inputs",
         "Process flows, BOMs, cost data by step"
        ]
       ]
      },
      {
       "id": "projects-sourcing-supply-chain-reconfiguration",
       "t": "Sourcing & supply chain reconfiguration",
       "side": "Both",
       "sum": "Compares alternative sourcing or manufacturing countries on duty rates, FTA access, AD/CVD and forced-labor risk, and total landed cost.",
       "facts": [
        [
         "Deliverables",
         "Landed-cost comparisons, country scorecards"
        ],
        [
         "Inputs",
         "Supplier quotes, freight, tariff data"
        ]
       ]
      },
      {
       "id": "projects-customs-transfer-pricing-alignment",
       "t": "Customs & transfer pricing alignment",
       "side": "Import",
       "sum": "Aligns intercompany pricing for income tax and customs: related-party value support (circumstances of sale), handling of year-end TP adjustments through reconciliation or PSCs.",
       "facts": [
        [
         "Deliverables",
         "Related-party valuation study, adjustment procedures"
        ],
        [
         "Inputs",
         "TP study, intercompany agreements, entry data"
        ]
       ]
      },
      {
       "id": "projects-classification-tariff-engineering-strategy",
       "t": "Classification & tariff engineering strategy",
       "side": "Import",
       "sum": "Reviews product design and specs to identify legitimate lower-duty classifications before import.",
       "facts": [
        [
         "Deliverables",
         "Classification options memo, ruling strategy"
        ],
        [
         "Inputs",
         "Engineering specs, samples, rulings history"
        ]
       ]
      },
      {
       "id": "projects-trade-operating-model-design",
       "t": "Trade operating model design",
       "side": "Both",
       "sum": "Defines who owns trade decisions, how brokers are managed, what is centralized, which KPIs and controls apply, and how the function is staffed.",
       "facts": [
        [
         "Deliverables",
         "Target operating model, RACI, KPI set"
        ],
        [
         "Inputs",
         "Org charts, current processes, broker contracts"
        ]
       ]
      }
     ]
    },
    {
     "name": "Import compliance & risk",
     "items": [
      {
       "id": "projects-classification-review",
       "t": "Classification review",
       "side": "Import",
       "sum": "Tests HTS classifications across the product catalog, builds a classification database with rationale, and flags errors and exposure.",
       "facts": [
        [
         "Deliverables",
         "Classification matrix, findings, exposure estimate"
        ],
        [
         "Inputs",
         "Product master, specs, entry data"
        ]
       ]
      },
      {
       "id": "projects-valuation-related-party-review",
       "t": "Valuation & related-party review",
       "side": "Import",
       "sum": "Checks declared values for missing assists, royalties, proceeds or TP adjustments, and supports related-party pricing.",
       "facts": [
        [
         "Deliverables",
         "Valuation findings, remediation steps"
        ],
        [
         "Inputs",
         "Invoices, contracts, royalty and assist records"
        ]
       ]
      },
      {
       "id": "projects-import-compliance-assessment-health-check",
       "t": "Import compliance assessment (health check)",
       "side": "Import",
       "sum": "Tests a sample of entries against source documents and evaluates internal controls against CBP's Focused Assessment expectations.",
       "facts": [
        [
         "Deliverables",
         "Gap report, risk ranking, remediation roadmap"
        ],
        [
         "Inputs",
         "ACE data, entry packets, procedures"
        ]
       ]
      },
      {
       "id": "projects-broker-management-audit",
       "t": "Broker management & audit",
       "side": "Import",
       "sum": "Selects and oversees customs brokers: SOPs, instruction letters, accuracy testing of broker-filed entries.",
       "facts": [
        [
         "Deliverables",
         "Broker scorecards, SOPs, audit results"
        ],
        [
         "Inputs",
         "Entry packets, broker instructions"
        ]
       ]
      },
      {
       "id": "projects-focused-assessment-audit-support",
       "t": "Focused Assessment & audit support",
       "side": "Import",
       "sum": "Prepares for and manages CBP Regulatory Audit reviews, including pre-assessment surveys, sampling and corrective action plans.",
       "facts": [
        [
         "Deliverables",
         "Readiness assessment, audit response, CAP"
        ],
        [
         "Inputs",
         "Procedures, controls evidence, entry samples"
        ]
       ]
      },
      {
       "id": "projects-prior-disclosure-remediation",
       "t": "Prior disclosure & remediation",
       "side": "Import",
       "sum": "Investigates errors, quantifies loss of revenue, prepares a prior disclosure to CBP, and fixes the root cause.",
       "facts": [
        [
         "Deliverables",
         "Disclosure package, loss calculation, control fixes"
        ],
        [
         "Inputs",
         "Entry data over the lookback period, corrected positions"
        ]
       ]
      },
      {
       "id": "projects-forced-labor-supply-chain-traceability",
       "t": "Forced labor & supply chain traceability",
       "side": "Import",
       "sum": "Maps supply chains to raw materials, builds UFLPA and WRO documentation packages, and responds to CBP detentions.",
       "facts": [
        [
         "Deliverables",
         "Supply chain maps, traceability packages, detention responses"
        ],
        [
         "Inputs",
         "Supplier data, production and shipping records"
        ]
       ]
      },
      {
       "id": "projects-ad-cvd-exposure-review",
       "t": "AD/CVD exposure review",
       "side": "Import",
       "sum": "Screens imports against antidumping and countervailing duty orders, analyzes scope questions and tracks cash deposits and reviews.",
       "facts": [
        [
         "Deliverables",
         "Exposure list, scope analysis"
        ],
        [
         "Inputs",
         "Product descriptions, origin, manufacturer data"
        ]
       ]
      },
      {
       "id": "projects-partner-agency-compliance",
       "t": "Partner agency compliance",
       "side": "Import",
       "sum": "Reviews requirements from FDA, EPA (TSCA), USDA, CPSC, FCC, the Lacey Act and others that apply to specific products.",
       "facts": [
        [
         "Deliverables",
         "Agency requirement matrix, procedures"
        ],
        [
         "Inputs",
         "Product catalog, materials, intended use"
        ]
       ]
      },
      {
       "id": "projects-ctpat-application-validation",
       "t": "CTPAT application & validation",
       "side": "Import",
       "sum": "Prepares the supply chain security profile, minimum-security-criteria evidence and validation for CTPAT membership.",
       "facts": [
        [
         "Deliverables",
         "Security profile, gap closure plan"
        ],
        [
         "Inputs",
         "Facility security, partner vetting, IT security"
        ]
       ]
      }
     ]
    },
    {
     "name": "Export controls & sanctions",
     "items": [
      {
       "id": "projects-jurisdiction-classification-eccn-project",
       "t": "Jurisdiction & classification (ECCN) project",
       "side": "Export",
       "sum": "Determines ITAR vs. EAR jurisdiction and classifies hardware, software and technology, with documented rationale.",
       "facts": [
        [
         "Deliverables",
         "Classification matrix, CJ or CCATS requests"
        ],
        [
         "Inputs",
         "Technical specs, engineering interviews, encryption details"
        ]
       ]
      },
      {
       "id": "projects-export-compliance-program-design-or-assessment",
       "t": "Export compliance program design or assessment",
       "side": "Export",
       "sum": "Builds or tests a program against BIS's eight elements and DDTC and OFAC expectations.",
       "facts": [
        [
         "Deliverables",
         "ECP manual, gap assessment, training"
        ],
        [
         "Inputs",
         "Current procedures, transaction samples"
        ]
       ]
      },
      {
       "id": "projects-restricted-party-screening",
       "t": "Restricted party screening",
       "side": "Export",
       "sum": "Implements and tunes screening of customers, suppliers, banks and intermediaries, including ownership (OFAC 50% rule) checks.",
       "facts": [
        [
         "Deliverables",
         "Screening procedures, tool configuration, hit-resolution workflow"
        ],
        [
         "Inputs",
         "Customer and vendor master data"
        ]
       ]
      },
      {
       "id": "projects-sanctions-risk-assessment",
       "t": "Sanctions risk assessment",
       "side": "Both",
       "sum": "Maps exposure to sanctioned countries and parties through sales, distributors, sourcing, payments and ownership.",
       "facts": [
        [
         "Deliverables",
         "Risk assessment, controls roadmap"
        ],
        [
         "Inputs",
         "Sales and distributor data, ownership structures"
        ]
       ]
      },
      {
       "id": "projects-licensing-license-management",
       "t": "Licensing & license management",
       "side": "Export",
       "sum": "Prepares license applications and agreements (BIS, DDTC, OFAC), and tracks provisos, quantities, values and expirations.",
       "facts": [
        [
         "Deliverables",
         "Applications, license tracker"
        ],
        [
         "Inputs",
         "Transaction details, end-user statements"
        ]
       ]
      },
      {
       "id": "projects-deemed-exports-technology-control-plans",
       "t": "Deemed exports & technology control plans",
       "side": "Export",
       "sum": "Controls release of technology to foreign persons in the US: hiring reviews, IT access, facility controls.",
       "facts": [
        [
         "Deliverables",
         "TCP, deemed-export licensing analysis"
        ],
        [
         "Inputs",
         "Workforce nationality data, technology inventory"
        ]
       ]
      },
      {
       "id": "projects-internal-investigation-voluntary-self-disclosure",
       "t": "Internal investigation & voluntary self-disclosure",
       "side": "Export",
       "sum": "Investigates suspected violations, quantifies them, and prepares disclosures to BIS, DDTC or OFAC.",
       "facts": [
        [
         "Deliverables",
         "Investigation report, disclosure, remedial measures"
        ],
        [
         "Inputs",
         "Shipment data, emails, screening logs"
        ]
       ]
      },
      {
       "id": "projects-end-use-end-user-due-diligence",
       "t": "End-use / end-user due diligence",
       "side": "Export",
       "sum": "Builds Know-Your-Customer and red-flag reviews to prevent diversion to prohibited users or destinations.",
       "facts": [
        [
         "Deliverables",
         "KYC procedures, red-flag escalation workflow"
        ],
        [
         "Inputs",
         "Customer onboarding data, order patterns"
        ]
       ]
      },
      {
       "id": "projects-anti-boycott-compliance",
       "t": "Anti-boycott compliance",
       "side": "Export",
       "sum": "Identifies boycott-related language in contracts, letters of credit and purchase orders, and sets up BIS and IRS reporting.",
       "facts": [
        [
         "Deliverables",
         "Review procedures, reporting process"
        ],
        [
         "Inputs",
         "Contracts, LCs, tenders"
        ]
       ]
      },
      {
       "id": "projects-eei-aes-filing-review",
       "t": "EEI / AES filing review",
       "side": "Export",
       "sum": "Tests accuracy and timeliness of export filings, including routed transactions handled by forwarders.",
       "facts": [
        [
         "Deliverables",
         "Error findings, corrective procedures"
        ],
        [
         "Inputs",
         "ACE export data, shipping documents"
        ]
       ]
      }
     ]
    },
    {
     "name": "Transactions & corporate events",
     "items": [
      {
       "id": "projects-m-a-trade-due-diligence",
       "t": "M&A trade due diligence",
       "side": "Both",
       "sum": "Assesses a target's import and export compliance, contingent liabilities (unpaid duties, penalties, export violations), FTA reliance and licenses.",
       "facts": [
        [
         "Deliverables",
         "Diligence report, exposure estimate, SPA considerations"
        ],
        [
         "Inputs",
         "Target's ACE data, licenses, disclosures, procedures"
        ]
       ]
      },
      {
       "id": "projects-post-merger-integration",
       "t": "Post-merger integration",
       "side": "Both",
       "sum": "Combines importer numbers, bonds, brokers, licenses, screening tools and trade systems after a deal.",
       "facts": [
        [
         "Deliverables",
         "Integration plan, Day-1 checklist"
        ],
        [
         "Inputs",
         "Both companies' trade setups"
        ]
       ]
      },
      {
       "id": "projects-market-entry-entity-setup",
       "t": "Market entry & entity setup",
       "side": "Both",
       "sum": "Sets up importer-of-record structures, non-resident importer models, registrations (e.g. EU EORI) and VAT handling for new markets.",
       "facts": [
        [
         "Deliverables",
         "IOR structure memo, registration checklist"
        ],
        [
         "Inputs",
         "Planned flows, entity structure"
        ]
       ]
      },
      {
       "id": "projects-divestiture-carve-out",
       "t": "Divestiture & carve-out",
       "side": "Both",
       "sum": "Separates trade functions, transfers licenses and rulings, and builds transition service agreements.",
       "facts": [
        [
         "Deliverables",
         "Separation plan, TSA terms"
        ],
        [
         "Inputs",
         "Licenses, rulings, systems inventory"
        ]
       ]
      }
     ]
    },
    {
     "name": "Technology, data & managed services",
     "items": [
      {
       "id": "projects-global-trade-management-gtm-implementation",
       "t": "Global trade management (GTM) implementation",
       "side": "Both",
       "sum": "Configures trade software for classification master data, screening, license determination, FTA qualification and customs filing interfaces.",
       "facts": [
        [
         "Deliverables",
         "Design, configuration, testing, cutover"
        ],
        [
         "Inputs",
         "ERP data, business processes"
        ]
       ]
      },
      {
       "id": "projects-trade-data-analytics",
       "t": "Trade data analytics",
       "side": "Import",
       "sum": "Analyzes ACE reports and ERP data to find errors, savings and trends, and builds dashboards.",
       "facts": [
        [
         "Deliverables",
         "Analytics models, dashboards"
        ],
        [
         "Inputs",
         "ACE ES-003 and other reports, ERP extracts"
        ]
       ]
      },
      {
       "id": "projects-product-master-data-cleanup",
       "t": "Product master data cleanup",
       "side": "Both",
       "sum": "Cleans and enriches HTS, ECCN, country of origin and value fields in the product master.",
       "facts": [
        [
         "Deliverables",
         "Clean master data, governance rules"
        ],
        [
         "Inputs",
         "Product master, specs"
        ]
       ]
      },
      {
       "id": "projects-managed-services",
       "t": "Managed services",
       "side": "Both",
       "sum": "Runs ongoing trade work for a client: classification, screening, drawback filing, FTA certifications, monitoring.",
       "facts": [
        [
         "Deliverables",
         "Service levels, periodic reporting"
        ],
        [
         "Inputs",
         "Ongoing data feeds"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "cases",
   "name": "Case types",
   "intro": "The enforcement matters, proceedings and disputes you will see, by forum. Advisors support the analysis, quantification and documentation; trade counsel usually leads anything in court.",
   "groups": [
    {
     "name": "CBP enforcement & administrative matters",
     "items": [
      {
       "id": "cases-penalty-case-19-u-s-c-1592",
       "t": "Penalty case (19 U.S.C. §1592)",
       "side": "Import",
       "sum": "CBP alleges material false statements or omissions. Sequence: pre-penalty notice, penalty notice, petition for mitigation (§1618). If unpaid, the government sues at the CIT.",
       "facts": [
        [
         "Forum",
         "CBP Fines, Penalties & Forfeitures; CIT"
        ]
       ]
      },
      {
       "id": "cases-liquidated-damages-claim",
       "t": "Liquidated damages claim",
       "side": "Import",
       "sum": "CBP claims against the customs bond for breaching a bond condition (e.g. late filing, failure to redeliver goods). Resolved by petition for cancellation or mitigation.",
       "facts": [
        [
         "Forum",
         "CBP"
        ]
       ]
      },
      {
       "id": "cases-seizure-forfeiture",
       "t": "Seizure & forfeiture",
       "side": "Import",
       "sum": "Goods seized for violations (e.g. counterfeits, prohibited goods). The owner can petition, make an offer in compromise, or ask for referral to court.",
       "facts": [
        [
         "Forum",
         "CBP; federal district court"
        ]
       ]
      },
      {
       "id": "cases-detention-exclusion",
       "t": "Detention & exclusion",
       "side": "Import",
       "sum": "CBP holds goods for admissibility questions (agency rules, forced labor, IPR). If not decided within 30 days, goods are treated as excluded and can be protested.",
       "facts": [
        [
         "Forum",
         "CBP"
        ]
       ]
      },
      {
       "id": "cases-protest",
       "t": "Protest",
       "side": "Import",
       "sum": "Administrative challenge to liquidation or other CBP decisions, with optional further review at a higher level. A denial can be taken to the CIT.",
       "facts": [
        [
         "Forum",
         "CBP; CIT"
        ]
       ]
      },
      {
       "id": "cases-ruling-request-internal-advice",
       "t": "Ruling request & internal advice",
       "side": "Import",
       "sum": "Requests for a binding ruling on a prospective import, or headquarters advice on a current transaction, plus requests to reconsider rulings.",
       "facts": [
        [
         "Forum",
         "CBP National Commodity Specialist Division; CBP Regulations & Rulings"
        ]
       ]
      },
      {
       "id": "cases-cbp-audits",
       "t": "CBP audits",
       "side": "Import",
       "sum": "Focused Assessments, Quick Response Audits and drawback audits by CBP Regulatory Audit.",
       "facts": [
        [
         "Forum",
         "CBP Regulatory Audit"
        ]
       ]
      },
      {
       "id": "cases-eapa-evasion-investigation",
       "t": "EAPA evasion investigation",
       "side": "Import",
       "sum": "Allegation that an importer evaded AD/CVD duties (often by transshipment). CBP can impose interim measures, then issues a determination subject to administrative review and CIT appeal.",
       "facts": [
        [
         "Forum",
         "CBP Trade Remedy Law Enforcement Directorate; CIT"
        ]
       ]
      },
      {
       "id": "cases-forced-labor-detention",
       "t": "Forced labor detention",
       "side": "Import",
       "sum": "Goods detained under a WRO, Finding or UFLPA. Responses include admissibility documentation, applicability reviews, exception requests, and petitions to modify a WRO.",
       "facts": [
        [
         "Forum",
         "CBP; DHS Forced Labor Enforcement Task Force"
        ]
       ]
      }
     ]
    },
    {
     "name": "Trade remedy & tariff proceedings",
     "items": [
      {
       "id": "cases-ad-cvd-investigation",
       "t": "AD/CVD investigation",
       "side": "Import",
       "sum": "Domestic industry petitions; Commerce determines dumping or subsidy margins and the ITC determines injury, each with preliminary and final phases. An affirmative outcome results in an order.",
       "facts": [
        [
         "Forum",
         "Commerce Enforcement & Compliance; USITC"
        ]
       ]
      },
      {
       "id": "cases-administrative-review",
       "t": "Administrative review",
       "side": "Import",
       "sum": "Annual review of an order setting final duty rates for a period. Respondents answer questionnaires and may be verified.",
       "facts": [
        [
         "Forum",
         "Commerce"
        ]
       ]
      },
      {
       "id": "cases-new-shipper-review",
       "t": "New shipper review",
       "side": "Import",
       "sum": "Lets a new exporter or producer get its own rate under an existing order.",
       "facts": [
        [
         "Forum",
         "Commerce"
        ]
       ]
      },
      {
       "id": "cases-scope-circumvention-inquiries",
       "t": "Scope & circumvention inquiries",
       "side": "Import",
       "sum": "Scope: does a product fall under an order? Circumvention: is the order being evaded through minor alterations or third-country or US assembly?",
       "facts": [
        [
         "Forum",
         "Commerce"
        ]
       ]
      },
      {
       "id": "cases-changed-circumstances-sunset-reviews",
       "t": "Changed circumstances & sunset reviews",
       "side": "Import",
       "sum": "Changed circumstances: revisiting an order after a material change. Sunset: five-year review of whether to keep an order.",
       "facts": [
        [
         "Forum",
         "Commerce; USITC"
        ]
       ]
      },
      {
       "id": "cases-section-201-safeguard",
       "t": "Section 201 safeguard",
       "side": "Import",
       "sum": "ITC investigates whether rising imports seriously injure an industry; the President decides relief.",
       "facts": [
        [
         "Forum",
         "USITC; President"
        ]
       ]
      },
      {
       "id": "cases-section-232-investigation",
       "t": "Section 232 investigation",
       "side": "Import",
       "sum": "Commerce investigates national-security threats from imports and the President decides action. Includes inclusion and exclusion processes.",
       "facts": [
        [
         "Forum",
         "Commerce BIS; President"
        ]
       ]
      },
      {
       "id": "cases-section-301-investigation",
       "t": "Section 301 investigation",
       "side": "Import",
       "sum": "USTR investigates unfair foreign practices; actions include tariffs, with comment periods, exclusions and periodic reviews.",
       "facts": [
        [
         "Forum",
         "USTR"
        ]
       ]
      },
      {
       "id": "cases-section-337-investigation",
       "t": "Section 337 investigation",
       "side": "Import",
       "sum": "Unfair practices in import trade, mostly patent infringement. Exclusion orders are enforced by CBP at the border.",
       "facts": [
        [
         "Forum",
         "USITC"
        ]
       ]
      }
     ]
    },
    {
     "name": "Export control & sanctions enforcement",
     "items": [
      {
       "id": "cases-bis-administrative-enforcement",
       "t": "BIS administrative enforcement",
       "side": "Export",
       "sum": "Charging letters, settlements, civil penalties and denial orders. Temporary Denial Orders can cut off export privileges quickly.",
       "facts": [
        [
         "Forum",
         "BIS Office of Export Enforcement"
        ]
       ]
      },
      {
       "id": "cases-bis-voluntary-self-disclosure-resolution",
       "t": "BIS voluntary self-disclosure resolution",
       "side": "Export",
       "sum": "Resolution of a company's VSD: no action, warning letter, or penalty (with disclosure credit).",
       "facts": [
        [
         "Forum",
         "BIS"
        ]
       ]
      },
      {
       "id": "cases-ddtc-consent-agreement",
       "t": "DDTC consent agreement",
       "side": "Export",
       "sum": "ITAR settlement typically combining a penalty with a special compliance officer, audits and remedial measures.",
       "facts": [
        [
         "Forum",
         "DDTC"
        ]
       ]
      },
      {
       "id": "cases-ofac-enforcement",
       "t": "OFAC enforcement",
       "side": "Both",
       "sum": "Outcomes range from no action and cautionary letters to findings of violation and civil penalties, calibrated by OFAC's Enforcement Guidelines (egregious vs. non-egregious).",
       "facts": [
        [
         "Forum",
         "OFAC"
        ]
       ]
      },
      {
       "id": "cases-criminal-export-or-sanctions-case",
       "t": "Criminal export or sanctions case",
       "side": "Export",
       "sum": "Willful violations prosecuted by DOJ, often with BIS, HSI and FBI.",
       "facts": [
        [
         "Forum",
         "DOJ National Security Division; US Attorneys"
        ]
       ]
      },
      {
       "id": "cases-anti-boycott-enforcement",
       "t": "Anti-boycott enforcement",
       "side": "Export",
       "sum": "Penalties for furnishing prohibited boycott information or failing to report boycott requests.",
       "facts": [
        [
         "Forum",
         "BIS Office of Antiboycott Compliance"
        ]
       ]
      }
     ]
    },
    {
     "name": "Litigation & international disputes",
     "items": [
      {
       "id": "cases-court-of-international-trade-litigation",
       "t": "Court of International Trade litigation",
       "side": "Both",
       "sum": "Challenges to protest denials (28 U.S.C. §1581(a)), AD/CVD determinations (§1581(c)) and other trade actions under residual jurisdiction (§1581(i)), plus government penalty collection suits.",
       "facts": [
        [
         "Forum",
         "CIT; appeals to the Federal Circuit"
        ]
       ]
      },
      {
       "id": "cases-false-claims-act-customs-fraud",
       "t": "False Claims Act customs fraud",
       "side": "Import",
       "sum": "Whistleblower (qui tam) or DOJ suits alleging an importer avoided duties (a 'reverse false claim'), with treble damages.",
       "facts": [
        [
         "Forum",
         "Federal district court; DOJ Civil Division"
        ]
       ]
      },
      {
       "id": "cases-wto-dispute-settlement",
       "t": "WTO dispute settlement",
       "side": "Both",
       "sum": "Government-to-government disputes over trade agreement obligations. The Appellate Body has been unable to hear appeals since 2019.",
       "facts": [
        [
         "Forum",
         "WTO"
        ]
       ]
      },
      {
       "id": "cases-usmca-dispute-mechanisms",
       "t": "USMCA dispute mechanisms",
       "side": "Both",
       "sum": "Chapter 10 binational panels review AD/CVD determinations; Chapter 31 handles state-to-state disputes; the Rapid Response Labor Mechanism targets labor rights at specific facilities.",
       "facts": [
        [
         "Forum",
         "USMCA panels"
        ]
       ]
      }
     ]
    },
    {
     "name": "Landmark cases to know",
     "items": [
      {
       "id": "cases-nissho-iwai-american-corp-v-united-states-fed-ci",
       "t": "Nissho Iwai American Corp. v. United States (Fed. Cir. 1992)",
       "side": "Import",
       "sum": "Foundation of the first sale rule: an earlier sale in a multi-tier chain can be the basis for transaction value."
      },
      {
       "id": "cases-united-states-v-u-s-shoe-corp-1998",
       "t": "United States v. U.S. Shoe Corp. (1998)",
       "side": "Export",
       "sum": "Supreme Court held the Harbor Maintenance Tax on exports violated the Constitution's Export Clause, leading to a mass refund process at the CIT."
      },
      {
       "id": "cases-united-states-v-mead-corp-2001",
       "t": "United States v. Mead Corp. (2001)",
       "side": "Import",
       "sum": "CBP ruling letters get only Skidmore-level weight (persuasive), not binding deference."
      },
      {
       "id": "cases-loper-bright-enterprises-v-raimondo-2024",
       "t": "Loper Bright Enterprises v. Raimondo (2024)",
       "side": "Both",
       "sum": "Overruled Chevron deference; courts now interpret ambiguous statutes themselves, which affects challenges to agency trade rules."
      },
      {
       "id": "cases-learning-resources-inc-v-trump-2026",
       "t": "Learning Resources, Inc. v. Trump (2026)",
       "side": "Import",
       "sum": "Supreme Court held IEEPA does not authorize the President to impose tariffs."
      }
     ]
    }
   ]
  },
  {
   "id": "organizations",
   "name": "Organizations",
   "intro": "Who regulates, adjudicates, advises and sets standards in global trade, and the professional groups and credentials in the field.",
   "groups": [
    {
     "name": "US government: imports",
     "items": [
      {
       "id": "organizations-u-s-customs-and-border-protection-cbp",
       "t": "U.S. Customs and Border Protection (CBP)",
       "side": "Import",
       "sum": "Enforces import laws and collects duties. Key offices: Office of Trade, Regulations & Rulings, Regulatory Audit, and the industry-based Centers of Excellence and Expertise (CEEs).",
       "links": [
        [
         "cbp.gov/trade",
         "https://www.cbp.gov/trade"
        ]
       ]
      },
      {
       "id": "organizations-commerce-enforcement-compliance-ita",
       "t": "Commerce, Enforcement & Compliance (ITA)",
       "side": "Import",
       "sum": "Runs AD/CVD investigations and reviews and administers the FTZ Board.",
       "links": [
        [
         "access.trade.gov",
         "https://access.trade.gov"
        ]
       ]
      },
      {
       "id": "organizations-u-s-international-trade-commission-usitc",
       "t": "U.S. International Trade Commission (USITC)",
       "side": "Import",
       "sum": "Injury determinations, Section 337 cases and the HTSUS.",
       "links": [
        [
         "hts.usitc.gov",
         "https://hts.usitc.gov"
        ]
       ]
      },
      {
       "id": "organizations-ustr",
       "t": "USTR",
       "side": "Both",
       "sum": "Negotiates trade agreements and runs Section 301.",
       "links": [
        [
         "ustr.gov",
         "https://ustr.gov"
        ]
       ]
      },
      {
       "id": "organizations-partner-government-agencies",
       "t": "Partner Government Agencies",
       "side": "Import",
       "sum": "FDA, USDA (APHIS, FSIS), EPA, CPSC, FCC, TTB, NHTSA, Fish & Wildlife and others with product-specific import rules."
      },
      {
       "id": "organizations-forced-labor-enforcement-task-force-fletf",
       "t": "Forced Labor Enforcement Task Force (FLETF)",
       "side": "Import",
       "sum": "DHS-led interagency group that maintains the UFLPA Entity List and strategy."
      },
      {
       "id": "organizations-homeland-security-investigations-hsi",
       "t": "Homeland Security Investigations (HSI)",
       "side": "Both",
       "sum": "DHS's criminal investigators for customs fraud, smuggling and export violations."
      }
     ]
    },
    {
     "name": "US government: exports & sanctions",
     "items": [
      {
       "id": "organizations-bureau-of-industry-and-security-bis",
       "t": "Bureau of Industry and Security (BIS)",
       "side": "Export",
       "sum": "Commerce bureau that administers the EAR. Includes Export Enforcement and the Office of Antiboycott Compliance.",
       "links": [
        [
         "bis.gov",
         "https://www.bis.gov"
        ]
       ]
      },
      {
       "id": "organizations-directorate-of-defense-trade-controls-ddtc",
       "t": "Directorate of Defense Trade Controls (DDTC)",
       "side": "Export",
       "sum": "State Department office that administers the ITAR, registrations and defense licenses.",
       "links": [
        [
         "pmddtc.state.gov",
         "https://www.pmddtc.state.gov"
        ]
       ]
      },
      {
       "id": "organizations-office-of-foreign-assets-control-ofac",
       "t": "Office of Foreign Assets Control (OFAC)",
       "side": "Both",
       "sum": "Treasury office that administers sanctions programs and the SDN List.",
       "links": [
        [
         "ofac.treasury.gov",
         "https://ofac.treasury.gov"
        ]
       ]
      },
      {
       "id": "organizations-census-bureau",
       "t": "Census Bureau",
       "side": "Export",
       "sum": "Writes the Foreign Trade Regulations and owns export statistics and EEI requirements."
      },
      {
       "id": "organizations-department-of-energy-nrc",
       "t": "Department of Energy & NRC",
       "side": "Export",
       "sum": "Control nuclear technology (DOE, 10 CFR Part 810) and nuclear equipment and materials (NRC)."
      },
      {
       "id": "organizations-cfius-outbound-investment",
       "t": "CFIUS & outbound investment",
       "side": "Both",
       "sum": "Treasury-led review of foreign investment into US businesses, and the program restricting certain US investments in sensitive technologies abroad."
      },
      {
       "id": "organizations-doj-national-security-division",
       "t": "DOJ National Security Division",
       "side": "Export",
       "sum": "Prosecutes criminal export control and sanctions violations."
      }
     ]
    },
    {
     "name": "Courts",
     "items": [
      {
       "id": "organizations-u-s-court-of-international-trade-cit",
       "t": "U.S. Court of International Trade (CIT)",
       "side": "Both",
       "sum": "Federal court in New York with nationwide jurisdiction over customs and trade cases.",
       "links": [
        [
         "cit.uscourts.gov",
         "https://www.cit.uscourts.gov"
        ]
       ]
      },
      {
       "id": "organizations-u-s-court-of-appeals-for-the-federal-circuit-caf",
       "t": "U.S. Court of Appeals for the Federal Circuit (CAFC)",
       "side": "Both",
       "sum": "Hears appeals from the CIT and the USITC's Section 337 decisions.",
       "links": [
        [
         "cafc.uscourts.gov",
         "https://cafc.uscourts.gov"
        ]
       ]
      },
      {
       "id": "organizations-u-s-supreme-court",
       "t": "U.S. Supreme Court",
       "side": "Both",
       "sum": "Final word on trade statutes and constitutional questions, e.g. tariff authority."
      }
     ]
    },
    {
     "name": "International bodies & regimes",
     "items": [
      {
       "id": "organizations-world-customs-organization-wco",
       "t": "World Customs Organization (WCO)",
       "side": "Import",
       "sum": "Maintains the Harmonized System and guidance on valuation, origin and the SAFE/AEO framework.",
       "links": [
        [
         "wcoomd.org",
         "https://www.wcoomd.org"
        ]
       ]
      },
      {
       "id": "organizations-world-trade-organization-wto",
       "t": "World Trade Organization (WTO)",
       "side": "Both",
       "sum": "Administers GATT, the Customs Valuation Agreement, the Trade Facilitation Agreement and dispute settlement.",
       "links": [
        [
         "wto.org",
         "https://www.wto.org"
        ]
       ]
      },
      {
       "id": "organizations-international-chamber-of-commerce-icc",
       "t": "International Chamber of Commerce (ICC)",
       "side": "Both",
       "sum": "Publishes the Incoterms rules and trade finance rules (e.g. UCP 600 for letters of credit)."
      },
      {
       "id": "organizations-multilateral-export-control-regimes",
       "t": "Multilateral export control regimes",
       "side": "Export",
       "sum": "Wassenaar Arrangement (conventional arms and dual-use), MTCR (missiles), Nuclear Suppliers Group, Australia Group (chemical/biological). Most CCL entries trace to them."
      },
      {
       "id": "organizations-un-security-council-sanctions-committees",
       "t": "UN Security Council sanctions committees",
       "side": "Export",
       "sum": "Set UN sanctions that member states implement in national law."
      },
      {
       "id": "organizations-oecd",
       "t": "OECD",
       "side": "Import",
       "sum": "Publishes the Transfer Pricing Guidelines that shape intercompany pricing used in customs valuation."
      }
     ]
    },
    {
     "name": "Key foreign regulators",
     "items": [
      {
       "id": "organizations-canada",
       "t": "Canada",
       "side": "Both",
       "sum": "Canada Border Services Agency (CBSA); Global Affairs Canada for export controls and sanctions."
      },
      {
       "id": "organizations-mexico",
       "t": "Mexico",
       "side": "Both",
       "sum": "ANAM (customs) and SAT (tax administration); IMMEX maquila program."
      },
      {
       "id": "organizations-european-union",
       "t": "European Union",
       "side": "Both",
       "sum": "European Commission DG TAXUD (customs) and DG TRADE; member-state customs authorities apply the Union Customs Code."
      },
      {
       "id": "organizations-united-kingdom",
       "t": "United Kingdom",
       "side": "Both",
       "sum": "HMRC (customs), Export Control Joint Unit (ECJU), and OFSI and OTSI (sanctions)."
      },
      {
       "id": "organizations-china",
       "t": "China",
       "side": "Both",
       "sum": "General Administration of Customs (GACC); MOFCOM for export controls, the Unreliable Entity List and countermeasures."
      },
      {
       "id": "organizations-japan-singapore",
       "t": "Japan & Singapore",
       "side": "Both",
       "sum": "Japan: Customs and METI (export controls). Singapore: Singapore Customs, a major transshipment and strategic-goods hub."
      }
     ]
    },
    {
     "name": "Industry & professional groups",
     "items": [
      {
       "id": "organizations-ncbfaa",
       "t": "NCBFAA",
       "side": "Import",
       "sum": "National Customs Brokers & Forwarders Association of America; offers the CCS and CES certifications."
      },
      {
       "id": "organizations-aaei",
       "t": "AAEI",
       "side": "Both",
       "sum": "American Association of Exporters and Importers, a major trade advocacy group."
      },
      {
       "id": "organizations-naftz",
       "t": "NAFTZ",
       "side": "Import",
       "sum": "National Association of Foreign-Trade Zones."
      },
      {
       "id": "organizations-coac",
       "t": "COAC",
       "side": "Import",
       "sum": "Commercial Customs Operations Advisory Committee, the private sector's formal advisory committee to CBP; holds public meetings."
      },
      {
       "id": "organizations-icpa",
       "t": "ICPA",
       "side": "Both",
       "sum": "International Compliance Professionals Association, a community of trade compliance practitioners."
      },
      {
       "id": "organizations-society-for-international-affairs-sia",
       "t": "Society for International Affairs (SIA)",
       "side": "Export",
       "sum": "Export control community focused on ITAR and defense trade."
      },
      {
       "id": "organizations-nftc-nam-u-s-chamber",
       "t": "NFTC, NAM, U.S. Chamber",
       "side": "Both",
       "sum": "Business groups that lobby on trade policy, tariffs and export controls."
      },
      {
       "id": "organizations-citba",
       "t": "CITBA",
       "side": "Both",
       "sum": "Customs and International Trade Bar Association, for practitioners before the CIT."
      }
     ]
    },
    {
     "name": "Credentials",
     "items": [
      {
       "id": "organizations-licensed-customs-broker-lcb",
       "t": "Licensed Customs Broker (LCB)",
       "side": "Import",
       "sum": "Federal license earned by passing CBP's broker exam. The most recognized customs credential."
      },
      {
       "id": "organizations-certified-customs-specialist-ccs",
       "t": "Certified Customs Specialist (CCS)",
       "side": "Import",
       "sum": "NCBFAA certification in customs procedures."
      },
      {
       "id": "organizations-certified-export-specialist-ces",
       "t": "Certified Export Specialist (CES)",
       "side": "Export",
       "sum": "NCBFAA certification in export procedures and controls."
      },
      {
       "id": "organizations-export-compliance-professional-ecop",
       "t": "Export Compliance Professional (ECoP)",
       "side": "Export",
       "sum": "Certification in EAR, ITAR and OFAC compliance."
      }
     ]
    }
   ]
  },
  {
   "id": "laws",
   "name": "Laws & regulations",
   "intro": "The statutes that create trade rules and the regulations that implement them, with the parts you will cite most.",
   "groups": [
    {
     "name": "Import statutes",
     "items": [
      {
       "id": "laws-tariff-act-of-1930",
       "t": "Tariff Act of 1930",
       "side": "Import",
       "sum": "Title 19 U.S.C. Covers entry, valuation (§1401a), marking (§1304), liquidation (§1500, §1504), protests (§1514), penalties (§1592), recordkeeping (§1508/1509), drawback (§1313) and forced labor (§1307)."
      },
      {
       "id": "laws-trade-expansion-act-of-1962",
       "t": "Trade Expansion Act of 1962",
       "side": "Import",
       "sum": "Section 232 national security tariffs."
      },
      {
       "id": "laws-trade-act-of-1974",
       "t": "Trade Act of 1974",
       "side": "Import",
       "sum": "Section 201 safeguards, Section 301 unfair practices, and the GSP program."
      },
      {
       "id": "laws-trade-agreements-act-of-1979",
       "t": "Trade Agreements Act of 1979",
       "side": "Import",
       "sum": "Implemented the WTO valuation system and modern AD/CVD law; also governs origin for government procurement."
      },
      {
       "id": "laws-customs-modernization-act-1993",
       "t": "Customs Modernization Act (1993)",
       "side": "Import",
       "sum": "Created reasonable care, informed compliance and electronic filing."
      },
      {
       "id": "laws-foreign-trade-zones-act-1934",
       "t": "Foreign-Trade Zones Act (1934)",
       "side": "Import",
       "sum": "Authorizes FTZs."
      },
      {
       "id": "laws-tftea-2016",
       "t": "TFTEA (2016)",
       "side": "Import",
       "sum": "Drawback modernization and EAPA evasion investigations."
      },
      {
       "id": "laws-usmca-implementation-act-2020",
       "t": "USMCA Implementation Act (2020)",
       "side": "Both",
       "sum": "Implements the United States-Mexico-Canada Agreement."
      },
      {
       "id": "laws-uyghur-forced-labor-prevention-act-2021",
       "t": "Uyghur Forced Labor Prevention Act (2021)",
       "side": "Import",
       "sum": "Rebuttable presumption against goods tied to Xinjiang."
      },
      {
       "id": "laws-lacey-act",
       "t": "Lacey Act",
       "side": "Import",
       "sum": "Bars trade in illegally sourced plants and wildlife; requires declarations for many plant products."
      }
     ]
    },
    {
     "name": "Import regulations (19 CFR)",
     "items": [
      {
       "id": "laws-part-102-134",
       "t": "Part 102 & 134",
       "side": "Import",
       "sum": "Rules of origin (Part 102) and country-of-origin marking (Part 134)."
      },
      {
       "id": "laws-parts-141-143",
       "t": "Parts 141–143",
       "side": "Import",
       "sum": "Entry of merchandise, entry process and special entry procedures."
      },
      {
       "id": "laws-part-146",
       "t": "Part 146",
       "side": "Import",
       "sum": "Foreign-Trade Zones."
      },
      {
       "id": "laws-part-152",
       "t": "Part 152",
       "side": "Import",
       "sum": "Classification and appraisement (valuation)."
      },
      {
       "id": "laws-part-159",
       "t": "Part 159",
       "side": "Import",
       "sum": "Liquidation."
      },
      {
       "id": "laws-parts-162-163",
       "t": "Parts 162–163",
       "side": "Import",
       "sum": "Inspection, search, seizure and prior disclosure (§162.74); recordkeeping."
      },
      {
       "id": "laws-parts-171-172",
       "t": "Parts 171–172",
       "side": "Import",
       "sum": "Fines, penalties and forfeitures; liquidated damages."
      },
      {
       "id": "laws-parts-174-177",
       "t": "Parts 174 & 177",
       "side": "Import",
       "sum": "Protests; administrative rulings."
      },
      {
       "id": "laws-part-182",
       "t": "Part 182",
       "side": "Import",
       "sum": "USMCA."
      },
      {
       "id": "laws-part-190",
       "t": "Part 190",
       "side": "Import",
       "sum": "Modernized drawback."
      },
      {
       "id": "laws-part-351-commerce",
       "t": "Part 351 (Commerce)",
       "side": "Import",
       "sum": "AD/CVD procedures. Found in 19 CFR Chapter III (Commerce), not CBP's chapter."
      }
     ]
    },
    {
     "name": "Export & sanctions statutes",
     "items": [
      {
       "id": "laws-export-control-reform-act-of-2018-ecra",
       "t": "Export Control Reform Act of 2018 (ECRA)",
       "side": "Export",
       "sum": "Statutory basis of the EAR."
      },
      {
       "id": "laws-arms-export-control-act-aeca",
       "t": "Arms Export Control Act (AECA)",
       "side": "Export",
       "sum": "Statutory basis of the ITAR."
      },
      {
       "id": "laws-ieepa",
       "t": "IEEPA",
       "side": "Export",
       "sum": "Basis for most sanctions programs and some EAR controls."
      },
      {
       "id": "laws-trading-with-the-enemy-act-twea",
       "t": "Trading with the Enemy Act (TWEA)",
       "side": "Export",
       "sum": "Basis of the Cuba embargo."
      },
      {
       "id": "laws-program-specific-sanctions-laws",
       "t": "Program-specific sanctions laws",
       "side": "Export",
       "sum": "For example CAATSA, the Helms-Burton Act and Global Magnitsky."
      }
     ]
    },
    {
     "name": "Export & sanctions regulations",
     "items": [
      {
       "id": "laws-ear-15-cfr-730-774",
       "t": "EAR (15 CFR 730–774)",
       "side": "Export",
       "sum": "Key parts: 734 scope, 736 General Prohibitions, 738 CCL structure and Country Chart, 740 license exceptions, 744 end-use and end-user controls (Entity List), 746 embargoes, 748 applications, 758 export clearance, 760 anti-boycott, 762 recordkeeping, 764 enforcement and VSD, 772 definitions, 774 CCL."
      },
      {
       "id": "laws-itar-22-cfr-120-130",
       "t": "ITAR (22 CFR 120–130)",
       "side": "Export",
       "sum": "Key parts: 120 definitions, 121 USML, 122 registration, 123 hardware licenses, 124 agreements, 126 general policies (including the §126.1 prohibited countries), 127 violations and disclosures, 129 brokering."
      },
      {
       "id": "laws-ofac-regulations-31-cfr-chapter-v",
       "t": "OFAC regulations (31 CFR Chapter V)",
       "side": "Both",
       "sum": "Part 501 reporting and recordkeeping, plus one part per program (e.g. Part 515 Cuba, Part 560 Iran)."
      },
      {
       "id": "laws-foreign-trade-regulations-15-cfr-part-30",
       "t": "Foreign Trade Regulations (15 CFR Part 30)",
       "side": "Export",
       "sum": "EEI filing rules."
      }
     ]
    },
    {
     "name": "International agreements & foreign law",
     "items": [
      {
       "id": "laws-harmonized-system-convention",
       "t": "Harmonized System Convention",
       "side": "Import",
       "sum": "Treaty underlying the HS nomenclature."
      },
      {
       "id": "laws-wto-customs-valuation-agreement",
       "t": "WTO Customs Valuation Agreement",
       "side": "Import",
       "sum": "Transaction-value system used by WTO members."
      },
      {
       "id": "laws-revised-kyoto-convention-trade-facilitation-agre",
       "t": "Revised Kyoto Convention & Trade Facilitation Agreement",
       "side": "Import",
       "sum": "Standards for simple, predictable customs procedures."
      },
      {
       "id": "laws-eu-union-customs-code",
       "t": "EU Union Customs Code",
       "side": "Both",
       "sum": "Regulation (EU) 952/2013, the EU's customs law."
      },
      {
       "id": "laws-eu-dual-use-regulation",
       "t": "EU Dual-Use Regulation",
       "side": "Export",
       "sum": "Regulation (EU) 2021/821, the EU's export control law."
      },
      {
       "id": "laws-eu-sanctions-regulations",
       "t": "EU sanctions regulations",
       "side": "Export",
       "sum": "Program-specific EU regulations, e.g. Regulation 833/2014 on Russia."
      }
     ]
    }
   ]
  },
  {
   "id": "forms",
   "name": "Forms & documents",
   "intro": "The government forms and commercial documents you will see in files, audits and filings.",
   "groups": [
    {
     "name": "CBP import forms",
     "items": [
      {
       "id": "forms-cbp-form-3461",
       "t": "CBP Form 3461",
       "side": "Import",
       "sum": "Entry/Immediate Delivery: release filing."
      },
      {
       "id": "forms-cbp-form-7501",
       "t": "CBP Form 7501",
       "side": "Import",
       "sum": "Entry Summary: classification, value, origin and duties."
      },
      {
       "id": "forms-cbp-form-7512",
       "t": "CBP Form 7512",
       "side": "Import",
       "sum": "Transportation Entry for in-bond movements."
      },
      {
       "id": "forms-cbp-form-5106",
       "t": "CBP Form 5106",
       "side": "Import",
       "sum": "Creates or updates an importer's record and identification number."
      },
      {
       "id": "forms-cbp-form-301",
       "t": "CBP Form 301",
       "side": "Import",
       "sum": "Customs bond."
      },
      {
       "id": "forms-cbp-form-5291",
       "t": "CBP Form 5291",
       "side": "Import",
       "sum": "Customs power of attorney."
      },
      {
       "id": "forms-cbp-form-28",
       "t": "CBP Form 28",
       "side": "Import",
       "sum": "Request for Information."
      },
      {
       "id": "forms-cbp-form-29",
       "t": "CBP Form 29",
       "side": "Import",
       "sum": "Notice of Action."
      },
      {
       "id": "forms-cbp-form-19",
       "t": "CBP Form 19",
       "side": "Import",
       "sum": "Protest."
      },
      {
       "id": "forms-cbp-form-4647",
       "t": "CBP Form 4647",
       "side": "Import",
       "sum": "Notice to Mark and/or Redeliver."
      },
      {
       "id": "forms-cbp-form-214",
       "t": "CBP Form 214",
       "side": "Import",
       "sum": "Application for FTZ admission and status designation."
      },
      {
       "id": "forms-cbp-form-7553",
       "t": "CBP Form 7553",
       "side": "Import",
       "sum": "Notice of intent to export, destroy or return merchandise for drawback."
      }
     ]
    },
    {
     "name": "Export & sanctions forms",
     "items": [
      {
       "id": "forms-electronic-export-information-eei",
       "t": "Electronic Export Information (EEI)",
       "side": "Export",
       "sum": "Export data filed in ACE; acceptance returns an ITN."
      },
      {
       "id": "forms-bis-748p",
       "t": "BIS-748P",
       "side": "Export",
       "sum": "Multipurpose application for licenses and classification (CCATS) requests, filed electronically."
      },
      {
       "id": "forms-bis-711",
       "t": "BIS-711",
       "side": "Export",
       "sum": "Statement by Ultimate Consignee and Purchaser."
      },
      {
       "id": "forms-bis-621p-bis-6051p",
       "t": "BIS-621P / BIS-6051P",
       "side": "Export",
       "sum": "Anti-boycott request reports (single and multiple transactions)."
      },
      {
       "id": "forms-ds-2032",
       "t": "DS-2032",
       "side": "Export",
       "sum": "ITAR registration statement."
      },
      {
       "id": "forms-dsp-5-dsp-73-dsp-61",
       "t": "DSP-5, DSP-73, DSP-61",
       "side": "Export",
       "sum": "ITAR licenses: permanent export, temporary export, temporary import."
      },
      {
       "id": "forms-dsp-83",
       "t": "DSP-83",
       "side": "Export",
       "sum": "Nontransfer and Use Certificate for significant military equipment."
      },
      {
       "id": "forms-ofac-license-application",
       "t": "OFAC license application",
       "side": "Export",
       "sum": "Filed through OFAC's online portal for specific licenses."
      }
     ]
    },
    {
     "name": "Commercial & transport documents",
     "items": [
      {
       "id": "forms-commercial-invoice",
       "t": "Commercial invoice",
       "side": "Both",
       "sum": "Seller's bill. The core customs document: parties, description, quantity, price, currency, origin."
      },
      {
       "id": "forms-pro-forma-invoice",
       "t": "Pro forma invoice",
       "side": "Both",
       "sum": "Preliminary invoice used for quotes, letters of credit and some customs purposes."
      },
      {
       "id": "forms-packing-list",
       "t": "Packing list",
       "side": "Both",
       "sum": "Contents, weights and packaging per package."
      },
      {
       "id": "forms-bill-of-lading-air-waybill",
       "t": "Bill of lading / air waybill",
       "side": "Both",
       "sum": "Contract of carriage and receipt. An ocean B/L can be a document of title."
      },
      {
       "id": "forms-arrival-notice",
       "t": "Arrival notice",
       "side": "Import",
       "sum": "Carrier's notice that cargo has arrived."
      },
      {
       "id": "forms-shipper-s-letter-of-instruction-sli",
       "t": "Shipper's Letter of Instruction (SLI)",
       "side": "Export",
       "sum": "Exporter's instructions to the forwarder, often including EEI data."
      },
      {
       "id": "forms-certificate-of-origin",
       "t": "Certificate of origin",
       "side": "Both",
       "sum": "Attests origin, for FTA preference or a foreign country's requirements."
      },
      {
       "id": "forms-end-user-certificate-statement",
       "t": "End-user certificate / statement",
       "side": "Export",
       "sum": "Buyer's assurance about end use and end user."
      },
      {
       "id": "forms-letter-of-credit",
       "t": "Letter of credit",
       "side": "Both",
       "sum": "Bank undertaking to pay against compliant documents."
      },
      {
       "id": "forms-binding-ruling-request-prior-disclosure-letter",
       "t": "Binding ruling request & prior disclosure letter",
       "side": "Import",
       "sum": "Written submissions to CBP for a ruling or a voluntary disclosure."
      }
     ]
    }
   ]
  },
  {
   "id": "deadlines",
   "name": "Deadlines & numbers",
   "intro": "The timelines and figures people quote from memory. Figures are general rules with exceptions, so confirm before relying on them.",
   "groups": [
    {
     "name": "Import",
     "items": [
      {
       "id": "deadlines-importer-security-filing-isf",
       "t": "Importer Security Filing (ISF)",
       "side": "Import",
       "sum": "24 hours before loading. Ocean cargo, at the foreign port",
       "facts": [
        [
         "Timing or figure",
         "24 hours before loading"
        ],
        [
         "Note",
         "Ocean cargo, at the foreign port"
        ]
       ]
      },
      {
       "id": "deadlines-entry-release-filing",
       "t": "Entry (release) filing",
       "side": "Import",
       "sum": "Within 15 calendar days of arrival. Or goods go to general order",
       "facts": [
        [
         "Timing or figure",
         "Within 15 calendar days of arrival"
        ],
        [
         "Note",
         "Or goods go to general order"
        ]
       ]
      },
      {
       "id": "deadlines-entry-summary-duty-payment",
       "t": "Entry summary & duty payment",
       "side": "Import",
       "sum": "Within 10 working days of release. Or via periodic monthly statement",
       "facts": [
        [
         "Timing or figure",
         "Within 10 working days of release"
        ],
        [
         "Note",
         "Or via periodic monthly statement"
        ]
       ]
      },
      {
       "id": "deadlines-formal-entry-threshold",
       "t": "Formal entry threshold",
       "side": "Import",
       "sum": "Over $2,500. Lower or any value for certain goods",
       "facts": [
        [
         "Timing or figure",
         "Over $2,500"
        ],
        [
         "Note",
         "Lower or any value for certain goods"
        ]
       ]
      },
      {
       "id": "deadlines-continuous-bond-amount",
       "t": "Continuous bond amount",
       "side": "Import",
       "sum": "10% of prior-year duties, $50,000 minimum. Set by CBP's bond formula",
       "facts": [
        [
         "Timing or figure",
         "10% of prior-year duties, $50,000 minimum"
        ],
        [
         "Note",
         "Set by CBP's bond formula"
        ]
       ]
      },
      {
       "id": "deadlines-merchandise-processing-fee",
       "t": "Merchandise Processing Fee",
       "side": "Import",
       "sum": "0.3464% ad valorem. Minimum and maximum adjusted annually",
       "facts": [
        [
         "Timing or figure",
         "0.3464% ad valorem"
        ],
        [
         "Note",
         "Minimum and maximum adjusted annually"
        ]
       ]
      },
      {
       "id": "deadlines-harbor-maintenance-fee",
       "t": "Harbor Maintenance Fee",
       "side": "Import",
       "sum": "0.125% of value. Ocean shipments",
       "facts": [
        [
         "Timing or figure",
         "0.125% of value"
        ],
        [
         "Note",
         "Ocean shipments"
        ]
       ]
      },
      {
       "id": "deadlines-detention-decision",
       "t": "Detention decision",
       "side": "Import",
       "sum": "30 days. Undecided goods are treated as excluded",
       "facts": [
        [
         "Timing or figure",
         "30 days"
        ],
        [
         "Note",
         "Undecided goods are treated as excluded"
        ]
       ]
      },
      {
       "id": "deadlines-post-summary-correction",
       "t": "Post Summary Correction",
       "side": "Import",
       "sum": "Within 300 days of entry. And at least 15 days before scheduled liquidation",
       "facts": [
        [
         "Timing or figure",
         "Within 300 days of entry"
        ],
        [
         "Note",
         "And at least 15 days before scheduled liquidation"
        ]
       ]
      },
      {
       "id": "deadlines-liquidation",
       "t": "Liquidation",
       "side": "Import",
       "sum": "About 314 days after entry. Deemed liquidation at 1 year unless extended; up to 4 years with extensions",
       "facts": [
        [
         "Timing or figure",
         "About 314 days after entry"
        ],
        [
         "Note",
         "Deemed liquidation at 1 year unless extended; up to 4 years with extensions"
        ]
       ]
      },
      {
       "id": "deadlines-protest",
       "t": "Protest",
       "side": "Import",
       "sum": "180 days. From liquidation or the decision protested",
       "facts": [
        [
         "Timing or figure",
         "180 days"
        ],
        [
         "Note",
         "From liquidation or the decision protested"
        ]
       ]
      },
      {
       "id": "deadlines-cit-summons-after-protest-denial",
       "t": "CIT summons after protest denial",
       "side": "Import",
       "sum": "180 days. From the denial",
       "facts": [
        [
         "Timing or figure",
         "180 days"
        ],
        [
         "Note",
         "From the denial"
        ]
       ]
      },
      {
       "id": "deadlines-drawback-claim",
       "t": "Drawback claim",
       "side": "Import",
       "sum": "5 years from importation",
       "facts": [
        [
         "Timing or figure",
         "5 years from importation"
        ]
       ]
      },
      {
       "id": "deadlines-usmca-post-importation-claim",
       "t": "USMCA post-importation claim",
       "side": "Import",
       "sum": "1 year from importation",
       "facts": [
        [
         "Timing or figure",
         "1 year from importation"
        ]
       ]
      },
      {
       "id": "deadlines-1592-statute-of-limitations",
       "t": "§1592 statute of limitations",
       "side": "Import",
       "sum": "5 years. From the violation; for fraud, from discovery",
       "facts": [
        [
         "Timing or figure",
         "5 years"
        ],
        [
         "Note",
         "From the violation; for fraud, from discovery"
        ]
       ]
      },
      {
       "id": "deadlines-import-recordkeeping",
       "t": "Import recordkeeping",
       "side": "Import",
       "sum": "5 years from entry. Longer for some drawback records",
       "facts": [
        [
         "Timing or figure",
         "5 years from entry"
        ],
        [
         "Note",
         "Longer for some drawback records"
        ]
       ]
      },
      {
       "id": "deadlines-marking-duty",
       "t": "Marking duty",
       "side": "Import",
       "sum": "10% ad valorem. For goods not properly marked",
       "facts": [
        [
         "Timing or figure",
         "10% ad valorem"
        ],
        [
         "Note",
         "For goods not properly marked"
        ]
       ]
      }
     ]
    },
    {
     "name": "Export & sanctions",
     "items": [
      {
       "id": "deadlines-eei-vessel",
       "t": "EEI: vessel",
       "side": "Export",
       "sum": "24 hours before loading",
       "facts": [
        [
         "Timing or figure",
         "24 hours before loading"
        ]
       ]
      },
      {
       "id": "deadlines-eei-air",
       "t": "EEI: air",
       "side": "Export",
       "sum": "2 hours before departure",
       "facts": [
        [
         "Timing or figure",
         "2 hours before departure"
        ]
       ]
      },
      {
       "id": "deadlines-eei-truck",
       "t": "EEI: truck",
       "side": "Export",
       "sum": "1 hour before arrival at the border",
       "facts": [
        [
         "Timing or figure",
         "1 hour before arrival at the border"
        ]
       ]
      },
      {
       "id": "deadlines-eei-rail",
       "t": "EEI: rail",
       "side": "Export",
       "sum": "2 hours before arrival at the border",
       "facts": [
        [
         "Timing or figure",
         "2 hours before arrival at the border"
        ]
       ]
      },
      {
       "id": "deadlines-eei-value-threshold",
       "t": "EEI value threshold",
       "side": "Export",
       "sum": "Over $2,500 per Schedule B number. Or any value if licensed, ITAR or certain destinations",
       "facts": [
        [
         "Timing or figure",
         "Over $2,500 per Schedule B number"
        ],
        [
         "Note",
         "Or any value if licensed, ITAR or certain destinations"
        ]
       ]
      },
      {
       "id": "deadlines-ear-de-minimis",
       "t": "EAR de minimis",
       "side": "Export",
       "sum": "25% US controlled content. 10% for certain destinations",
       "facts": [
        [
         "Timing or figure",
         "25% US controlled content"
        ],
        [
         "Note",
         "10% for certain destinations"
        ]
       ]
      },
      {
       "id": "deadlines-bis-voluntary-self-disclosure",
       "t": "BIS voluntary self-disclosure",
       "side": "Export",
       "sum": "Narrative within 180 days of initial notification",
       "facts": [
        [
         "Timing or figure",
         "Narrative within 180 days of initial notification"
        ]
       ]
      },
      {
       "id": "deadlines-anti-boycott-request-reports",
       "t": "Anti-boycott request reports",
       "side": "Export",
       "sum": "Quarterly. By the last day of the month after the quarter ends",
       "facts": [
        [
         "Timing or figure",
         "Quarterly"
        ],
        [
         "Note",
         "By the last day of the month after the quarter ends"
        ]
       ]
      },
      {
       "id": "deadlines-ear-and-itar-recordkeeping",
       "t": "EAR and ITAR recordkeeping",
       "side": "Export",
       "sum": "5 years",
       "facts": [
        [
         "Timing or figure",
         "5 years"
        ]
       ]
      },
      {
       "id": "deadlines-itar-registration",
       "t": "ITAR registration",
       "side": "Export",
       "sum": "Renewed annually",
       "facts": [
        [
         "Timing or figure",
         "Renewed annually"
        ]
       ]
      },
      {
       "id": "deadlines-ofac-blocked-property-rejected-transaction-repor",
       "t": "OFAC blocked property & rejected transaction reports",
       "side": "Export",
       "sum": "Within 10 business days. Plus an annual blocked property report",
       "facts": [
        [
         "Timing or figure",
         "Within 10 business days"
        ],
        [
         "Note",
         "Plus an annual blocked property report"
        ]
       ]
      },
      {
       "id": "deadlines-ofac-recordkeeping-statute-of-limitations",
       "t": "OFAC recordkeeping & statute of limitations",
       "side": "Export",
       "sum": "10 years",
       "facts": [
        [
         "Timing or figure",
         "10 years"
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "tools",
   "name": "Tools & systems",
   "intro": "The government portals and commercial software that trade work runs on.",
   "groups": [
    {
     "name": "Government systems & portals",
     "items": [
      {
       "id": "tools-ace-automated-commercial-environment",
       "t": "ACE (Automated Commercial Environment)",
       "side": "Both",
       "sum": "CBP's system for import and export filings, the ACE Portal and its reports (e.g. ES-003 Entry Summary Line Details, the workhorse for analytics).",
       "links": [
        [
         "cbp.gov/trade",
         "https://www.cbp.gov/trade"
        ]
       ]
      },
      {
       "id": "tools-aesdirect",
       "t": "AESDirect",
       "side": "Export",
       "sum": "Free EEI filing through ACE."
      },
      {
       "id": "tools-usitc-hts-search",
       "t": "USITC HTS search",
       "side": "Import",
       "sum": "Official, current HTSUS with notes and revision history.",
       "links": [
        [
         "hts.usitc.gov",
         "https://hts.usitc.gov"
        ]
       ]
      },
      {
       "id": "tools-cbp-cross",
       "t": "CBP CROSS",
       "side": "Import",
       "sum": "Searchable CBP rulings database.",
       "links": [
        [
         "rulings.cbp.gov",
         "https://rulings.cbp.gov"
        ]
       ]
      },
      {
       "id": "tools-access",
       "t": "ACCESS",
       "side": "Import",
       "sum": "Commerce's AD/CVD filing and case document system.",
       "links": [
        [
         "access.trade.gov",
         "https://access.trade.gov"
        ]
       ]
      },
      {
       "id": "tools-edis",
       "t": "EDIS",
       "side": "Import",
       "sum": "USITC's Electronic Document Information System for case filings."
      },
      {
       "id": "tools-snap-r",
       "t": "SNAP-R",
       "side": "Export",
       "sum": "BIS's online system for license and classification requests."
      },
      {
       "id": "tools-deccs",
       "t": "DECCS",
       "side": "Export",
       "sum": "DDTC's Defense Export Control and Compliance System for ITAR registration and licensing."
      },
      {
       "id": "tools-consolidated-screening-list-search-api",
       "t": "Consolidated Screening List search & API",
       "side": "Export",
       "sum": "Free search across US export-related restricted party lists.",
       "links": [
        [
         "trade.gov/consolidated-screening-list",
         "https://www.trade.gov/consolidated-screening-list"
        ]
       ]
      },
      {
       "id": "tools-ecfr",
       "t": "eCFR",
       "side": "Both",
       "sum": "Current, searchable Code of Federal Regulations.",
       "links": [
        [
         "ecfr.gov",
         "https://www.ecfr.gov"
        ]
       ]
      },
      {
       "id": "tools-census-usa-trade-online",
       "t": "Census USA Trade Online",
       "side": "Both",
       "sum": "US import and export statistics by HS code, country and port."
      }
     ]
    },
    {
     "name": "Commercial trade software",
     "items": [
      {
       "id": "tools-sap-global-trade-services-gts",
       "t": "SAP Global Trade Services (GTS)",
       "side": "Both",
       "sum": "Trade module tied to SAP ERP: classification, screening, licensing, customs, FTA."
      },
      {
       "id": "tools-thomson-reuters-onesource-global-trade",
       "t": "Thomson Reuters ONESOURCE Global Trade",
       "side": "Both",
       "sum": "GTM suite for classification, FTA management, screening and customs."
      },
      {
       "id": "tools-e2open-including-former-amber-road",
       "t": "E2open (including former Amber Road)",
       "side": "Both",
       "sum": "Global trade management and supply chain platform."
      },
      {
       "id": "tools-descartes-including-visual-compliance-mk-data",
       "t": "Descartes (including Visual Compliance & MK Data)",
       "side": "Both",
       "sum": "Screening, customs filing and trade content."
      },
      {
       "id": "tools-oracle-global-trade-management",
       "t": "Oracle Global Trade Management",
       "side": "Both",
       "sum": "GTM for Oracle environments."
      },
      {
       "id": "tools-tariff-rules-of-origin-content-providers",
       "t": "Tariff & rules-of-origin content providers",
       "side": "Import",
       "sum": "Subscription databases of global tariffs, regulations and FTA rules."
      }
     ]
    },
    {
     "name": "Analytics & everyday tools",
     "items": [
      {
       "id": "tools-excel-advanced",
       "t": "Excel (advanced)",
       "side": "Both",
       "sum": "Pivot tables, lookups and Power Query on entry and product data. Still the core tool."
      },
      {
       "id": "tools-power-bi-tableau",
       "t": "Power BI / Tableau",
       "side": "Both",
       "sum": "Dashboards for duty spend, tariff exposure and compliance KPIs."
      },
      {
       "id": "tools-alteryx-sql-python",
       "t": "Alteryx, SQL, Python",
       "side": "Both",
       "sum": "Data prep and matching for large ACE and ERP datasets (e.g. drawback matching)."
      },
      {
       "id": "tools-ai-assisted-classification",
       "t": "AI-assisted classification",
       "side": "Both",
       "sum": "Tools that suggest HTS or ECCN codes. Outputs still need expert review and documented rationale."
      }
     ]
    }
   ]
  },
  {
   "id": "glossary",
   "name": "Glossary",
   "intro": "Core terms and concepts by topic. Agencies, laws and forms have their own chapters.",
   "groups": [
    {
     "name": "Import · Classification",
     "items": [
      {
       "id": "glossary-harmonized-system-hs",
       "t": "Harmonized System (HS)",
       "side": "Import",
       "sum": "The WCO's product nomenclature. The first 6 digits are shared by 200+ countries."
      },
      {
       "id": "glossary-htsus",
       "t": "HTSUS",
       "side": "Import",
       "sum": "US 10-digit tariff schedule: the first 8 digits set the duty rate, the last 2 are statistical."
      },
      {
       "id": "glossary-general-rules-of-interpretation-gris",
       "t": "General Rules of Interpretation (GRIs)",
       "side": "Import",
       "sum": "Six rules applied in order to classify any product. GRI 1 (headings and legal notes) always comes first."
      },
      {
       "id": "glossary-section-chapter-notes",
       "t": "Section & chapter notes",
       "side": "Import",
       "sum": "Binding notes defining or excluding what a heading covers. They control over heading wording."
      },
      {
       "id": "glossary-essential-character-gri-3-b",
       "t": "Essential character (GRI 3(b))",
       "side": "Import",
       "sum": "Composite goods and sets are classified by the component giving the item its essential character."
      },
      {
       "id": "glossary-explanatory-notes-ens",
       "t": "Explanatory Notes (ENs)",
       "side": "Import",
       "sum": "The WCO's official commentary on HS headings. Persuasive, not binding, in the US."
      },
      {
       "id": "glossary-binding-ruling",
       "t": "Binding ruling",
       "side": "Import",
       "sum": "CBP's written determination for a prospective import, requested under 19 CFR Part 177."
      },
      {
       "id": "glossary-tariff-engineering",
       "t": "Tariff engineering",
       "side": "Import",
       "sum": "Lawfully designing a product before import so it falls into a lower-duty classification."
      }
     ]
    },
    {
     "name": "Import · Valuation",
     "items": [
      {
       "id": "glossary-transaction-value",
       "t": "Transaction value",
       "side": "Import",
       "sum": "The primary method: price actually paid or payable for goods sold for export to the US, plus statutory additions."
      },
      {
       "id": "glossary-assists",
       "t": "Assists",
       "side": "Import",
       "sum": "Items the buyer supplies free or at reduced cost for production (molds, tooling, materials, foreign engineering). Dutiable."
      },
      {
       "id": "glossary-royalties-license-fees",
       "t": "Royalties & license fees",
       "side": "Import",
       "sum": "Dutiable when related to the goods and a condition of sale."
      },
      {
       "id": "glossary-proceeds",
       "t": "Proceeds",
       "side": "Import",
       "sum": "Any part of resale proceeds flowing back to the seller. Dutiable."
      },
      {
       "id": "glossary-packing-selling-commissions",
       "t": "Packing & selling commissions",
       "side": "Import",
       "sum": "Added if paid by the buyer and not in the price. Buying commissions are not dutiable."
      },
      {
       "id": "glossary-fob-vs-cif-valuation",
       "t": "FOB vs. CIF valuation",
       "side": "Import",
       "sum": "The US excludes international freight and insurance from value (FOB basis); many countries include them (CIF)."
      },
      {
       "id": "glossary-alternative-valuation-methods",
       "t": "Alternative valuation methods",
       "side": "Import",
       "sum": "In order: identical merchandise, similar merchandise, deductive value, computed value."
      },
      {
       "id": "glossary-related-party-transactions",
       "t": "Related-party transactions",
       "side": "Import",
       "sum": "Accepted if circumstances of sale show the relationship didn't influence price, or the price meets test values."
      },
      {
       "id": "glossary-first-sale-rule",
       "t": "First sale rule",
       "side": "Import",
       "sum": "Valuing at an earlier sale (factory to middleman) in a multi-tier chain when goods were clearly destined for the US."
      },
      {
       "id": "glossary-reconciliation",
       "t": "Reconciliation",
       "side": "Import",
       "sum": "Flagging entries in ACE so open elements, like value, can be finalized later."
      }
     ]
    },
    {
     "name": "Import · Origin",
     "items": [
      {
       "id": "glossary-country-of-origin",
       "t": "Country of origin",
       "side": "Import",
       "sum": "Where goods were grown, produced or manufactured. Drives rates, special tariffs, quotas and marking."
      },
      {
       "id": "glossary-substantial-transformation",
       "t": "Substantial transformation",
       "side": "Import",
       "sum": "Non-preferential origin test: processing creating a new article with a new name, character or use."
      },
      {
       "id": "glossary-preferential-origin",
       "t": "Preferential origin",
       "side": "Import",
       "sum": "Product-specific rules in a trade agreement that must be met to claim reduced duty."
      },
      {
       "id": "glossary-tariff-shift",
       "t": "Tariff shift",
       "side": "Import",
       "sum": "Non-originating inputs must change classification in the qualifying country."
      },
      {
       "id": "glossary-regional-value-content-rvc",
       "t": "Regional value content (RVC)",
       "side": "Import",
       "sum": "A minimum share of value must come from the agreement region."
      },
      {
       "id": "glossary-marking",
       "t": "Marking",
       "side": "Import",
       "sum": "Goods must be legibly marked with their country of origin in English."
      },
      {
       "id": "glossary-transshipment",
       "t": "Transshipment",
       "side": "Import",
       "sum": "Routing goods through a third country to disguise origin."
      }
     ]
    },
    {
     "name": "Import · Duties & special tariffs",
     "items": [
      {
       "id": "glossary-ad-valorem-specific-compound",
       "t": "Ad valorem / specific / compound",
       "side": "Import",
       "sum": "A percentage of value; a fixed amount per unit; or both."
      },
      {
       "id": "glossary-column-1-general-special-column-2",
       "t": "Column 1 General, Special, Column 2",
       "side": "Import",
       "sum": "HTSUS rate columns: normal-trade-relations rate; preferential rates; rates for countries without NTR."
      },
      {
       "id": "glossary-section-232",
       "t": "Section 232",
       "side": "Import",
       "sum": "National-security tariffs or quotas after a Commerce investigation."
      },
      {
       "id": "glossary-section-301",
       "t": "Section 301",
       "side": "Import",
       "sum": "Tariffs in response to unfair foreign trade practices, imposed by USTR."
      },
      {
       "id": "glossary-section-201-safeguard",
       "t": "Section 201 (safeguard)",
       "side": "Import",
       "sum": "Temporary relief from import surges that seriously injure a domestic industry."
      },
      {
       "id": "glossary-antidumping-duty-ad",
       "t": "Antidumping duty (AD)",
       "side": "Import",
       "sum": "Offsets imports sold below normal value that injure a US industry."
      },
      {
       "id": "glossary-countervailing-duty-cvd",
       "t": "Countervailing duty (CVD)",
       "side": "Import",
       "sum": "Offsets foreign government subsidies."
      },
      {
       "id": "glossary-cash-deposit",
       "t": "Cash deposit",
       "side": "Import",
       "sum": "Estimated AD/CVD paid at entry, finalized in administrative review."
      },
      {
       "id": "glossary-stacking",
       "t": "Stacking",
       "side": "Import",
       "sum": "How multiple special tariffs combine or exclude each other on the same product."
      },
      {
       "id": "glossary-inverted-tariff",
       "t": "Inverted tariff",
       "side": "Import",
       "sum": "When a finished product's rate is lower than its components' rates."
      }
     ]
    },
    {
     "name": "Import · Entry & compliance",
     "items": [
      {
       "id": "glossary-importer-of-record-ior",
       "t": "Importer of Record (IOR)",
       "side": "Import",
       "sum": "The party legally responsible for the entry, duties and compliance."
      },
      {
       "id": "glossary-customs-broker",
       "t": "Customs broker",
       "side": "Import",
       "sum": "Licensed by CBP to conduct customs business for importers."
      },
      {
       "id": "glossary-customs-bond",
       "t": "Customs bond",
       "side": "Import",
       "sum": "Surety guaranteeing duties and compliance: single-transaction or continuous."
      },
      {
       "id": "glossary-formal-vs-informal-entry",
       "t": "Formal vs. informal entry",
       "side": "Import",
       "sum": "Formal entry is generally required over $2,500."
      },
      {
       "id": "glossary-in-bond",
       "t": "In-bond",
       "side": "Import",
       "sum": "Moving goods under bond within the US before entry, or through the US for export."
      },
      {
       "id": "glossary-liquidation",
       "t": "Liquidation",
       "side": "Import",
       "sum": "CBP's final computation of duties on an entry."
      },
      {
       "id": "glossary-post-summary-correction-psc",
       "t": "Post Summary Correction (PSC)",
       "side": "Import",
       "sum": "Electronic correction to an entry summary before liquidation."
      },
      {
       "id": "glossary-protest",
       "t": "Protest",
       "side": "Import",
       "sum": "Administrative challenge to a CBP decision after liquidation."
      },
      {
       "id": "glossary-reasonable-care",
       "t": "Reasonable care",
       "side": "Import",
       "sum": "The importer's duty of due diligence in declaring goods."
      },
      {
       "id": "glossary-informed-compliance",
       "t": "Informed compliance",
       "side": "Import",
       "sum": "CBP's duty to publish rules and guidance."
      },
      {
       "id": "glossary-prior-disclosure",
       "t": "Prior disclosure",
       "side": "Import",
       "sum": "Voluntary disclosure of a violation before CBP's formal investigation, reducing penalties."
      },
      {
       "id": "glossary-loss-of-revenue",
       "t": "Loss of revenue",
       "side": "Import",
       "sum": "The duties underpaid because of a violation, the basis for penalties and tenders."
      },
      {
       "id": "glossary-section-321-de-minimis",
       "t": "Section 321 de minimis",
       "side": "Import",
       "sum": "Low-value shipment exemption, sharply restricted since 2025."
      },
      {
       "id": "glossary-withhold-release-order-wro",
       "t": "Withhold Release Order (WRO)",
       "side": "Import",
       "sum": "CBP order detaining goods suspected of being made with forced labor."
      },
      {
       "id": "glossary-ctpat-aeo",
       "t": "CTPAT / AEO",
       "side": "Import",
       "sum": "Trusted-trader supply chain security programs (US and international)."
      }
     ]
    },
    {
     "name": "Import · Duty programs",
     "items": [
      {
       "id": "glossary-drawback",
       "t": "Drawback",
       "side": "Import",
       "sum": "Refund of up to 99% of duties on goods exported or destroyed: manufacturing, unused or rejected merchandise."
      },
      {
       "id": "glossary-substitution-drawback",
       "t": "Substitution drawback",
       "side": "Import",
       "sum": "Claiming drawback using commercially interchangeable goods (generally same 8-digit HTS) rather than the exact imported items."
      },
      {
       "id": "glossary-foreign-trade-zone-ftz",
       "t": "Foreign-Trade Zone (FTZ)",
       "side": "Import",
       "sum": "Area treated as outside US customs territory for duty; duty deferred until goods enter commerce."
      },
      {
       "id": "glossary-privileged-vs-non-privileged-foreign-status",
       "t": "Privileged vs. non-privileged foreign status",
       "side": "Import",
       "sum": "Privileged: classification and value locked at admission. Non-privileged: classified when leaving the zone."
      },
      {
       "id": "glossary-weekly-entry",
       "t": "Weekly entry",
       "side": "Import",
       "sum": "FTZ option to file one entry per week, saving MPF."
      },
      {
       "id": "glossary-bonded-warehouse",
       "t": "Bonded warehouse",
       "side": "Import",
       "sum": "CBP-supervised storage deferring duty for up to 5 years."
      },
      {
       "id": "glossary-tib",
       "t": "TIB",
       "side": "Import",
       "sum": "Temporary Importation under Bond: duty-free entry for goods exported within one year."
      },
      {
       "id": "glossary-9801-9802",
       "t": "9801 / 9802",
       "side": "Import",
       "sum": "US goods returned unchanged (duty-free); US components assembled abroad (duty on foreign value added)."
      },
      {
       "id": "glossary-ata-carnet",
       "t": "ATA Carnet",
       "side": "Import",
       "sum": "International document for duty-free temporary admission of samples and equipment."
      }
     ]
    },
    {
     "name": "Export · Jurisdiction & classification",
     "items": [
      {
       "id": "glossary-export",
       "t": "Export",
       "side": "Export",
       "sum": "Shipping or transmitting an item out of the US, including releasing technology or software electronically."
      },
      {
       "id": "glossary-subject-to-the-ear",
       "t": "Subject to the EAR",
       "side": "Export",
       "sum": "Items in the US, US-origin items anywhere, and some foreign items (via de minimis or FDPR). Published information is excluded."
      },
      {
       "id": "glossary-usml",
       "t": "USML",
       "side": "Export",
       "sum": "The ITAR's 21 categories of defense articles."
      },
      {
       "id": "glossary-specially-designed",
       "t": "Specially designed",
       "side": "Export",
       "sum": "Key test for whether a part or component is caught by a USML or CCL entry."
      },
      {
       "id": "glossary-ccl",
       "t": "CCL",
       "side": "Export",
       "sum": "The EAR's Commerce Control List: 10 categories, 5 product groups."
      },
      {
       "id": "glossary-eccn",
       "t": "ECCN",
       "side": "Export",
       "sum": "Export Control Classification Number, e.g. 3A001: category, product group, entry number."
      },
      {
       "id": "glossary-ccl-product-groups",
       "t": "CCL product groups",
       "side": "Export",
       "sum": "A systems and components; B test and production equipment; C materials; D software; E technology."
      },
      {
       "id": "glossary-ear99",
       "t": "EAR99",
       "side": "Export",
       "sum": "Subject to the EAR but not on the CCL. Usually no license except for embargoes or prohibited parties and uses."
      },
      {
       "id": "glossary-600-series-9x515",
       "t": "600-series & 9x515",
       "side": "Export",
       "sum": "Military and spacecraft items moved from the USML to the CCL."
      },
      {
       "id": "glossary-commodity-jurisdiction-cj",
       "t": "Commodity Jurisdiction (CJ)",
       "side": "Export",
       "sum": "DDTC determination of ITAR vs. EAR jurisdiction."
      },
      {
       "id": "glossary-ccats",
       "t": "CCATS",
       "side": "Export",
       "sum": "BIS's formal classification of an item."
      },
      {
       "id": "glossary-schedule-b",
       "t": "Schedule B",
       "side": "Export",
       "sum": "Census's 10-digit export statistical code. Not the same as an ECCN."
      }
     ]
    },
    {
     "name": "Export · Licensing",
     "items": [
      {
       "id": "glossary-reasons-for-control",
       "t": "Reasons for control",
       "side": "Export",
       "sum": "NS, MT, NP, CB, CC, RS, AT and others: why an ECCN is controlled."
      },
      {
       "id": "glossary-commerce-country-chart",
       "t": "Commerce Country Chart",
       "side": "Export",
       "sum": "Cross-references reasons for control with destinations to show if a license is needed."
      },
      {
       "id": "glossary-ten-general-prohibitions",
       "t": "Ten General Prohibitions",
       "side": "Export",
       "sum": "The EAR's core prohibited activities."
      },
      {
       "id": "glossary-license-exception",
       "t": "License exception",
       "side": "Export",
       "sum": "Authorization to export without a license if conditions are met (e.g. LVS, GBS, TMP, RPL, TSU, ENC, STA)."
      },
      {
       "id": "glossary-country-groups",
       "t": "Country Groups",
       "side": "Export",
       "sum": "EAR groupings of countries (A, B, D, E) used by exceptions and policy."
      },
      {
       "id": "glossary-dsp-5-taa-mla",
       "t": "DSP-5 / TAA / MLA",
       "side": "Export",
       "sum": "ITAR permanent export license; Technical Assistance Agreement; Manufacturing License Agreement."
      },
      {
       "id": "glossary-deemed-export",
       "t": "Deemed export",
       "side": "Export",
       "sum": "Releasing controlled technology to a foreign person in the US counts as an export to their country."
      },
      {
       "id": "glossary-reexport-in-country-transfer",
       "t": "Reexport / in-country transfer",
       "side": "Export",
       "sum": "Moving a US-controlled item between foreign countries, or changing its end use or user within one."
      },
      {
       "id": "glossary-de-minimis-rule",
       "t": "De minimis rule",
       "side": "Export",
       "sum": "Foreign items with enough controlled US content become subject to the EAR."
      },
      {
       "id": "glossary-foreign-direct-product-rule-fdpr",
       "t": "Foreign Direct Product Rule (FDPR)",
       "side": "Export",
       "sum": "Foreign items made with certain US technology or software can be subject to the EAR."
      },
      {
       "id": "glossary-end-use-controls",
       "t": "End-use controls",
       "side": "Export",
       "sum": "Licenses required by use: nuclear, missile, chem/bio, military, certain advanced computing."
      },
      {
       "id": "glossary-itar-see-through-rule",
       "t": "ITAR see-through rule",
       "side": "Export",
       "sum": "An ITAR part stays controlled when built into a foreign item, regardless of value."
      },
      {
       "id": "glossary-provisos",
       "t": "Provisos",
       "side": "Export",
       "sum": "Conditions attached to a license that must be tracked and followed."
      }
     ]
    },
    {
     "name": "Export · Screening & sanctions",
     "items": [
      {
       "id": "glossary-restricted-party-screening",
       "t": "Restricted party screening",
       "side": "Export",
       "sum": "Checking every transaction party against government lists."
      },
      {
       "id": "glossary-entity-list",
       "t": "Entity List",
       "side": "Export",
       "sum": "BIS list of foreign parties needing a license for some or all items."
      },
      {
       "id": "glossary-denied-persons-list",
       "t": "Denied Persons List",
       "side": "Export",
       "sum": "Parties whose export privileges are denied."
      },
      {
       "id": "glossary-unverified-list",
       "t": "Unverified List",
       "side": "Export",
       "sum": "Parties BIS couldn't verify; no license exceptions allowed."
      },
      {
       "id": "glossary-sdn-list",
       "t": "SDN List",
       "side": "Export",
       "sum": "OFAC's Specially Designated Nationals; assets blocked."
      },
      {
       "id": "glossary-ofac-50-rule",
       "t": "OFAC 50% rule",
       "side": "Export",
       "sum": "Entities owned 50% or more by blocked persons are blocked too."
      },
      {
       "id": "glossary-blocking-vs-rejecting",
       "t": "Blocking vs. rejecting",
       "side": "Export",
       "sum": "Blocked property is frozen and reported; rejected transactions are refused and reported."
      },
      {
       "id": "glossary-general-vs-specific-license",
       "t": "General vs. specific license",
       "side": "Export",
       "sum": "OFAC authorization for a class of transactions vs. one issued to an applicant."
      },
      {
       "id": "glossary-us-person",
       "t": "US person",
       "side": "Export",
       "sum": "US citizens and permanent residents anywhere, US entities and their foreign branches, anyone in the US."
      },
      {
       "id": "glossary-red-flags-kyc",
       "t": "Red flags / KYC",
       "side": "Export",
       "sum": "Warning signs of diversion or prohibited use that must be resolved before proceeding."
      },
      {
       "id": "glossary-diversion",
       "t": "Diversion",
       "side": "Export",
       "sum": "Goods reaching an unauthorized destination or user through intermediaries."
      }
     ]
    },
    {
     "name": "Export · Documentation & Incoterms",
     "items": [
      {
       "id": "glossary-eei",
       "t": "EEI",
       "side": "Export",
       "sum": "Electronic Export Information filed in ACE."
      },
      {
       "id": "glossary-itn",
       "t": "ITN",
       "side": "Export",
       "sum": "Internal Transaction Number confirming EEI acceptance."
      },
      {
       "id": "glossary-usppi-fppi",
       "t": "USPPI / FPPI",
       "side": "Export",
       "sum": "US and foreign principal parties in interest in an export."
      },
      {
       "id": "glossary-routed-export-transaction",
       "t": "Routed export transaction",
       "side": "Export",
       "sum": "The foreign buyer's agent files EEI; the USPPI supplies data."
      },
      {
       "id": "glossary-destination-control-statement",
       "t": "Destination Control Statement",
       "side": "Export",
       "sum": "Required anti-diversion statement on invoices for controlled items."
      },
      {
       "id": "glossary-incoterms",
       "t": "Incoterms",
       "side": "Export",
       "sum": "ICC rules defining where risk and cost transfer from seller to buyer. They don't transfer title."
      },
      {
       "id": "glossary-exw-fca",
       "t": "EXW / FCA",
       "side": "Export",
       "sum": "Buyer collects at seller's premises (risky for export control) vs. seller delivers export-cleared to the buyer's carrier."
      },
      {
       "id": "glossary-fob-cif",
       "t": "FOB / CIF",
       "side": "Export",
       "sum": "Sea terms: risk passes when goods are on board; under CIF the seller also pays freight and insurance."
      },
      {
       "id": "glossary-dap-ddp",
       "t": "DAP / DDP",
       "side": "Export",
       "sum": "Delivery at destination; under DDP the seller also clears import and pays duties abroad."
      }
     ]
    },
    {
     "name": "Export · Compliance",
     "items": [
      {
       "id": "glossary-export-compliance-program-ecp",
       "t": "Export Compliance Program (ECP)",
       "side": "Export",
       "sum": "Written program built on BIS's eight elements."
      },
      {
       "id": "glossary-technology-control-plan-tcp",
       "t": "Technology Control Plan (TCP)",
       "side": "Export",
       "sum": "Controls preventing unauthorized release of technology to foreign persons."
      },
      {
       "id": "glossary-voluntary-self-disclosure-vsd",
       "t": "Voluntary Self-Disclosure (VSD)",
       "side": "Export",
       "sum": "Reporting a violation to BIS, DDTC or OFAC; a major mitigating factor."
      },
      {
       "id": "glossary-strict-liability",
       "t": "Strict liability",
       "side": "Export",
       "sum": "Civil export and sanctions violations don't require intent."
      },
      {
       "id": "glossary-anti-boycott",
       "t": "Anti-boycott",
       "side": "Export",
       "sum": "Rules barring participation in unsanctioned foreign boycotts and requiring reports of requests."
      },
      {
       "id": "glossary-non-resident-importer",
       "t": "Non-resident importer",
       "side": "Export",
       "sum": "A foreign company acting as importer of record in a country where it isn't established."
      },
      {
       "id": "glossary-import-vat-gst",
       "t": "Import VAT/GST",
       "side": "Export",
       "sum": "Tax most countries charge on imports; the Incoterm decides who pays and recovers it."
      }
     ]
    }
   ]
  },
  {
   "id": "sources",
   "name": "Staying current",
   "intro": "Where trade professionals follow changes. Start with the primary government sources, and use the trade press and advisory alerts to interpret them.",
   "groups": [
    {
     "name": "Primary government sources",
     "items": [
      {
       "id": "sources-federal-register",
       "t": "Federal Register",
       "side": "Both",
       "sum": "Official publication of new tariffs, rules, AD/CVD notices and comment requests. Set email alerts by agency.",
       "links": [
        [
         "federalregister.gov",
         "https://www.federalregister.gov"
        ]
       ]
      },
      {
       "id": "sources-cbp-cargo-systems-messaging-service-csms",
       "t": "CBP Cargo Systems Messaging Service (CSMS)",
       "side": "Import",
       "sum": "CBP's messages to the trade on ACE and implementation of new tariffs and rules. Subscribe; the trade watches it daily.",
       "links": [
        [
         "cbp.gov/trade/automated/cargo-systems-messaging-service",
         "https://www.cbp.gov/trade/automated/cargo-systems-messaging-service"
        ]
       ]
      },
      {
       "id": "sources-cbp-trade-pages",
       "t": "CBP trade pages",
       "side": "Import",
       "sum": "Guidance, rulings and the Customs Bulletin and Decisions.",
       "links": [
        [
         "cbp.gov/trade",
         "https://www.cbp.gov/trade"
        ]
       ]
      },
      {
       "id": "sources-ustr-press-releases",
       "t": "USTR press releases",
       "side": "Both",
       "sum": "Trade agreements, Section 301 actions and negotiations.",
       "links": [
        [
         "ustr.gov",
         "https://ustr.gov"
        ]
       ]
      },
      {
       "id": "sources-bis",
       "t": "BIS",
       "side": "Export",
       "sum": "Rules, Entity List changes, guidance and enforcement actions.",
       "links": [
        [
         "bis.gov",
         "https://www.bis.gov"
        ]
       ]
      },
      {
       "id": "sources-ofac-recent-actions",
       "t": "OFAC Recent Actions",
       "side": "Both",
       "sum": "New designations, general licenses, FAQs and enforcement actions.",
       "links": [
        [
         "ofac.treasury.gov/recent-actions",
         "https://ofac.treasury.gov/recent-actions"
        ]
       ]
      },
      {
       "id": "sources-ddtc",
       "t": "DDTC",
       "side": "Export",
       "sum": "ITAR rules, notices and announcements.",
       "links": [
        [
         "pmddtc.state.gov",
         "https://www.pmddtc.state.gov"
        ]
       ]
      },
      {
       "id": "sources-usitc-hts",
       "t": "USITC HTS",
       "side": "Import",
       "sum": "HTSUS updates and change records.",
       "links": [
        [
         "hts.usitc.gov",
         "https://hts.usitc.gov"
        ]
       ]
      },
      {
       "id": "sources-court-of-international-trade",
       "t": "Court of International Trade",
       "side": "Both",
       "sum": "Slip opinions on classification, valuation, tariffs and trade remedies.",
       "links": [
        [
         "cit.uscourts.gov",
         "https://www.cit.uscourts.gov"
        ]
       ]
      },
      {
       "id": "sources-wto-wco",
       "t": "WTO & WCO",
       "side": "Both",
       "sum": "Disputes, HS amendments and global customs developments.",
       "links": [
        [
         "wto.org",
         "https://www.wto.org"
        ]
       ]
      }
     ]
    },
    {
     "name": "Trade press & news",
     "items": [
      {
       "id": "sources-inside-u-s-trade",
       "t": "Inside U.S. Trade",
       "side": "Both",
       "sum": "Trade policy, negotiations and tariff actions (subscription).",
       "links": [
        [
         "insidetrade.com",
         "https://insidetrade.com"
        ]
       ]
      },
      {
       "id": "sources-international-trade-today",
       "t": "International Trade Today",
       "side": "Import",
       "sum": "Daily customs and trade compliance news (subscription).",
       "links": [
        [
         "internationaltradetoday.com",
         "https://internationaltradetoday.com"
        ]
       ]
      },
      {
       "id": "sources-export-compliance-daily",
       "t": "Export Compliance Daily",
       "side": "Export",
       "sum": "Daily export controls and sanctions news (subscription).",
       "links": [
        [
         "exportcompliancedaily.com",
         "https://exportcompliancedaily.com"
        ]
       ]
      },
      {
       "id": "sources-journal-of-commerce-joc",
       "t": "Journal of Commerce (JOC)",
       "side": "Import",
       "sum": "Shipping, ports, logistics and customs.",
       "links": [
        [
         "joc.com",
         "https://www.joc.com"
        ]
       ]
      },
      {
       "id": "sources-supply-chain-dive",
       "t": "Supply Chain Dive",
       "side": "Both",
       "sum": "Free supply chain and trade news.",
       "links": [
        [
         "supplychaindive.com",
         "https://www.supplychaindive.com"
        ]
       ]
      },
      {
       "id": "sources-major-outlets",
       "t": "Major outlets",
       "side": "Both",
       "sum": "Reuters, Bloomberg, the Wall Street Journal and the Financial Times for tariff and sanctions headlines; Law360 and Bloomberg Law for trade litigation."
      }
     ]
    },
    {
     "name": "Advisory & legal insights",
     "items": [
      {
       "id": "sources-sandler-travis-rosenberg-trade-report",
       "t": "Sandler, Travis & Rosenberg Trade Report",
       "side": "Import",
       "sum": "Widely read daily customs and trade updates.",
       "links": [
        [
         "strtrade.com",
         "https://www.strtrade.com"
        ]
       ]
      },
      {
       "id": "sources-accounting-firm-tax-and-trade-alerts",
       "t": "Accounting firm tax and trade alerts",
       "side": "Both",
       "sum": "EY Global Tax Alerts, KPMG and PwC trade publications on tariff, customs and indirect tax changes.",
       "links": [
        [
         "globaltaxnews.ey.com",
         "https://globaltaxnews.ey.com"
        ]
       ]
      },
      {
       "id": "sources-law-firm-trade-alerts",
       "t": "Law firm trade alerts",
       "side": "Both",
       "sum": "International trade groups at major law firms publish client alerts on tariffs, export controls and sanctions within days of changes."
      }
     ]
    },
    {
     "name": "Events & habits",
     "items": [
      {
       "id": "sources-conferences",
       "t": "Conferences",
       "side": "Both",
       "sum": "BIS Update Conference, CBP trade events, NCBFAA, AAEI and ICPA annual conferences, and COAC public meetings."
      },
      {
       "id": "sources-a-daily-routine",
       "t": "A daily routine",
       "side": "Both",
       "sum": "Skim CSMS, the Federal Register table of contents, OFAC Recent Actions and one trade newsletter; save anything client-relevant."
      },
      {
       "id": "sources-email-subscriptions",
       "t": "Email subscriptions",
       "side": "Both",
       "sum": "CBP CSMS (GovDelivery), BIS and OFAC email lists, and Federal Register alerts by agency or docket."
      }
     ]
    }
   ]
  }
 ]
};

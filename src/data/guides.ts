export type GuideSection = {
  heading: string;
  paragraphs: string[];
  /** Optional ordered steps rendered as a numbered list under the heading. */
  steps?: string[];
  /** Optional comparison table rendered under the paragraphs. */
  table?: { head: string[]; rows: string[][] };
  /** Optional links to related guides rendered under the section. */
  links?: { label: string; guideSlug: string }[];
};

export type GuideFaq = { question: string; answer: string };

export type Guide = {
  slug: string;
  title: string;
  /**
   * Page <title>. Written for the query, not for the site — the H1 can read
   * naturally while this matches how people actually search.
   */
  metaTitle?: string;
  excerpt: string;
  readMinutes: number;
  /** Legacy flat body. Kept so the four original guides still render. */
  body: string[];
  /** Structured body used by everything written after 2026-08-06. */
  sections?: GuideSection[];
  faqs?: GuideFaq[];
  /** Published/updated date for Article schema. */
  updated?: string;
  /**
   * 40-60 word direct answer shown first on the page. Written so a search
   * snippet or an AI answer can quote it whole without losing meaning.
   */
  answer?: string;
  /** Published sources for any number or fact quoted in the guide. */
  sources?: { label: string; url: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "why-toilet-keeps-clogging",
    answer:
      "A toilet that clogs again and again usually has a partial blockage past the bowl, a low-flow bowl that can't clear what your household sends it, a failing wax seal or flange, or a blocked roof vent. Stop flushing wipes, try a closet auger, and call a plumber if more than one drain is slow.",
    title: "Why your toilet keeps clogging",
    metaTitle: "Why Does My Toilet Keep Clogging? 6 Causes and Fixes",
    excerpt:
      "Recurring clogs usually mean something specific is wrong, not just too much paper. Here's how to work out which, in order of likelihood.",
    readMinutes: 7,
    updated: "2026-12-23",
    body: [],
    sections: [
      {
        heading: "One clog is bad luck. Weekly clogs are a symptom",
        paragraphs: [
          "Every toilet clogs occasionally. A toilet that needs the plunger every few days is telling you something, and plunging harder won't fix it. The causes below are in rough order of how often they turn out to be the answer, from the cheapest to check to the most involved.",
          "Before you start, notice one thing: is it only this toilet, or do other drains in the house also drain slowly or gurgle? If it's only this toilet, the problem is in the toilet or the short pipe right below it. If several fixtures are affected, skip to the last section, because you're probably dealing with the main line.",
        ],
      },
      {
        heading: "1. What's going down it",
        paragraphs: [
          "The most common cause is also the least exciting. \"Flushable\" wipes, paper towels, cotton pads, dental floss and thick quilted paper don't break up the way standard toilet paper does. They snag on each other and on any rough spot in the trap, and each one makes the next clog more likely.",
          "If you have kids, tenants or guests, assume something is going down that you don't know about. A small bin next to the toilet and a quick word solve a surprising number of \"bad toilet\" problems.",
        ],
      },
      {
        heading: "2. A partial blockage the plunger keeps pushing around",
        paragraphs: [
          "If the plunger works every time but the clog keeps coming back within days, something is probably lodged in the trap: a toy, a toothbrush cap, a wad of wipes. The plunger pushes water past it, so the toilet drains, but the object stays and catches the next load.",
          "A closet auger (a toilet snake with a protective rubber sleeve, sold at any hardware store) can reach through the trap and either break up the blockage or hook it. If you feel the auger hit something solid it can't get past, the toilet may need to come off the floor so it can be cleared from below.",
        ],
      },
      {
        heading: "3. An older low-flow toilet that was never very good",
        paragraphs: [
          "Federal rules have limited new toilets to 1.6 gallons per flush since the 1990s, and EPA notes that some of the early low-flow models from that era had performance problems that needed double flushing. If your toilet dates from then and has always been weak, it may simply not have enough flushing power for your household.",
          "Today's toilets are a different story: EPA says WaterSense-labeled models use 1.28 gallons or less and are tested to clear waste from the bowl. Replacing a chronically weak old toilet is often cheaper than paying for repeat service calls. See our toilet installation cost guide for what that runs.",
        ],
      },
      {
        heading: "4. Weak flush from the tank side",
        paragraphs: [
          "Sometimes the bowl is fine and the flush just isn't delivering enough water. Check that the tank fills to the line marked inside it (usually about an inch below the overflow tube), that the flapper chain has only a little slack, and that the small holes under the rim aren't crusted with mineral scale. Hard water slowly closes those holes.",
          "Our guide to a toilet that won't flush properly walks through each of these checks.",
        ],
      },
      {
        heading: "5. A blocked vent",
        paragraphs: [
          "Your drain system needs air to flow. Vent pipes run up through the roof so the system can breathe. If a vent is blocked by leaves, a bird's nest or ice, the toilet drains sluggishly and you may hear gurgling in the bowl or a nearby sink when something else drains.",
          "Clearing a roof vent means getting on the roof, which isn't a job worth risking a fall for. If the toilet gurgles and drains slowly but plunging finds no clog, mention the vent when you call a plumber.",
        ],
      },
      {
        heading: "6. The problem is further down the line",
        paragraphs: [
          "If the toilet clogs and other drains are slow too, or the tub gurgles or rises when you flush, the blockage is probably in the main drain or the sewer line to the street. Tree roots, grease and collapsed or sagging pipe are the usual causes. No amount of work on the toilet will fix it.",
          "Stop running water in the house and read our guide to telling a toilet clog from a main sewer line clog. This is the point to call a plumber, who can clear the line from a cleanout and, if it keeps happening, run a camera down it.",
        ],
      },
      {
        heading: "How to tell if the toilet itself is underpowered: MaP flush scores",
        paragraphs: [
          "If your drain line is clear and nothing improper is being flushed, the fixture's own flush capacity may be the culprit. MaP (Maximum Performance) Testing is an independent, voluntary test-to-failure program that measures how many grams of solid waste (soybean paste and toilet paper) a toilet can completely clear from the bowl in a single flush.",
          "MaP reports that when testing began in 2003, the average tested toilet cleared 336 grams (12 ounces); by March 2017, the average across 2,500 tank-type models had more than doubled to 882 grams (31 ounces). Over 4,500 tank-type models from 160+ manufacturers (200+ brands) have been tested, with more than 4,300 listed in MaP's free public database—so you can look up a replacement model before buying.",
        ],
        table: {
          head: ["Benchmark (MaP Testing)", "Published figure", "What it means for repeat clogs"],
          rows: [
            ["2003 average tested toilet", "336 grams (12 oz) per flush", "Reflects older low-flow designs that struggled with heavier loads."],
            ["March 2017 average (2,500 tank models)", "882 grams (31 oz) per flush", "Modern high-performing bowls clear more than double the 2003 average in one flush."],
            ["Public MaP database", "4,500+ tested; 4,300+ published (160+ makers)", "Free lookup lets you verify single-flush performance before paying for an install."],
            ["What a high MaP score will not fix", "Main-line or vent blockages", "If multiple drains gurgle or back up, clear the drain line first—no bowl fixes a blocked main."],
          ],
        },
        links: [
          { label: "Toilet installation cost guide", guideSlug: "toilet-installation-cost" },
          { label: "When to replace vs. repair a toilet", guideSlug: "when-to-replace-vs-repair" },
        ],
      },
    ],
    faqs: [
      {
        question: "Why does my toilet clog every time I flush?",
        answer:
          "If it clogs on every flush, something is almost certainly stuck in the trap or the toilet's tank isn't delivering a full flush. Try a closet auger first. If it comes back clean and the tank fills properly, the blockage may be past the toilet, especially if other drains are slow.",
      },
      {
        question: "Can too much toilet paper cause repeated clogs?",
        answer:
          "Yes, especially with older low-flow toilets and thick quilted paper. Try flushing halfway through for big loads, or switch to a paper that breaks up faster. If the clogs keep happening with ordinary use, look for one of the other causes.",
      },
      {
        question: "Why does my toilet keep clogging when I only use toilet paper?",
        answer:
          "With only toilet paper, the usual suspects are a weak flush (a low tank fill, a flapper chain with too much slack, or mineral-clogged rim holes), a toilet that never flushed well, or a partial blockage in the trap. If other drains are also slow or gurgle, the cause is more likely a blocked vent or the main line.",
      },
      {
        question: "Is a toilet that clogs every week a sign of a bigger problem?",
        answer:
          "It can be. A weekly clog means something specific is wrong, so plunging harder won't fix it. Check what is being flushed, run a closet auger for an object in the trap, and see whether other drains are slow. If several fixtures are affected, call a plumber to check the main drain or sewer line.",
      },
      {
        question: "Should I replace a toilet that keeps clogging?",
        answer:
          "If you've ruled out objects in the trap, the tank fill, the rim jets and the main line, and the toilet is an older weak-flushing model, replacement usually makes sense. A modern WaterSense toilet uses less water per flush and is performance-tested to clear the bowl.",
      },
      {
        question: "How much does it cost to fix a toilet that keeps clogging?",
        answer:
          "HomeGuide puts a plumber's cost to unclog a toilet at $100 to $275. The price climbs when the clog is farther down the line: HomeGuide says pulling the toilet to reach a blockage adds labor and materials, snaking a main line or a blockage across several fixtures runs $175 to $600, and severe main line clogs that need hydro jetting run $600 to $1,400.",
      },
      {
        question: "Is a toilet auger worth buying if my toilet keeps clogging?",
        answer:
          "Usually, yes. HomeGuide lists a toilet auger at $10 to $50: a hand crank pushes a spring wire through the toilet to break up or hook the clog. A plunger ($4 to $20) only works on clogs close to the drain opening, so an auger is the better tool for an object stuck in the trap, and it costs less than one service call.",
      },
      {
        question: "Can chemical drain cleaner stop a toilet from clogging?",
        answer:
          "It's the wrong tool for a toilet. HomeGuide notes that some older or damaged pipes can't handle harsh chemical drain cleaners, and that enzyme cleaners work slowly on paper and waste without harming the pipe. Neither will remove a toy or a wad of wipes caught in the trap, which is the usual cause of repeat clogs. Use a closet auger instead.",
      },
      {
        question: "When does a recurring toilet clog need hydro jetting?",
        answer:
          "When the problem is in the main line, not the toilet. HomeGuide says snakes and power augers handle clogs from toilet paper, hygiene products and small roots, while hydro jetting costs more but is often needed for large tree roots, compacted sewer sludge, grease and oil. A plumber can run a camera first to see which one you have.",
      },
      {
        question: "What is a MaP score for a toilet, and does it help prevent clogs?",
        answer:
          "A MaP (Maximum Performance) score is an independent test-to-failure measurement of how many grams of solid waste and toilet paper a toilet clears completely in a single flush. Checking MaP's free public database (over 4,300 tank-type models) helps you pick a replacement toilet that won't struggle with normal loads, though it won't fix a blocked main sewer line or roof vent.",
      },
      {
        question: "How much better do modern low-flow toilets flush than older models?",
        answer:
          "MaP Testing reports that the average tested toilet cleared 336 grams (12 ounces) in 2003, while by March 2017 the average across 2,500 tank-type models had more than doubled to 882 grams (31 ounces). Replacing a chronically weak 1990s or early-2000s bowl with a high-scoring modern model often ends weekly clogs.",
      },
    ],
    sources: [
      { label: "US EPA WaterSense: Residential toilets", url: "https://www.epa.gov/watersense/residential-toilets" },
      { label: "MaP Toilet Testing: What is MaP? (independent single-flush solid waste gram test; 2003 average 336 g / 12 oz vs. March 2017 average 882 g / 31 oz across 2,500 tank models; 4,500+ tested, 4,300+ published; checked 2026-12-23)", url: "https://map-testing.com/performance-toilets-testing/" },
      { label: "HomeGuide: Toilet repair cost (plumber cost to unclog a toilet $100-$275; costs rise when the clog is farther down the sewer line; checked 2026-11-29)", url: "https://homeguide.com/costs/toilet-repair-cost" },
      { label: "HomeGuide: Drain cleaning cost (toilet auger $10-$50, plunger $4-$20 for clogs near the inlet; main line or multiple fixtures $175-$600; hydro jetting $600-$1,400; harsh chemical cleaners vs enzyme cleaners; snakes vs hydro jetting by clog type; checked 2026-11-29)", url: "https://homeguide.com/costs/drain-cleaning-cost" },
    ],
  },
  {
    slug: "running-toilet-cost",
    answer:
      "A running toilet wastes water around the clock, and EPA says household leaks can waste 180 gallons a week, with worn toilet flappers among the most common culprits. The fix is usually a flapper or fill valve costing under twenty dollars. To see your cost, multiply the wasted gallons by your utility's water and sewer rate.",
    title: "How much a running toilet really costs",
    metaTitle: "How Much Does a Running Toilet Cost? (And How to Check)",
    excerpt:
      "A quiet runner can waste a lot of water before you notice. Here's how to estimate what yours is costing, and the cheap part that usually fixes it.",
    readMinutes: 6,
    updated: "2026-12-03",
    body: [],
    sections: [
      {
        heading: "Why a running toilet is easy to ignore and expensive to keep",
        paragraphs: [
          "EPA says toilets are the single biggest source of indoor water use, at nearly 30 percent of an average home's indoor water. They're also a leading source of leaks: EPA puts household leaks at up to 180 gallons a week and says most toilet leaks come from old or worn flappers.",
          "The trouble is that a leaking toilet sends the water straight down the drain. There's no puddle, so the first sign is often an unexplained jump in the water bill. And because most utilities bill sewer based on water use, you pay twice: once for the water and once to treat it.",
        ],
      },
      {
        heading: "How to estimate what yours is costing",
        paragraphs: [
          "We won't give you a made-up dollar figure, because the answer depends entirely on how fast your toilet is leaking and what your utility charges. You can work it out in about an hour.",
        ],
        steps: [
          "Find your water meter (usually in a box near the street, or in the basement or garage in colder areas).",
          "Make sure nothing in the house is using water, then note the meter reading.",
          "Wait an hour without using any water, then read it again. The difference is roughly what is leaking per hour, and the toilet is the usual suspect.",
          "Close the shut-off valve behind the toilet and repeat. If the meter stops moving, the toilet was the leak.",
          "Multiply the hourly loss by 24 for a daily figure and by 30 for a month, then multiply by your utility's combined water and sewer rate (it's printed on your bill, usually per 1,000 gallons).",
        ],
      },
      {
        heading: "Signs it's running even if you can't hear it",
        paragraphs: [
          "A hiss or trickle after the tank should be full. Ripples in the bowl long after a flush. The tank refilling for a few seconds on its own every so often, which is called a phantom flush. A bill noticeably higher than the same month last year with no change in household.",
          "The quickest test: put a few drops of food colouring in the tank and don't flush for 15 minutes. Colour in the bowl means water is leaking past the flapper.",
        ],
      },
      {
        heading: "What fixes it, and what that costs",
        paragraphs: [
          "Most running toilets come down to one of three things: a worn or warped flapper, a fill valve that won't shut off, or the water level set so high that it spills into the overflow tube. A flapper or fill valve is typically under twenty dollars at a hardware store, and EPA describes replacing a flapper as quick and easy.",
          "If you'd rather have a plumber do it, HomeGuide puts typical toilet repair at $130-$300 for parts and labor. Even at the high end, that's usually less than a few months of a steady leak. Our guide to why a toilet keeps running walks through the dye test and each fix step by step.",
        ],
      },
      {
        heading: "Running toilet repair cost, part by part",
        paragraphs: [
          "HomeGuide's toilet repair cost guide (written June 26, 2024) breaks the usual running-toilet fixes down like this. A replacement flapper costs $12 to $30 for the part, and fill, shut-off and flush valves run $12 to $60. If a plumber does it, installing a new flapper and chain and adjusting the linkage is about $130, a simple toilet valve replacement is $70 to $150, and a complete tank rebuild (flush handle, flush valve, flapper, fill valve and tank bolts) is around $300.",
          "Most plumbers also have a minimum call-out charge of $50 to $200, and hourly rates run $45 to $150 before parts, according to the same guide. That is why a running toilet is one of the best do-it-yourself plumbing jobs: the part costs less than the trip charge.",
          "Why it's worth fixing now: EPA says the average household's leaks waste more than 9,300 gallons a year, that 9 percent of homes have leaks wasting 50 gallons or more a day, and that fixing easy household leaks can save about 10 percent on a water bill. EPA's quick check: if a family of four uses more than 12,000 gallons in a winter month such as January or February, there is probably a serious leak.",
        ],
      },
      {
        heading: "When the running toilet is a sign to replace",
        paragraphs: [
          "If you've replaced the flapper and it still runs, the flush valve seat underneath may be pitted or scaled. That's common with hard water, and an all-in-one tank rebuild kit or a new toilet fixes it. Older toilets can use as much as 6 gallons per flush, according to EPA, while WaterSense models use 1.28 or less. EPA estimates a family can save nearly 13,000 gallons a year by replacing old toilets, and many utilities offer rebates.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a running toilet really raise my water bill?",
        answer:
          "Yes. The water runs continuously and goes straight to the drain, and most utilities bill sewer based on water use, so you pay for it twice. A meter test with the toilet's valve open and then closed tells you how much it's actually costing.",
      },
      {
        question: "Is it OK to leave a running toilet until the weekend?",
        answer:
          "It won't cause damage the way a leak onto the floor would, but it wastes water the whole time. If you can't fix it right away, close the shut-off valve behind the toilet between uses and open it to refill before you flush.",
      },
      {
        question: "Do I need a plumber to fix a running toilet?",
        answer:
          "Usually not. Flappers and fill valves are designed to be replaced by homeowners. Call a plumber if the shut-off valve behind the toilet won't turn or starts leaking when you move it, or if the tank is cracked.",
      },
      {
        question: "How much water does a running toilet waste?",
        answer:
          "It depends on how fast it leaks, so measure yours: read the water meter, use no water for an hour, and read it again, then close the toilet's shut-off valve and repeat. EPA says household leaks can waste 180 gallons a week and that most toilet leaks come from old or worn flappers.",
      },
      {
        question: "How much does it cost to fix a running toilet?",
        answer:
          "Usually under twenty dollars if you do it yourself, because the fix is most often a new flapper or fill valve from a hardware store. If you hire a plumber, HomeGuide puts typical toilet repair at $130 to $300 for parts and labor.",
      },
      {
        question: "How much does a plumber charge to fix a running toilet?",
        answer:
          "About $130 to replace the flapper and chain and adjust the linkage, $70 to $150 for a fill or flush valve replacement, and around $300 for a complete tank rebuild, according to HomeGuide. Most plumbers also have a $50 to $200 minimum call-out charge, so doing a flapper yourself for $12 to $30 saves most of the bill.",
      },
      {
        question: "How often should a toilet flapper be replaced?",
        answer:
          "EPA says to check the flapper periodically and replace it at least every five years, because the rubber wears out and can leak thousands of gallons a year without a sound. HomeGuide puts a flapper's life at 4 to 5 years, and says some chemical cleaners can shorten that to under a year.",
      },
    ],
    sources: [
      { label: "US EPA WaterSense: Residential toilets", url: "https://www.epa.gov/watersense/residential-toilets" },
      { label: "HomeGuide: Toilet installation and repair costs", url: "https://homeguide.com/costs/toilet-installation-cost" },
      { label: "HomeGuide: Toilet repair cost (flapper, valve and tank rebuild prices, call-out charge, flapper lifespan; written June 26, 2024, checked 2026-12-03)", url: "https://homeguide.com/costs/toilet-repair-cost" },
      { label: "US EPA WaterSense: Fix a Leak Week (household leak figures, flapper replacement every five years; page last updated March 13, 2026, checked 2026-12-03)", url: "https://www.epa.gov/watersense/fix-leak-week" },
    ],
  },
  {
    slug: "when-to-replace-vs-repair",
    answer:
      "Repair a toilet when one part has failed on a solid, quiet fixture: flapper, fill valve, handle, or supply line. Replace it when the bowl or tank is cracked, it rocks because the flange has failed, it clogs constantly, or you need a different height or rough-in. Cracked porcelain cannot be reliably repaired.",
    title: "Repair or replace your toilet?",
    metaTitle: "Repair or Replace a Toilet? How to Decide (With Costs)",
    excerpt:
      "Cracks, rocking bases and endless part swaps are signs it may be time for a new toilet. Here's a straight way to decide, with sourced costs.",
    readMinutes: 8,
    updated: "2026-12-05",
    body: [],
    sections: [
      {
        heading: "The quick rule",
        paragraphs: [
          "Toilets are simple machines. Nearly everything that moves (flapper, fill valve, handle, chain, supply line, wax ring, bolts) is a cheap, standard part designed to be replaced. The porcelain itself rarely fails, but when it does, it can't be fixed.",
          "So repair when the problem is a part, and replace when the problem is the porcelain, the fit, or the toilet's basic design.",
        ],
      },
      {
        heading: "Repair it when...",
        paragraphs: [
          "It runs, refills on its own, or the handle feels loose. These are flapper, fill valve and handle problems, and any homeowner can usually fix them for under twenty dollars in parts.",
          "It leaks at the base only after flushing. That's usually the wax ring, which means lifting the toilet and resetting it on a new ring. It's a repair, not a replacement, unless the flange underneath is broken.",
          "It leaks from the supply line or the shut-off valve. Supply lines are cheap. An old shut-off valve that drips when turned is worth replacing while the water is off anyway.",
          "HomeGuide puts typical toilet repair at $130-$300 for parts and labor when a plumber does it.",
        ],
      },
      {
        heading: "Replace it when...",
        paragraphs: [
          "The bowl or tank is cracked. A hairline crack above the waterline may be cosmetic, but a crack below it, or one that weeps, will eventually fail, sometimes suddenly. Epoxy is not a permanent fix for porcelain that holds water under pressure.",
          "It rocks and keeps breaking the seal. A toilet that rocks has usually damaged its flange or the floor underneath. Sometimes that's a flange repair, but if the floor is soft, the toilet has to come up anyway, and it's a natural time to replace an old one.",
          "It clogs or flushes weakly no matter what you fix. Some early low-flow toilets simply weren't good, as EPA itself acknowledges. A modern WaterSense model is performance-tested and uses 1.28 gallons per flush or less.",
          "You're remodeling, or you need a different height or rough-in. Comfort-height toilets and different rough-in sizes (the distance from the wall to the floor bolts, usually 12 inches) mean a new fixture.",
        ],
      },
      {
        heading: "What replacing costs",
        paragraphs: [
          "National cost guides put a professional toilet replacement at roughly $224-$533 for installation (Angi, 2026; average about $374), or $350-$800 including a standard toilet (HomeGuide; average about $600). Removal and disposal of the old one adds $50-$200, and a damaged flange or floor adds more. Our toilet installation cost guide breaks these numbers down.",
        ],
      },
      {
        heading: "Repair price vs. a new toilet, problem by problem",
        paragraphs: [
          "Put the repair quote next to the price of a new toilet before you approve it. HomeGuide puts a plumber's toilet repair at $130 to $300 (about $220 on average), plus a minimum call-out charge of $50 to $200 at many plumbers. A new toilet installed runs $350 to $800 (about $600), with labor alone at $150 to $450 or more.",
          "Small part, repair it: HomeGuide lists a new flapper and chain installed at about $130 and a fill, shut-off or flush valve replacement at $70 to $150. The parts themselves are $12 to $60.",
          "Bigger repairs, compare first: pulling the toilet to reseat it on a new wax ring and bolts costs about $230, and a complete tank rebuild (handle, flush valve, flapper, ballcock and tank bolts) about $300. On an old or weak-flushing toilet, that is half or more of a new installed toilet, so ask for both prices.",
          "Cracked bowl, replace it: HomeGuide puts a replacement bowl with labor at $220 to $430 and notes that the toilet has to come up and be reset either way, so a whole new toilet can save money in the long run.",
          "Old high-volume toilet, replacing pays you back: EPA says older inefficient toilets can use as much as 6 gallons per flush, while WaterSense models use 1.28 gallons or less, 20 percent below the 1.6-gallon federal standard. EPA estimates an average family saves nearly 13,000 gallons and more than $170 a year in water costs by switching.",
        ],
      },
      {
        heading: "What a good replacement includes",
        paragraphs: [
          "A good install includes checking the flange, setting a new wax ring or foam seal, leveling the toilet so it doesn't rock, connecting a new supply line, and testing through several flushes. Skipping those steps is how a \"new\" toilet starts leaking within a month.",
          "Ask whether the quote includes haul-away and whether your shut-off valve should be replaced while the water is off. Old valves often seize or drip once they've been disturbed.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long do toilets last?",
        answer:
          "The porcelain can last decades. HomeGuide says most toilets last 10 to 20 years and some 50 or more, while the internal parts (flapper, fill valve, wax seal) wear out much sooner and are meant to be replaced. Angi suggests replacing a toilet at least every 25 years.",
      },
      {
        question: "Is it worth repairing an old toilet?",
        answer:
          "If it flushes well and the porcelain is sound, yes. Parts are cheap. If it's an older high-volume or weak-flushing model, replacing it can pay back in water savings: EPA estimates nearly 13,000 gallons a year for an average family switching to WaterSense toilets.",
      },
      {
        question: "Can a cracked toilet tank be repaired?",
        answer:
          "Not reliably. Sealants can slow a weep, but a tank or bowl that holds water under pressure and is cracked should be replaced before it fails and floods the floor.",
      },
      {
        question: "How much does it cost to replace a toilet?",
        answer:
          "Angi puts professional installation at $224 to $533, about $374 on average, for the labor. HomeGuide puts the total with a standard toilet at $350 to $800, about $600 on average. Removing and disposing of the old toilet adds $50 to $200 (Angi), and a damaged flange or floor costs extra.",
      },
      {
        question: "Is it cheaper to repair or replace a toilet?",
        answer:
          "Repair is almost always cheaper when the problem is a part. A flapper or fill valve is usually under twenty dollars if you do it yourself, and HomeGuide puts a plumber's toilet repair at $130 to $300, against $350 to $800 for a new toilet installed. Replace when the porcelain is cracked, the toilet rocks and keeps breaking its seal, or it clogs no matter what you fix.",
      },
      {
        question: "Should I replace a 20-year-old toilet?",
        answer:
          "Not because of age alone. HomeGuide says most toilets last 10 to 20 years and some 50 or more, and the worn parts inside are meant to be replaced. If the porcelain is sound and it flushes well, repair it. If it is an older high-volume or weak-flushing model, a WaterSense toilet uses 1.28 gallons per flush or less.",
      },
      {
        question: "Should I repair or replace a toilet that leaks at the base?",
        answer:
          "Usually repair it. A leak at the base is most often a failed wax ring, and HomeGuide puts pulling the toilet and resetting it with a new seal and bolts at about $230. Replace instead if the flange or floor underneath is damaged, the porcelain is cracked, or it is an old weak-flushing toilet, since a new one installed runs $350 to $800.",
      },
      {
        question: "Is it worth replacing just the toilet bowl or tank?",
        answer:
          "Rarely. HomeGuide puts a replacement bowl with labor at $220 to $430 and a replacement tank at up to $300, against $350 to $800 for a whole new toilet installed. Because the toilet has to come up and be reset anyway, a complete new toilet often makes more sense, especially with a 1.28-gallon WaterSense model.",
      },
    ],
    sources: [
      { label: "Angi: Toilet installation cost (2026)", url: "https://www.angi.com/articles/how-much-does-toilet-installation-cost.htm" },
      { label: "HomeGuide: Toilet installation cost (written Sep 22, 2025; checked 2026-12-05)", url: "https://homeguide.com/costs/toilet-installation-cost" },
      { label: "HomeGuide: Toilet repair cost (written June 26, 2024; checked 2026-12-05)", url: "https://homeguide.com/costs/toilet-repair-cost" },
      { label: "US EPA WaterSense: Residential toilets (checked 2026-12-05)", url: "https://www.epa.gov/watersense/residential-toilets" },
    ],
  },

  // ---------------------------------------------------------------------
  // Problem-first guides, added 2026-08-06.
  //
  // These target the queries people actually type when a toilet misbehaves,
  // which the Ahrefs pull on 2026-08-06 showed is where the volume is:
  // national, symptom-shaped, and low difficulty. The city x service pages
  // target phrases nobody searches ("clogged toilet houston" is 0-10/mo).
  // Each one answers the question honestly first and mentions a plumber only
  // where a plumber is genuinely the right call.
  // ---------------------------------------------------------------------
  {
    slug: "how-to-unclog-a-toilet",
    answer:
      "Use a flange plunger, not a flat cup plunger. Seal it over the drain opening, push down gently first to push the air out, then pump firmly ten to fifteen times without breaking the seal. If that fails twice, use a closet auger. Never use chemical drain cleaner in a toilet.",
    title: "How to unclog a toilet",
    metaTitle: "How to Unclog a Toilet (Without a Plumber, in Most Cases)",
    excerpt:
      "The plunger technique most people get wrong, what to do when it fails, and the one product to keep away from your toilet.",
    readMinutes: 9,
    updated: "2026-12-24",
    body: [],
    sections: [
      {
        heading: "First: stop flushing",
        paragraphs: [
          "The instinct when a toilet doesn't go down is to flush again. Don't. The bowl holds a fixed amount before it goes over the rim, and a second flush sends another few litres into a fixture that has nowhere to put it. If the water is already near the top, take the lid off the tank and push the flapper down by hand to stop the refill.",
          "Then wait. Twenty minutes of doing nothing solves a surprising number of clogs on its own, as water works past the obstruction and the level drops. It also makes everything that follows less messy.",
        ],
      },
      {
        heading: "Use the right plunger, and use it properly",
        paragraphs: [
          "Most failed plunging is a tool problem. The classic red cup-shaped plunger is designed for a flat sink drain and cannot seal a toilet. What you want is a flange plunger: it has a soft rubber sleeve that folds out from inside the cup and seats into the toilet's drain opening. They cost about ten dollars and every hardware store has them.",
          "The second mistake is plunging air. If the bowl is nearly empty, the plunger just compresses air, which does nothing. You need enough water in the bowl to cover the cup completely, because it is the water that transmits force down into the trap.",
        ],
        steps: [
          "Pull the flange sleeve out of the cup and seat it into the drain hole at the bottom of the bowl.",
          "Make sure there is enough water to cover the cup. Add some from a bucket if you need to.",
          "Push down slowly the first time — that pushes out trapped air and sets the seal without splashing.",
          "Then pump firmly 10 to 15 times without breaking the seal. The pull stroke matters as much as the push.",
          "On the last stroke, yank straight up sharply to break the seal.",
          "Repeat the whole cycle two or three times before you conclude it hasn't worked.",
        ],
      },
      {
        heading: "Do not reach for chemical drain cleaner",
        paragraphs: [
          "It is the most common bad advice on this subject. Chemical cleaner is formulated for hair and grease in a narrow sink line. A toilet clog is usually paper, waste, or an object, sitting behind a large water-filled trap that dilutes the chemical before it ever reaches the blockage.",
          "What it reliably does is sit in the bowl as a hazard. If the clog doesn't clear and someone has to pull the toilet or auger it, they are now working with caustic liquid that can splash. Plumbers ask about it for a reason, and some will refuse the job.",
        ],
      },
      {
        heading: "When plunging fails: the toilet auger",
        paragraphs: [
          "A toilet auger — sometimes called a closet auger — is a short cable in a rigid tube with a rubber boot on the end that protects the porcelain. It is the correct tool for a clog sitting in the trapway, past where a plunger can reach.",
          "This is not the same as a drain snake. A bare drain snake from a hardware store will scratch the glaze and can crack a bowl outright, and a cracked bowl turns a thirty-dollar problem into a full replacement.",
        ],
        steps: [
          "Feed the auger in with the boot resting in the drain opening, and crank the handle clockwise as you advance.",
          "Never force it. If it stops hard, back off and re-feed rather than pushing through.",
          "When you feel it break through, work it back and forth a few times before withdrawing.",
          "Flush once and watch. If it drains normally, flush twice more to confirm.",
        ],
      },
      {
        heading: "How to unclog a toilet without a plunger",
        paragraphs: [
          "No plunger in the house? These work on ordinary paper-and-waste clogs. None of them will move a solid object like a toy, so if you suspect one, skip to the next section.",
          "Whatever you try, protect the floor with towels first and don't flush to test it until the water level in the bowl has dropped on its own.",
        ],
        steps: [
          "Dish soap and hot water: squeeze a generous amount of dish soap into the bowl and let it sink for 10 to 15 minutes. Then pour in a bucket of hot tap water from waist height. Use hot, not boiling: boiling water can crack porcelain.",
          "Wait it out: if nothing is urgent, leave it for an hour or overnight. Paper clogs often soften and drain on their own.",
          "Wire coat hanger: straighten one, wrap the end in a rag and tape it so it can't scratch the bowl, then work it gently into the drain opening to break up the clog. It only reaches a few inches, so it helps only if the clog is near the opening.",
          "Wet/dry shop vacuum: if you have one (never an ordinary household vacuum), empty the bowl into a bucket, push the hose into the drain opening, wrap a towel around it for a seal, and suck the clog back out.",
          "Buy a flange plunger or closet auger: honestly, this is the fix. Both are cheap and available at any hardware store, and they work when none of the above do.",
        ],
      },
      {
        heading: "If you suspect an object rather than a blockage",
        paragraphs: [
          "Toys, toothbrushes, phones and cleaning-wand heads behave differently from a paper clog: the water often drains slowly rather than not at all, and plunging may work briefly before failing again as the object shifts back into place.",
          "An auger tends to push an object further in rather than retrieve it. If a child could plausibly have put something in the toilet, say so when you call someone — the fix is usually lifting the toilet off the floor, which is a different job from clearing a clog, and knowing in advance saves a wasted visit.",
        ],
      },
      {
        heading: "The signal that it isn't your toilet at all",
        paragraphs: [
          "Before you spend another hour on this, check the rest of the house. Run the bathroom sink and the tub. Flush a toilet on another floor if you have one.",
          "If flushing this toilet makes a nearby tub gurgle, or other drains have gone slow, the blockage is not in the toilet — it is in the line that both fixtures share, downstream of everything. Plunging cannot help with that and can make the mess worse. Stop using water in the house and get a plumber out, because the next stage is usually wastewater coming up through the lowest drain in the building.",
        ],
      },
      {
        heading: "Unstopping a toilet yourself: what the tools cost",
        paragraphs: [
          "A stopped-up toilet is the same problem as a clogged one, and it usually clears with tools that cost less than a single plumber visit. HomeGuide lists a plunger at $4 to $20 and a toilet auger at $10 to $50, and says plungers are the cheapest option and work on clogs close to the drain inlet. Buy the flange style of plunger and an auger with a rubber boot, as described above.",
          "HomeGuide also lists liquid drain cleaner at $5 to $70, but keep it out of the toilet for the reasons above. Snake rental, $30 to $80 a day, is for main sewer line clogs and is past a toilet job. If you are tempted to call a plumber late at night, know that HomeGuide says after-hours emergency rates are often 2 to 3 times standard pricing. If the toilet is not overflowing and you have another one, waiting for normal hours is usually the cheaper call.",
        ],
        steps: [
          "Flange plunger: $4 to $20 (HomeGuide). First tool to try on any toilet clog.",
          "Toilet (closet) auger: $10 to $50 (HomeGuide). Next step when plunging fails twice.",
          "Plumber, normal hours: $100 to $275 to unclog a toilet (HomeGuide), often a flat price of about $220.",
          "Plumber, after hours: often 2 to 3 times standard pricing (HomeGuide).",
        ],
      },
      {
        heading: "What never to flush: Salt Lake City's 3P rule",
        paragraphs: [
          "Salt Lake City Public Utilities says only three things should be flushed: pee, poo and paper. It warns that items such as feminine hygiene products and baby wipes can cause backups in sewer mains and laterals, damage the city's sewer pumps, and lead to expensive plumbing problems on your own property.",
          "Its never-flush list: baby or personal wipes, cotton swabs and pads, menstrual products, condoms, diapers, dental floss, paper towels and tissues, medication, cigarette butts, cat litter, hair, gum, cooking grease, fish, food and bleach. Central Valley Water Reclamation Facility adds that wipes and kitty litter labeled \"flushable\" should not be flushed either, and shows baby wipes still intact after 24 hours of mixing in a lab test (Orange County Sanitation District, 2012).",
        ],
        steps: [
          "If the same toilet keeps clogging, check whether anyone is flushing wipes, paper towels or cotton products. Those are the usual repeat offenders, and none of them break down like toilet paper.",
          "Put a small lidded bin next to the toilet so wipes and hygiene products have somewhere to go.",
          "Grease and food belong in the trash, not the toilet or the sink: both can build up in the line the toilet drains into.",
        ],
      },
      {
        heading: "If drain cleaner is already in the toilet",
        paragraphs: [
          "Poison Control (National Capital Poison Center) says liquid drain cleaners contain strong acids such as sulfuric or hydrochloric acid, or alkalis such as sodium or potassium hydroxide, and can cause serious burns. It warns that injuries happen when drain cleaner splashes back, especially when too much is poured into a completely blocked drain.",
          "So if someone already poured drain cleaner into a toilet that won't drain, don't plunge it: plunging is exactly how it splashes. Wear rubber gloves and eye protection if you have to work near the bowl, keep children and pets out of the bathroom, and tell the plumber which product went in before they start. If it gets on skin or in eyes, or someone inhales the fumes, Poison Control says to use its free webPOISONCONTROL tool online or call your local poison center.",
          "The baking soda and vinegar trick is not a substitute. Poison Control explains that the carbon dioxide it makes escapes because drains are not airtight, so it generally does not build enough pressure to dislodge a clog, and the mix is unlikely to be strong enough for tough clogs.",
        ],
      },
      {
        heading: "Unclogging a low-flow toilet",
        paragraphs: [
          "Short answer: unclog a low-flow toilet the same way as any other, with a flange plunger and then a closet auger, but expect less water in the bowl to work with. Add water from a bucket so the plunger cup is covered, because it is the water, not air, that pushes the clog through.",
          "Why some low-flow toilets clog: the EPA's WaterSense program says the \"low-flow\" toilets of the 1990s were sometimes associated with performance problems such as needing to flush twice. Federal law now caps new toilets at 1.6 gallons per flush, and WaterSense labeled models use 1.28 gallons or less while giving equal or better performance, because EPA added a test of how well a toilet clears waste from the bowl. That performance test has since been written into the national plumbing standard (ASME A112.19.2/CSA B45.1).",
          "So if a newer WaterSense toilet clogs, look at what is being flushed or at the drain line first. If it's an early 1990s low-flow model that clogs every week, the fixture itself may be the problem, and replacing it can cost less than repeated plumber visits.",
        ],
        steps: [
          "Find the flush volume: look for a gallons-per-flush (gpf) marking on the toilet. 1.6 gpf is the federal maximum; 1.28 gpf or less with a WaterSense label means it passed EPA's flush-performance test.",
          "Plunge with the bowl topped up: add water until the flange cup is covered, set the seal with a slow first push, then 10 to 15 firm strokes.",
          "If an old low-flow toilet keeps clogging, compare the cost of a new WaterSense toilet in our toilet installation cost guide before booking another drain call.",
        ],
      },
      {
        heading: "What a plumber charges if you can't clear it",
        paragraphs: [
          "HomeGuide puts the typical plumber cost to unclog a toilet at $100 to $275, and notes that the price goes up when the clog is further down the sewer line and needs bigger equipment. Most plumbers also have a minimum call-out charge, which HomeGuide lists at $50 to $200.",
          "That is why the plunger and closet auger are worth a proper try first. If both fail, or other drains in the house are slow too, the problem is probably past the toilet and a plumber is the right call.",
        ],
      },
      {
        heading: "Stubborn clogs: dish soap, hot (never boiling) water, and when to stop",
        paragraphs: [
          "If a first round of plunging doesn't clear a stubborn clog, American Standard's unclogging guide recommends pouring an ample amount of liquid dishwashing soap into the bowl followed by a pot of hot—never boiling—water, letting it sit for about 10 minutes to soften and lubricate the blockage, and then plunging again.",
          "Never pour boiling water into a porcelain toilet bowl: sudden thermal shock can crack vitreous china or soften the wax ring below. American Standard's knowledge base notes that if a crack or hairline fracture develops in the ceramic tank or bowl, the toilet should be replaced rather than repaired to prevent the crack from spreading, breaking, and leaking water.",
        ],
        table: {
          head: ["Escalation step", "Dwell / work time", "Key safety limit", "Next move if still clogged"],
          rows: [
            ["Flange plunger (round 1)", "10–15 firm strokes, 2–3 tries", "Stop flushing if bowl is high; never plunge with chemical drain cleaner in bowl", "Loosen clog with dish soap + hot water"],
            ["Dish soap + hot water soak", "About 10 minutes (American Standard)", "Hot tap water only—never boiling water (porcelain thermal-shock & wax-ring risk)", "Plunge again after 10-minute soak"],
            ["Closet auger (toilet snake)", "Feed through trapway slowly, crank clockwise", "Use a rubber-booted toilet auger to avoid scratching or cracking porcelain", "Stop if you hit a hard solid object or feel heavy resistance"],
            ["Licensed plumber / pull toilet", "Same-day if single bathroom or backing up", "Replace toilet if bowl/tank develops a ceramic crack (American Standard)", "Camera inspect or snake main drain if multiple fixtures are slow"],
          ],
        },
        links: [
          { label: "Why your toilet keeps clogging", guideSlug: "why-toilet-keeps-clogging" },
          { label: "When to replace vs. repair a toilet", guideSlug: "when-to-replace-vs-repair" },
        ],
      },
    ],
    faqs: [
      {
        question: "How do you unclog a low-flow toilet?",
        answer:
          "The same way as any toilet: stop flushing, add water from a bucket until the plunger cup is covered, then use a flange plunger, one slow push to set the seal and 10 to 15 firm strokes. If that fails twice, use a closet auger. Low-flow bowls hold less water, so topping up the bowl is the step people miss.",
      },
      {
        question: "Do low-flow toilets clog more often?",
        answer:
          "Older ones can. EPA's WaterSense program says the low-flow toilets of the 1990s were sometimes associated with performance problems such as needing a double flush. Modern WaterSense labeled toilets use 1.28 gallons per flush or less and are independently certified for flush performance, and that performance test is now part of the national plumbing standard. A newer toilet that clogs often usually points to what is being flushed or to the drain line.",
      },
      {
        question: "Does baking soda and vinegar unclog a toilet?",
        answer:
          "Rarely. Poison Control explains that the carbon dioxide from baking soda and vinegar escapes because drains are not airtight, so it generally does not build enough pressure to push a clog through, and the mix is unlikely to be strong enough for tough clogs. A flange plunger or closet auger is the better fix.",
      },
      {
        question: "What should I do if drain cleaner is sitting in a clogged toilet?",
        answer:
          "Don't plunge it, because plunging can splash caustic liquid. Poison Control warns that drain cleaners can cause serious burns and that splashback is a common way people get hurt. Wear rubber gloves and eye protection near the bowl, keep kids and pets away, and tell the plumber which product was used. For skin or eye contact, use Poison Control's webPOISONCONTROL tool or call your local poison center.",
      },
      {
        question: "What is the fastest way to clear a clogged toilet?",
        answer:
          "Stop flushing, then use a flange plunger: seat it in the drain opening, push down slowly once to set the seal, and pump firmly 10 to 15 times. Repeat two or three times. If it still won't drain, a closet auger is the next step, not chemical drain cleaner.",
      },
      {
        question: "What is the best solution for a clogged toilet?",
        answer:
          "For most clogs, a flange plunger used properly, and a closet auger if plunging fails twice. Dish soap and hot (not boiling) tap water can soften a paper clog. Skip chemical drain cleaner. If other drains in the house are slow too, the clog is past the toilet and a plumber is the right call.",
      },
      {
        question: "How do you unclog a toilet without a plunger?",
        answer:
          "For an ordinary paper clog, squirt dish soap into the bowl, wait 10-15 minutes, then pour in a bucket of hot (not boiling) tap water. Waiting an hour also works surprisingly often. If neither works, a flange plunger or closet auger is the real fix.",
      },
      {
        question: "Can boiling water unclog a toilet?",
        answer:
          "Don't use boiling water. The sudden heat can crack the porcelain bowl. Hot tap water with dish soap does the same job safely.",
      },
      {
        question: "Will a clogged toilet eventually unclog itself?",
        answer:
          "Sometimes. Waste and toilet paper break down in water, so a soft clog often clears on its own within a few hours, and letting the bowl sit is a legitimate first move. An object, a wipe, or anything fibrous will not break down and will not clear itself no matter how long you wait.",
      },
      {
        question: "What can I pour down a toilet to unclog it?",
        answer:
          "A generous squirt of dish soap, left for 10 to 15 minutes, followed by a bucket of hot tap water poured from waist height. That can loosen an ordinary paper clog. Do not pour boiling water, which can crack porcelain, or chemical drain cleaner, which rarely reaches a toilet clog and leaves caustic liquid in the bowl. If the water does not drop, use a flange plunger or a closet auger.",
      },
      {
        question: "How do I unclog a toilet that is full of water?",
        answer:
          "Do not flush again. Lift the tank lid and push the flapper down to stop more water coming in, or turn off the valve behind the toilet. Wait 20 minutes for the level to drop, or bail some water into a bucket, leaving enough to cover the plunger cup. Then plunge with a flange plunger: one slow push to set the seal, then 10 to 15 firm strokes.",
      },
      {
        question: "Does dish soap and hot water actually work?",
        answer:
          "For a soft paper clog it can help. Soap lubricates and warm water helps break the paper down. Use hot tap water, never boiling — boiling water poured into a cold porcelain bowl can crack it, and a cracked bowl means a new toilet.",
      },
      {
        question: "Why does my toilet clog every week?",
        answer:
          "Repeated clogs in the same toilet point at something structural rather than at what is being flushed: a partial blockage further down the branch line, roots in the lateral, or an early low-flow fixture that never had the flush volume for the household. Clearing it repeatedly costs more over a year than a camera inspection that finds the cause.",
      },
      {
        question: "Are flushable wipes safe to flush?",
        answer:
          "No. They pass through the toilet but do not break apart the way toilet paper does, and they are one of the leading causes of both household clogs and municipal sewer problems. The label describes what fits down the pipe, not what dissolves.",
      },
      {
        question: "What should I use when a toilet is clogged?",
        answer:
          "Start with a flange plunger, the kind with a soft sleeve that seats in the drain opening. HomeGuide notes plungers are the cheapest option and work on clogs close to the drain inlet. If plunging fails twice, use a closet auger, which has a rubber boot that protects the porcelain. HomeGuide says a manual snake handles most small clogs, while larger ones usually need a plumber's power auger. Skip chemical drain cleaner.",
      },
      {
        question: "Do plumbers charge a flat rate to unclog a toilet?",
        answer:
          "Often, yes. HomeGuide puts the typical plumber cost to unclog a toilet at $100 to $275, says simple jobs like unclogging a toilet often have a fixed price of about $220, and notes that plumbers who charge a flat rate usually charge per clog. Expect more if the clog is farther down the sewer line and needs bigger equipment.",
      },
      {
        question: "How do I know if the clog is in the main sewer line instead of the toilet?",
        answer:
          "Check the other drains. HomeGuide says several drains backing up at once is a common sign of a main line stoppage. If flushing makes the tub gurgle, or sinks and tubs are slow too, stop using water and call a plumber. HomeGuide puts main sewer drain cleaning at $175 to $800, about $200 to $500 on average.",
      },
      {
        question: "How do you fix a stopped-up toilet?",
        answer:
          "Stop flushing, wait for the water level to drop, then use a flange plunger: one slow push to set the seal, then 10 to 15 firm strokes, repeated two or three times. If that fails twice, use a closet auger. A plunger costs $4 to $20 and an auger $10 to $50 (HomeGuide), far less than the $100 to $275 a plumber typically charges to unclog a toilet.",
      },
      {
        question: "How much does a toilet auger cost?",
        answer:
          "HomeGuide lists a toilet auger at $10 to $50. Get one with a rubber boot that protects the porcelain; a bare drain snake can scratch or crack the bowl. Renting a larger drain snake, $30 to $80 a day, is only worth it for a main sewer line clog, not a toilet.",
      },
      {
        question: "Can you pour boiling water into a clogged toilet?",
        answer:
          "No. American Standard specifically advises using hot—not boiling—water when softening a stubborn toilet clog with dish soap. Boiling water can crack vitreous china through thermal shock and can soften the wax ring seal; American Standard notes that a cracked ceramic tank or bowl requires replacing the toilet to prevent spreading and leaks.",
      },
      {
        question: "How long should dish soap and hot water sit in a clogged toilet?",
        answer:
          "About 10 minutes. American Standard recommends adding an ample amount of liquid dishwashing soap followed by a pot of hot (not boiling) water, letting it sit for about 10 minutes to loosen the blockage, and then plunging again.",
      },
    ],
    sources: [
      { label: "Salt Lake City Public Utilities: What not to flush (3P rule: pee, poo, paper; 16-item never-flush list; checked 2026-12-11)", url: "https://www.slc.gov/utilities/wastewaterpretreatment/what-not-to-flush/" },
      { label: "Central Valley Water Reclamation Facility: What not to flush (\"flushable\" wipes and kitty litter; wipes intact after 24 hours of mixing; checked 2026-12-11)", url: "https://cvwrfut.gov/what-not-to-flush/" },
      { label: "Poison Control (National Capital Poison Center): What's in drain cleaner (acids and alkalis, splashback burns, baking soda and vinegar; checked 2026-12-11)", url: "https://www.poison.org/articles/whats-in-drain-cleaner" },
      { label: "HomeGuide: Toilet repair cost (2024; unclog $100-$275, fixed price about $220 for simple jobs, call-out $50-$200; written June 26, 2024; checked 2026-12-04)", url: "https://homeguide.com/costs/toilet-repair-cost" },
      { label: "HomeGuide: Drain cleaning cost (plungers for clogs near the drain inlet, manual snake vs power auger, main line $175-$800, average $200-$500, multiple backed-up drains signal a main line stoppage; DIY tool prices: plunger $4-$20, toilet auger $10-$50, liquid cleaner $5-$70, snake rental $30-$80/day; after-hours rates often 2-3x; written Dec 19, 2025; checked 2026-12-04)", url: "https://homeguide.com/costs/drain-cleaning-cost" },
      { label: "EPA WaterSense: Residential toilets (1.28 gpf or less vs 1.6 gpf federal standard, older toilets up to 6 gpf, 1990s low-flow performance issues, flush-performance test now in ASME A112.19.2/CSA B45.1; checked 2026-12-16)", url: "https://www.epa.gov/watersense/residential-toilets" },
      { label: "American Standard: How to Unclog a Toilet (dish soap + hot—not boiling—water 10-minute soak before re-plunging; checked 2026-12-24)", url: "https://www.americanstandard-us.com/blogs/about-toilets/how-to-unclog-a-toilet" },
      { label: "American Standard Knowledge Base: Crack in the toilet tank or bowl (replace toilet if ceramic tank or bowl develops a crack or hairline fracture to prevent spreading, breaking, and leaks; checked 2026-12-24)", url: "https://faq.americanstandard-us.com/article/1144" },
    ],
  },
  {
    slug: "why-is-my-toilet-running",
    answer:
      "A toilet runs because water is escaping past a worn flapper, the fill valve isn't shutting off, or the water level is set above the overflow tube. Put food colouring in the tank and wait fifteen minutes: colour in the bowl means the flapper, no colour means the fill valve or level.",
    title: "Why your toilet keeps running",
    metaTitle: "Why Is My Toilet Running? The 15-Minute Fix (and the Dye Test)",
    excerpt:
      "A running toilet is almost always one of three cheap parts. Here's the test that tells you which, in fifteen minutes.",
    readMinutes: 8,
    updated: "2026-12-27",
    body: [],
    sections: [
      {
        heading: "Why it matters more than it sounds",
        paragraphs: [
          "A toilet that never quite shuts off is easy to live with and easy to ignore. It shouldn't be. It is one of the few household faults that costs money continuously and silently, and because the water goes straight down the drain there is no puddle to remind you.",
          "The good news is that it is nearly always one of three parts, all of them under twenty dollars, and all of them replaceable in under half an hour with no specialist tools.",
        ],
      },
      {
        heading: "The dye test tells you which part it is",
        paragraphs: [
          "Before buying anything, spend fifteen minutes narrowing it down. This is what a plumber would do first and it costs nothing.",
        ],
        steps: [
          "Take the tank lid off and set it somewhere safe — they crack easily.",
          "Put a few drops of food colouring, or a dye tablet, into the tank water.",
          "Wait fifteen minutes and do not flush.",
          "Look in the bowl. Colour in the bowl means water is escaping past the flapper.",
          "No colour, but still hissing or refilling, points at the fill valve.",
          "Water visibly running into the open vertical tube in the middle of the tank means the level is set too high.",
        ],
      },
      {
        heading: "If colour reached the bowl: the flapper",
        paragraphs: [
          "The flapper is the rubber disc at the bottom of the tank that lifts when you flush and drops back to seal. Rubber hardens with age and minerals build up on the seat it lands on, and eventually it stops sealing. This is the single most common cause of a running toilet.",
          "The one thing to get right is matching the part. Flappers are not universal — the two-inch and three-inch types look almost identical until you try to fit the wrong one. Take the old one to the store with you.",
        ],
        steps: [
          "Shut the water off at the valve behind the toilet and flush to empty the tank.",
          "Unclip the old flapper from the two pegs and unhook the chain.",
          "Wipe the seat it lands on with a cloth — grit there will defeat a brand-new flapper.",
          "Clip the new one on and set the chain with about half an inch of slack.",
          "Turn the water back on, let it fill, and run the dye test again to confirm.",
        ],
      },
      {
        heading: "If no colour reached the bowl: the fill valve",
        paragraphs: [
          "The fill valve is the tall assembly, usually on the left, that refills the tank after each flush. When its internal seal wears, it never fully shuts off, so you get a persistent hiss or a toilet that cycles every few minutes for no reason.",
          "Unlike flappers, fill valves genuinely are close to universal, so replacement is straightforward.",
        ],
        steps: [
          "Shut off the supply and flush, then sponge out the last inch of water so it doesn't end up on the floor.",
          "Disconnect the supply line and undo the lock nut underneath the tank.",
          "Lift the old valve out and fit the new one, setting its height so the top of the valve sits about 3 inches above the overflow tube (Fluidmaster's instruction for its 400A valve).",
          "Reconnect, turn the water on slowly, and watch one full cycle.",
        ],
      },
      {
        heading: "If water is pouring into the overflow tube",
        paragraphs: [
          "Nothing has failed. The tank is simply filling past the point where it can hold, so the excess spills into the central overflow tube and the toilet runs forever trying to reach a level it can never keep.",
          "Find the adjustment on your fill valve — a plastic screw on top on modern ones, a clip on a metal rod on older ball-float designs — and lower the shut-off until the water stops about half an inch below the top of that tube, the level Fluidmaster recommends. If it will not hold any setting, the valve itself is worn and should be replaced.",
        ],
      },
      {
        heading: "Setting the water level the way the fill valve maker says",
        paragraphs: [
          "Short answer: Fluidmaster's instructions for its 400A fill valve say to set the tank water about 1/2 inch below the top of the overflow pipe, and to place the valve so its C.L. (critical level) mark sits at least 1 inch above the top of the overflow pipe, which it says is a plumbing code requirement. A level set higher than that is a classic cause of a toilet that never stops running.",
          "If the fill valve turns on and off by itself, Fluidmaster says the tank is losing water and the valve is just refilling it: clean the flapper and the drain seat it sits on, and if the leak continues, replace the flapper or flush valve. That is the same answer the dye test gives you. If the valve hisses or the float cup won't drop when you flush, Fluidmaster says to take the top cap off and check for debris, and to replace the valve seal on a valve that has been in use for some time.",
          "Two more things from the same instructions: don't push the small refill tube down inside the overflow pipe, because Fluidmaster warns it can waste a lot of water, and don't use in-tank drop-in cleaners containing bleach or chlorine, which it says can damage tank parts and may cause flooding. While the water is off, Fluidmaster also suggests replacing the supply connector if it is worn or more than 5 years old.",
        ],
        steps: [
          "Flush, then adjust while the tank refills. On a 400A-style valve, turn the water level adjustment screw clockwise to raise the level and counterclockwise to lower it.",
          "Go slowly: Fluidmaster says 8 turns of the screw moves the float about 1/2 inch.",
          "Flush again and check that the water stops about 1/2 inch below the top of the overflow pipe.",
          "Clip the refill tube to the overflow pipe so it sprays into the pipe from above, with a slight arch, and leave about 1/2 inch of slack in the flapper chain.",
        ],
      },
      {
        heading: "Why your toilet runs for a few seconds every 15 minutes (ghost flushing)",
        paragraphs: [
          "Short answer: a toilet that kicks on by itself every 15 to 30 minutes is doing what Korky calls 'ghost flushing.' Even though the fill valve is the part you hear, the valve is usually doing its job\u2014a worn flapper or flush-valve seal is letting water slowly seep from the tank into the bowl until the float drops far enough to trigger a short refill.",
          "If you do not have food coloring on hand for the dye test, Korky recommends a simple pencil-line tank test that confirms a slow flapper or seal leak without buying anything.",
        ],
        steps: [
          "Flush the toilet and let the tank refill completely.",
          "Mark the standing water level on the inside wall of the tank with a pencil.",
          "Turn the water supply valve behind the toilet clockwise to shut off the water, and wait at least 25 minutes.",
          "Check the line. If the water dropped below your pencil mark, leave the supply off for a couple of hours to see where it stops\u2014if it stops down at the flapper or flush-valve seal, replace that seal rather than the fill valve.",
        ],
      },
      {
        heading: "The one thing that should make you stop",
        paragraphs: [
          "All of this depends on the shut-off valve behind the toilet actually closing. Old angle stops seize, and a seized valve that you force can snap or start weeping in a way that will not stop.",
          "If the valve won't turn, or starts dripping once you've moved it, stop there and call someone. The alternative is finding your house main in a hurry.",
        ],
      },
      {
        heading: "The numbers behind a running toilet",
        paragraphs: [
          "EPA says household leaks can waste 180 gallons a week, that toilets are often the culprit, and that most toilet leaks come from old or worn-out flappers. EPA also says fixing easy household leaks can save about 10 percent on a water bill.",
          "The part is cheap. HomeGuide puts a flapper fix at about $12 to $30 if you do it yourself, and about $130 for a plumber to fit a new flapper and chain. HomeGuide says flappers usually last 4 to 5 years, less if you use harsh in-tank cleaners.",
        ],
      },
      {
        heading: "Running toilet symptoms at a glance",
        paragraphs: [
          "Match what you see to the likely part before you shop. The dye test above confirms it.",
          "Colour reaches the bowl, or the toilet refills by itself every so often: the flapper is leaking. EPA says an old or worn flapper can make a toilet flush on its own or silently leak thousands of gallons a year. HomeGuide puts a new flapper at $12 to $30 to do yourself, or about $130 for a plumber to fit a flapper and chain.",
          "Constant hiss with no colour in the bowl: the fill valve is not shutting off. Fill, shut-off and flush valve parts run $12 to $60 (HomeGuide), and a plumber's simple valve replacement $70 to $150.",
          "Water spilling into the overflow tube: the level is set too high. Lower the float; it costs nothing. If the valve will not hold a setting, replace it.",
          "Several parts worn at once on an old toilet: HomeGuide puts a complete tank rebuild (flush handle, flush valve, flapper, ballcock and tank bolts) at around $300 with a plumber, plus a minimum call-out of $50 to $200.",
          "Two EPA tips for the test and the fix: colour in the bowl after 10 minutes means a leak, and flush right after the test so the dye does not stain the tank. When you buy a flapper, bring the old one or a photo, check its width and whether it has a foam float, and plan to replace it at least every five years.",
          "Not sure a toilet is leaking at all? EPA suggests checking your water use in a cold month such as January or February: a family of four using more than 12,000 gallons a month probably has a serious leak somewhere.",
        ],
      },
      {
        "heading": "Clean or replace the fill valve? Fluidmaster's maintenance checklist",
        "paragraphs": [
          "Short answer: If the dye test shows the flapper is holding but the toilet still runs or keeps refilling, inspect the fill valve before replacing the whole tank assembly. Fluidmaster says mineral buildup on the outside of its fill valve can be cleaned, while a bleached, faded or rusty fill valve should be replaced.",
          "The checklist below comes from Fluidmaster's maintenance guide for its own fill valves. Check the instructions for your valve's model before taking it apart, and turn off the water supply to the toilet before removing parts."
        ],
        "table": {
          "head": [
            "What you find or maintain",
            "Fluidmaster guidance"
          ],
          "rows": [
            [
              "Bleached or faded discoloration on the fill valve",
              "Indicates age and wear that could affect function; replace the fill valve"
            ],
            [
              "Rust above the water line, or rust or discoloration on the top cap lever arm",
              "Replace the fill valve"
            ],
            [
              "Calcium or mineral buildup on the outside",
              "Clean with vinegar and an old toothbrush, wash with warm soapy water, then rinse with fresh water"
            ],
            [
              "Once a year, or the fill valve will not turn off",
              "Remove the cap assembly and check the valve body seat for debris; flush debris out twice, then clean and reinstall the seal and cap"
            ],
            [
              "Top cap assembly and master seal",
              "Replace every 5 years"
            ],
            [
              "Refill tube and refill clip",
              "Replace every 5 years"
            ],
            [
              "Water supply connector outside the tank",
              "Replace if worn or over 5 years old, and replace the supply line whenever the entire fill valve is replaced"
            ]
          ]
        },
        "links": [
          {
            "label": "Toilet tank not filling",
            "guideSlug": "toilet-tank-not-filling"
          },
          {
            "label": "What a running toilet costs",
            "guideSlug": "running-toilet-cost"
          },
          {
            "label": "When to replace vs. repair a toilet",
            "guideSlug": "when-to-replace-vs-repair"
          }
        ]
      },
    ],
    faqs: [
      {
        question: "How do I stop my toilet from running right now?",
        answer:
          "Take the tank lid off and lift the float arm or float cup up. If the water stops, the fill valve or water level is the problem. If you need it to stop completely, turn the shut-off valve behind the toilet clockwise until it closes.",
      },
      {
        question: "Why does my toilet keep running after I replaced the flapper?",
        answer:
          "The usual reasons: the new flapper is the wrong size (2-inch and 3-inch flush valves need different flappers), the chain is too short and holds it open, the flush valve seat under the flapper is scaled or pitted, or the water level is still above the overflow tube.",
      },
      {
        question: "Is it bad if my toilet keeps running?",
        answer:
          "It won't flood the house, but it wastes water constantly and usually gets worse. EPA says household leaks can waste 180 gallons a week and that worn flappers cause most toilet leaks. Fix it soon.",
      },
      {
        question: "Do I need a plumber for a running toilet?",
        answer:
          "Usually not. Flappers and fill valves are made to be replaced by homeowners in under half an hour. Call a plumber if the shut-off valve won't close or starts dripping, or if the tank is cracked.",
      },
      {
        question: "How much water does a running toilet waste?",
        answer:
          "It depends on how badly it is leaking. EPA says an old or worn flapper can silently leak thousands of gallons a year, that the average household's leaks add up to more than 9,300 gallons a year, and that 9 percent of homes have leaks wasting 50 gallons or more a day. HomeGuide estimates a minor leak in one toilet can cost about $1,000 a year in water charges, and that a toilet that is always running can double that. If your dye test showed colour in the bowl, it is leaking around the clock.",
      },
      {
        question: "Can I just replace the whole tank mechanism?",
        answer:
          "Yes, and it is often the sensible move on an older toilet. All-in-one repair kits replace the flapper, fill valve and overflow together for not much more than the individual parts, and they save you diagnosing it twice if a second component is close to failing.",
      },
      {
        question: "How much does it cost to fix a running toilet?",
        answer:
          "Usually very little if you do it yourself. HomeGuide puts a new flapper at about $12 to $30 and fill, shut-off and flush valve parts at $12 to $60. If you hire a plumber, HomeGuide lists about $130 to fit a new flapper and chain, $70 to $150 for a simple valve replacement, and around $300 to rebuild the whole tank, plus a minimum call-out charge of $50 to $200.",
      },
      {
        question: "How long does a toilet flapper last?",
        answer:
          "HomeGuide says a flapper should last 4 to 5 years, but harsh in-tank chemical cleaners can wear one out in under a year. If your toilet has started running and the flapper is that old, or feels stiff or warped, replace it rather than cleaning it.",
      },
      {
        question: "How do I know if it's the flapper or the fill valve?",
        answer:
          "Use the dye test. Put a few drops of food colouring in the tank and wait fifteen minutes without flushing. Colour in the bowl means water is leaking past the flapper. No colour, but the tank still hisses or refills, points to the fill valve. Water spilling into the overflow tube means the water level is set too high.",
      },
      {
        question: "How long should the dye test take?",
        answer:
          "EPA says to put a few drops of food colouring in the tank and check the bowl after 10 minutes; any colour means a leak. Waiting fifteen minutes, as in our steps, catches slower leaks too. Flush as soon as you are done so the dye does not stain the tank.",
      },
      {
        question: "How much does a running toilet add to my water bill?",
        answer:
          "HomeGuide estimates a minor leak in one toilet can cost about $1,000 a year in water charges, and a toilet that is always running can double that. EPA says fixing easy household leaks like worn flappers can save about 10 percent on a water bill.",
      },
      {
        question: "Why does my toilet run for a few seconds every so often?",
        answer:
          "That is called phantom flushing, and it is a slow flapper leak. The tank level drops gradually as water seeps past into the bowl, and when it drops far enough the fill valve kicks in to top it up. It is the same fix as a continuously running toilet: replace the flapper.",
      },
      {
        question: "How far below the overflow tube should the toilet tank water be?",
        answer:
          "About half an inch. Fluidmaster's instructions for its 400A fill valve recommend setting the water level 1/2 inch below the top of the overflow pipe, with the valve's C.L. mark at least 1 inch above the top of the pipe. Turning the adjustment screw 8 times moves the float about 1/2 inch, clockwise to raise and counterclockwise to lower.",
      },
      {
        question: "Can bleach tablets make a toilet keep running?",
        answer:
          "They can contribute. Fluidmaster warns that in-tank drop-in cleaners containing bleach or chlorine can damage tank components and may cause flooding, and HomeGuide says harsh in-tank cleaners can wear out a flapper in under a year. If your toilet started running after you began using tablets, check the flapper first.",
      },
      {
        question: "What is ghost flushing and why does my toilet refill on its own?",
        answer: "Ghost flushing is when a toilet briefly refills on its own without anyone touching the handle. Korky notes that while you hear the fill valve turn on, the usual culprit is a worn flapper or flush-valve seal slowly leaking tank water into the bowl until the float drops and triggers a refill.",
      },
      {
        question: "How can I test for a leaking toilet flapper without food coloring?",
        answer: "Use Korky's pencil-line test: flush and let the tank fill, mark the water level inside the tank with a pencil, shut off the water supply valve behind the toilet, and wait at least 25 minutes. If the water drops below the mark, the flapper or flush-valve seal is leaking.",
      },
      {
        "question": "How do I clean mineral buildup off a toilet fill valve?",
        "answer": "Fluidmaster says to clean calcium and mineral buildup on the outside of its fill valve with vinegar and an old toothbrush, then wash the valve with warm soapy water and rinse it with fresh water."
      },
      {
        "question": "How often should toilet fill valve parts be replaced?",
        "answer": "Fluidmaster recommends replacing the top cap assembly and master seal every 5 years and the refill tube and refill clip every 5 years. It also recommends replacing the water supply line whenever the entire fill valve is replaced."
      },
    ],
    sources: [
      { label: "US EPA WaterSense: Residential toilets", url: "https://www.epa.gov/watersense/residential-toilets" },
      { label: "US EPA WaterSense: Fix a Leak Week (checking for leaks; checked 2026-12-06)", url: "https://www.epa.gov/watersense/fix-leak-week" },
      { label: "HomeGuide: Toilet repair cost (written June 26, 2024; checked 2026-12-06)", url: "https://homeguide.com/costs/toilet-repair-cost" },
      { label: "Fluidmaster 400A fill valve installation instructions (water level 1/2 in below overflow pipe, C.L. mark 1 in above, 8 turns = 1/2 in, refill tube not down the overflow, valve cycling = tank losing water, debris and seal, no bleach/chlorine drop-ins, supply connector over 5 years; checked 2026-12-13)", url: "https://www.fluidmaster.com/wp-content/uploads/2016/12/400a_installation_instructions_english.pdf" },
      { label: "Fluidmaster 400A quick install guide (top of valve about 3 in above overflow pipe; water about 1/2 in below; checked 2026-12-13)", url: "https://www.fluidmaster.com/wp-content/uploads/2017/12/400A_Instructions_Booklet_FM91623_Grev4_ENGLISH_122017_HR.pdf" },
      { label: "Korky: How to Fix Toilet Flushing on Its Own (Ghost Flushing; checked 2026-12-18)", url: "https://www.korky.com/toilet-repair-help/how-to-stop-ghost-flushing" },
      { label: "Korky: How to Fix a Running Toilet (pencil-line tank leak test; checked 2026-12-18)", url: "https://www.korky.com/toilet-repair-help/running-toilet" },
      {"label": "Fluidmaster: How to easily maintain a Fluidmaster Fill Valve (checked 2026-12-27)", "url": "https://fluidmaster.com/toilet-problems/easily-maintain-fluidmaster-fill-valve/"},
    ],
  },
  {
    slug: "toilet-wont-flush",
    answer:
      "If the toilet isn't clogged but won't flush or flushes weakly, check the tank first: a loose handle or chain, a water level set too low, or a flapper closing early. Then check under the rim, where mineral scale blocks the rinse holes, and the siphon jet at the bottom of the bowl.",
    title: "Toilet won't flush properly",
    metaTitle: "Toilet Won't Flush But Isn't Clogged? Here's What to Check",
    excerpt:
      "When nothing is blocked but the flush is weak, the cause is usually in the tank or under the rim — and both are things you can check yourself.",
    readMinutes: 7,
    updated: "2026-12-09",
    body: [],
    sections: [
      {
        heading: "How a flush actually works",
        paragraphs: [
          "Understanding this makes the diagnosis obvious. A toilet does not push waste down with pressure. It drops a tankful of water into the bowl fast enough that the bowl overfills its own trap, which starts a siphon, and the siphon pulls everything out.",
          "That means a flush needs two things: enough water, and enough speed. Lose either and you get a lazy flush that leaves the bowl dirty and clogs at the slightest provocation — with nothing actually blocked.",
        ],
      },
      {
        heading: "Check one: does the tank fill all the way?",
        paragraphs: [
          "Take the lid off and watch a full cycle. The water should stop about an inch below the top of the overflow tube. If it stops well short of that, you simply do not have the volume for a proper flush.",
          "Raise the fill valve setting and test again. And if there is a brick or a bottle in the tank — a water-saving trick that was popular for decades — take it out. It saves a little per flush and causes double-flushing, which saves nothing and wastes more.",
        ],
      },
      {
        heading: "Check two: does the flapper stay open long enough?",
        paragraphs: [
          "Flush with the lid off and watch the flapper. It should swing fully open and stay up until most of the tank has emptied, then drop.",
          "If it slams shut early, the flush is cut off partway. Usually the chain has too much slack, so the flapper never lifts far enough to catch and hold. Adjust it to about half an inch of slack. If the flapper is old and waterlogged it can also sink too early, in which case replace it.",
        ],
      },
      {
        heading: "Check three: the rim jets",
        paragraphs: [
          "This is the one almost nobody checks, and in hard-water areas it is the most likely culprit on an older toilet. Water enters the bowl through small holes under the rim, and on most designs through one larger jet at the bottom front. In hard water these scale over with mineral deposits.",
          "The tank empties perfectly, but the water arrives too slowly and too gently to start the siphon. The tell is a flush that dribbles around the bowl rather than swirling hard, and a ring of the bowl that never quite gets clean.",
        ],
        steps: [
          "Hold a small mirror under the rim and look at the holes. Chalky white crust is your answer.",
          "Shut off the water and flush to empty the bowl.",
          "Pour white vinegar down the overflow tube in the tank — it distributes around the rim channel rather than running straight out.",
          "Leave it an hour, then clear each hole gently with a bent piece of stiff wire or a small Allen key.",
          "Turn the water back on and flush several times to clear the debris.",
        ],
      },
      {
        heading: "What the parts makers say: deep-cleaning the rim and the siphon jet",
        paragraphs: [
          "Fluidmaster, which makes replacement flappers and fill valves, says calcium, lime and rust particles commonly build up in the rim feed holes and jet hole of older toilets and are a common cause of a lazy or incomplete flush. Kohler adds a second cause on new toilets: small pieces of the porcelain can shake loose during shipping and settle in the rim holes.",
          "Both makers send the cleaner in through the flush valve opening, the hole under the flapper, rather than pouring it into the bowl, so it runs through the channel that feeds the rim and jet.",
        ],
        steps: [
          "Turn off the water supply valve and hold the flapper open so most of the tank water drains out (Fluidmaster).",
          "Optional, from Kohler: block the rim holes with wet paper towel held in place with plumber's putty so the cleaner stays in the rim channel.",
          "Hold the flapper open and pour 1 to 2 cups of a lime-dissolving toilet bowl cleaner down the flush valve opening. Wipe up any that spills into the tank right away (Fluidmaster).",
          "Let it sit unused for several hours or overnight (Fluidmaster); Kohler says 8 to 24 hours for hard-water deposits.",
          "Work a wire hanger, paper clip or finishing nail in and out of each rim hole to break up what's left.",
          "For the jet at the bottom of the bowl, bend a small hook in the end of the hanger, push it up into the jet hole and fish out any trapped paper or waste (Fluidmaster).",
          "Turn the water back on and flush several times to clear the cleaner and loosened deposits.",
        ],
      },
      {
        heading: "Adjustable flappers: find the lowest setting that still clears the bowl",
        paragraphs: [
          "Fluidmaster explains why modern flappers drop so fast: toilets made from 1994 on are designed to flush with less water, so their flappers close sooner, while toilets from 1984 and earlier were built to use the whole tank. Fluidmaster says a toilet that uses 5 gallons per flush or more needs a non-adjustable flapper; on a 3.5 or 1.6 gallon toilet, check whether the flapper has an adjustable setting.",
          "On an adjustable flapper such as Fluidmaster's 502, the number in front of the chain is the setting. Higher numbers hold the flapper open longer and send more water into the bowl. To set it, drop 2 or 3 squares of toilet paper in the bowl and flush. If the bowl clears, turn it down one number and try again; when the bowl fails to clear, go back up one setting. That is the most water-efficient flush that still works.",
          "Fluidmaster also says the chain should have about half an inch of slack from the lever to the top of the flapper, and that tank water more than an inch below the top of the overflow pipe may not be enough for a good flush.",
        ],
      },
      {
        heading: "Weak flush, or not flushing all the way",
        paragraphs: [
          "A toilet that flushes but leaves waste behind, or needs two flushes, almost always has one of these problems. Work through them in order; the first three take a minute each.",
        ],
        steps: [
          "Tank water too low: the water should come up to the fill line marked inside the tank, usually about an inch below the top of the overflow tube. Raise it with the adjustment screw or clip on the fill valve.",
          "Flapper closing too early: if the chain has a lot of slack, or the flapper has an adjustable dial, the tank may only half-empty. Give the chain about half an inch of slack and set any dial to its fullest setting.",
          "Clogged rim jets: hard water leaves scale in the small holes under the rim and in the siphon jet at the bottom of the bowl. Use a mirror to look under the rim; if the holes are crusted, scrub them and poke them clear with a small wire or Allen key.",
          "A partial clog in the trap: if the bowl fills higher than normal then drains slowly, something is partly blocking the trap. Use a flange plunger or closet auger.",
          "A blocked vent: gurgling plus a weak flush with no clog found often means the roof vent is blocked. That's a job for a plumber.",
        ],
      },
      {
        heading: "When it is the toilet itself",
        paragraphs: [
          "If the tank fills correctly, the flapper behaves, and the jets are clear, and the flush is still weak, you may simply have a toilet that never flushed well. The first generation of low-flow toilets from the mid-nineties dropped the water volume without redesigning the bowl, and many of them are genuinely poor performers.",
          "No amount of adjustment fixes a bad design. If you are servicing the same toilet repeatedly and it clogs constantly, replacing it usually costs less over a couple of years than continuing to work around it.",
        ],
      },
      {
        heading: "Why older toilets flush weakly",
        paragraphs: [
          "EPA says the early low-flow toilets of the 1990s were sometimes linked to performance problems such as needing a double flush. Today's WaterSense-labeled toilets use 1.28 gallons per flush or less and are independently tested to clear waste from the bowl.",
          "If you've worked through the checks above and the toilet still flushes badly, HomeGuide puts typical toilet repair at $130 to $300 for parts and labor. On an old, weak-flushing toilet, replacing it can be the better spend.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does my toilet flush slowly but not clog?",
        answer:
          "Nearly always a water delivery problem rather than a blockage. Either the tank is not filling high enough, the flapper is closing before the tank empties, or mineral scale under the rim is slowing the water entering the bowl. All three are checkable in a few minutes with the tank lid off and a mirror.",
      },
      {
        question: "Why do I have to hold the handle down to flush?",
        answer:
          "The chain between the handle arm and the flapper has too much slack, so the flapper only lifts while you hold it. Shorten the chain to about half an inch of slack. If the handle itself spins loosely, tighten the nut inside the tank — on most toilets it is reverse-threaded, so it tightens counter-clockwise.",
      },
      {
        question: "Why won't my toilet flush when I push the handle?",
        answer:
          "If the handle moves but nothing happens, lift the tank lid: the chain has usually come off the handle arm or the flapper, or the handle arm has snapped. If the tank is empty or only part full, check that the shutoff valve behind the toilet is fully open and that the fill valve refills the tank after a flush.",
      },
      {
        question: "How do I make my toilet flush stronger?",
        answer:
          "Set the tank water to the fill line, about an inch below the top of the overflow tube, give the flapper chain about half an inch of slack, remove any brick or bottle from the tank, and clear mineral scale from the rim holes and siphon jet. If the bowl still drains slowly, plunge or auger for a partial clog in the trap.",
      },
      {
        question: "Is a weak flush a sign of a sewer problem?",
        answer:
          "Usually not on its own — a weak flush with everything else in the house draining normally points at the toilet. But if the bowl also drains slowly, or a nearby tub or sink gurgles when you flush, that combination suggests a partial blockage or venting problem further down the line and is worth having looked at.",
      },
      {
        question: "How much does it cost to fix a toilet that won't flush?",
        answer:
          "Often nothing: adjusting the chain, the tank water level or the flapper, and clearing scale from the rim holes, are free fixes you can do yourself. If you call a plumber, HomeGuide puts toilet repair at $130 to $300 on average for parts and labor. If the same toilet needs repairs again and again, HomeGuide says replacing it may be more cost-effective; a new toilet installed runs about $350 to $800.",
      },
      {
        question: "Should I replace an old toilet that flushes weakly?",
        answer:
          "Often, if it is a 1990s low-flow model that has always flushed badly. EPA says those early low-flow toilets were sometimes linked to problems like needing a double flush. WaterSense labeled toilets use 1.28 gallons per flush or less, 20 percent less than the federal standard of 1.6, and are independently certified for flush performance. HomeGuide says most toilets last 10 to 20 years.",
      },
      {
        question: "Will a pressure-assisted toilet flush stronger?",
        answer:
          "Yes. HomeGuide says a pressure-assisted (power flush) toilet uses a pump concealed in the tank to create a more powerful flush, which helps prevent clogs and keeps the bowl cleaner. HomeGuide puts one at $350 to $1,500 before labor, or about $500 to $2,000 installed. The tradeoff: they are louder than standard toilets and can cost more to repair.",
      },
      {
        question: "What setting should an adjustable toilet flapper be on?",
        answer:
          "The lowest one that still clears the bowl. Fluidmaster's method: drop 2 or 3 squares of toilet paper in the bowl and flush, turn the dial down one number each time the bowl clears, and when it fails, set it one number higher. Higher numbers keep the flapper open longer for a stronger flush.",
      },
      {
        question: "How do I clean toilet rim holes clogged with lime?",
        answer:
          "Shut off the water, drain the tank, and pour 1 to 2 cups of a lime-dissolving bowl cleaner down the flush valve opening under the flapper, not into the bowl (Fluidmaster). Let it sit several hours or overnight; Kohler says 8 to 24 hours and suggests blocking the rim holes with wet paper towel and plumber's putty. Then clear each hole with a wire or paper clip and flush several times.",
      },
    ],
    sources: [
      { label: "US EPA WaterSense: Residential toilets (1.28 gpf or less, 20% below the 1.6 gpf standard, 1990s low-flow double-flush issues; page last updated May 29, 2026, checked 2026-11-25)", url: "https://www.epa.gov/watersense/residential-toilets" },
      { label: "HomeGuide: Toilet installation and repair costs (repair $130-$300, installed $350-$800, pressure-assisted $350-$1,500 before labor, toilets last 10-20 years; checked 2026-11-25)", url: "https://homeguide.com/costs/toilet-installation-cost" },
      { label: "Fluidmaster: How to fix a weak or incomplete toilet flush (rim and jet cleaning through the flush valve, 1-2 cups of cleaner, overnight soak, jet hook, water level within 1 inch of the overflow, 1/2 inch chain slack, flapper type by gallons per flush, 502 dial setting test; checked 2026-12-09)", url: "https://fluidmaster.com/toilet-problems/weak-toilet-flush/" },
      { label: "Fluidmaster: 502 adjustable flapper FAQs (1994-and-later toilets close the flapper sooner, 1/2 inch chain slack, holding the handle down; checked 2026-12-09)", url: "https://fluidmaster.com/products/toilet/flapper/fix-weak-toilet-flush-502-fluidmaster-2-flapper/" },
      { label: "Kohler Assist: Poor toilet rim wash (porcelain debris from shipping and hard water deposits, clear holes with a paper clip or finishing nail, block holes with wet paper towel and putty, 8-24 hour soak; checked 2026-12-09)", url: "https://assist.kohler.com/en/toilets-and-seats/Poor-toilet-rim-wash" },
    ],
  },
  {
    slug: "toilet-leaking-at-base",
    answer:
      "A toilet leaking at the base usually has a failed wax ring, loose closet bolts, or water dripping from the supply line or tank; it can also be condensation or a cracked bowl. Dry everything, lay paper towel around the base, and see where it gets wet first before you fix anything.",
    title: "Water around the base of the toilet",
    metaTitle: "Toilet Leaking at the Base? Find the Source Before You Fix It",
    excerpt:
      "Find out why your toilet is leaking at the base, how to fix each cause, and what repairs cost, from a new wax ring to a flange or floor repair.",
    readMinutes: 7,
    updated: "2026-12-29",
    body: [],
    sections: [
      {
        heading: "Find the source before you buy anything",
        paragraphs: [
          "Water on the floor around a toilet has four common causes, and they need four different fixes ranging from free to a full replacement. Guessing wastes an afternoon, so spend ten minutes identifying it properly.",
          "Dry the floor and the whole toilet completely. Lay dry paper towel all the way around the base and behind it, under the supply line. Then flush once and wait a few minutes. Where the paper wets first is your answer.",
        ],
      },
      {
        heading: "Toilet leaking at the base: causes, fixes and repair costs",
        paragraphs: [
          "Short answer: Angi lists leaky toilet repairs at $100 to $600 (updated July 20, 2026). What you pay depends on where the water starts. Use the table to match what you see to the likely fix, then ask the plumber to quote the seal, the flange and any floor repair separately.",
          "Sources: Angi toilet repair costs (updated July 20, 2026), HomeGuide toilet repair costs (written June 26, 2024), Kohler and American Standard, all checked December 29, 2026. HomeGuide's figures are older, so use them as a reference and get a current written quote.",
        ],
        table: {
          head: ["What you see", "Likely cause", "Fix", "Published cost"],
          rows: [
            [
              "Water under the base after a flush",
              "Failed wax ring",
              "Remove the toilet and install a new seal",
              "HomeGuide: about $230 for a plumber to replace the wax ring. Angi: $50-$200 for wax ring replacement",
            ],
            [
              "Toilet keeps rocking or leaks again after a new seal",
              "Damaged or unlevel flange",
              "Repair or replace the flange before reinstalling the toilet",
              "HomeGuide: $85-$350 for a plumber; $10-$50 for a flange kit, wax ring and spacers to do it yourself",
            ],
            [
              "Water appears without flushing; outside of tank is damp",
              "Condensation, which Kohler warns can hide a real leak",
              "Rule out an actual leak, then improve bathroom ventilation or control humidity",
              "No seal repair needed if condensation is the only cause",
            ],
            [
              "Toilet is clogged and water is on the floor",
              "Clog, possibly with a separate seal leak",
              "Stop flushing and clear the clog; then dry the floor and test again",
              "Angi: $85-$600 for a clogged toilet. HomeGuide: $100-$275 for a plumber to unclog a toilet",
            ],
            [
              "Cracked bowl or tank",
              "Cracked ceramic, which Angi says cannot be repaired",
              "Replace the toilet or damaged part",
              "HomeGuide: $350-$800 total to replace a toilet, including the fixture",
            ],
            [
              "Water reached the floor under the toilet and damaged tile",
              "Long-running or heavy leak",
              "Fix the leak, then replace damaged flooring",
              "Angi: $9-$20 per square foot to remove and replace damaged tiles",
            ],
          ],
        },
        links: [
          {
            label: "Toilet leaking from the tank",
            guideSlug: "toilet-leaking-from-tank",
          },
          {
            label: "How to unclog a toilet",
            guideSlug: "how-to-unclog-a-toilet",
          },
          {
            label: "Toilet installation cost",
            guideSlug: "toilet-installation-cost",
          },
        ],
      },
      {
        heading: "Wet only after a flush, appearing under the base: the wax seal",
        paragraphs: [
          "The toilet sits on a wax ring that seals it to the drain flange in the floor. When that ring fails, each flush pushes a little water out under the base. The tell is that it is dry between flushes and wet shortly after one.",
          "This is the serious one, not because the repair is hard but because of where the water goes. Most of it does not appear on your floor — it goes into the subfloor, and rotted subfloor and joists cost many times what the repair does. If the floor near the toilet feels soft or springy, mention that when you call, because the scope is now bigger than a seal.",
          "It is a competent DIY job: shut off water, drain, disconnect, unbolt, lift, scrape, new ring, reset. But a wax ring that is seated slightly wrong leaks invisibly for months and you will not know until the damage is done. Most people should hand this one over, and should ask whoever does it to inspect the flange while the toilet is off.",
        ],
      },
      {
        heading: "Wet behind the toilet, all the time: the supply line",
        paragraphs: [
          "If the paper towel behind the toilet wets first, and it happens regardless of flushing, the leak is in the supply — either the braided hose, one of its two connections, or the shut-off valve on the wall.",
          "This is the friendliest outcome on the list. Dry it, run a finger along the hose and both connections to find the exact point, and snug the connection gently — hand tight plus about a quarter turn. Do not crank it; the plastic nut on the tank side cracks easily. If the hose itself is weeping rather than the joint, replace it. A braided stainless line costs about ten dollars, and a burst one floods a house, so it is worth changing an old one on principle.",
        ],
      },
      {
        heading: "Wet between tank and bowl",
        paragraphs: [
          "Water appearing at the join where the tank meets the bowl runs down the back and pools at the base, which makes it look like a base leak. The cause is either loose tank bolts or a flattened tank-to-bowl gasket.",
          "Shut off the supply, flush, sponge the tank dry, and snug the bolts from inside the tank — alternating sides a little at a time so it seats evenly, and stopping well short of hard. Porcelain does not forgive over-tightening. If even tightening does not stop it, the gasket needs replacing, which means lifting the tank off the bowl and is a reasonable point to call someone.",
        ],
      },
      {
        heading: "Condensation, which is not a leak at all",
        paragraphs: [
          "In humid weather, cold water in the tank chills the porcelain below the dew point and the outside of the tank sweats. The drips run down and puddle at the base, looking exactly like a leak.",
          "The test is simple: if the outside of the tank is uniformly damp and cold to the touch, and the puddle is worst in summer or after several flushes in a row, it is condensation. An insulating tank liner or a mixing valve solves it. Nothing is broken.",
        ],
      },
      {
        heading: "If the toilet rocks",
        paragraphs: [
          "A toilet should not move at all when you sit on it or push it side to side. Rocking means the flange it bolts to has broken, corroded, or pulled out of the floor.",
          "Do not fix a rocking toilet with shims alone. Shims stop the wobble you can feel while the flange keeps deteriorating underneath, and each rock works the wax seal a little looser — so a rocking toilet reliably becomes a leaking toilet. Check whether the closet bolts at the base are simply loose first, but if the movement is coming from the flange, that needs proper repair.",
        ],
      },
      {
        heading: "Picking the right seal when the toilet goes back down",
        paragraphs: [
          "Short answer: match the seal to where the flange sits. Danco's wax ring sizing guide says a standard-thickness ring is usually right when the flange is level with the finished floor, and an extra-thick ring when it sits below floor level, which is common after new tile goes down over the old floor. Most toilets take a 3-inch or 4-inch ring; measure the drain opening on the bottom of the toilet to check.",
          "Fluidmaster's instructions for its 7530 toilet seal kit sort flanges three ways: above the floor, even with or up to 1/4 inch below, and more than 1/4 inch below. For a flange sitting more than 1/2 inch below the floor, Fluidmaster says a flange extender is required, so a thicker seal alone is not the fix.",
          "Never reuse wax. Danco says traditional wax rings are one-time use and must be replaced whenever the toilet comes up. A wax-free seal may be reusable if it is still in good condition, and Danco suggests wax-free on heated floors, because heat can soften wax over time.",
        ],
        steps: [
          "Warm the ring first: Fluidmaster's instructions for its extra-thick 7513 ring (which it says carries 40% more wax for tall flooring) say the wax should be at least 70\u00b0F so it flows.",
          "Press the ring onto the horn outlet on the bottom of the bowl, set the bowl in place, and use your body weight to compress the ring.",
          "Twist the bowl slightly to spread the wax, and make sure the toilet sits level before you tighten anything (Danco). Don't lift or reposition it once the wax is compressed.",
          "Tighten the flange bolts carefully, alternating sides, so you don't crack the bowl. Then turn the water on and check the base for leaks.",
        ],
      },
      {
        heading: "Will insurance cover water damage from a leaking toilet base?",
        paragraphs: [
          "Short answer: often not, if the leak has been going on for a while. Home insurance is built for sudden, accidental water damage, and a wax ring that has been seeping under the toilet for weeks is the textbook gradual leak that most policies exclude. A supply line that bursts and floods the bathroom is the kind of event that is usually covered, if you report it quickly.",
          "Washington State's Office of the Insurance Commissioner, a state regulator, explains the split in plain terms: policies often cover sudden, accidental water damage, such as a water supply line bursting beneath a sink, but most don't cover gradual leaks that have continued for long, even if you had no way of knowing they started. Its examples include a leaky pipe under the floor and damage that develops over more than a couple of days; insurers treat those as maintenance problems. It adds that insurance won't cover water damage if you delay repairs, and that mold coverage is usually limited to mold from a covered loss.",
          "The Insurance Information Institute lists accidental discharge or overflow of water from within a plumbing system or household appliance among the perils standard homeowners policies cover, and says standard policies do not cover gradual wear and tear or mold, with insurers increasingly denying claims over neglected maintenance. Policies differ, so your own policy wording decides; the practical lesson is to fix a base leak the week you find it.",
        ],
        steps: [
          "Stop the water first: turn off the shut-off valve behind the toilet and stop using it.",
          "Photograph the floor, the base and any stain on the ceiling below before anything is cleaned up or removed.",
          "If water poured out suddenly (a burst supply line or an overflow), call your insurer promptly and follow its instructions for repairs; if it is a slow seep from the wax ring, budget for the repair yourself and get it fixed quickly so the damage stops growing.",
        ],
      },
      {
        heading: "Just installed a toilet and it leaks at the base when flushed? American Standard's three causes",
        paragraphs: [
          "Short answer: if a newly installed toilet leaks around the base when you flush, American Standard says the most common cause is a toilet flange that is not level at the floor, which keeps the toilet from sealing properly. The other two causes it lists are a wax ring that did not make a proper seal, and a possible hairline fracture in the ceramic bowl.",
          "For a flange problem, American Standard says to uninstall the bowl and inspect the flange; if the flange is damaged, it needs to be replaced or repaired before the toilet is reinstalled. For a wax ring that did not seal, it says to uninstall the toilet and install a new wax ring, pressing it firmly against the bottom of the bowl, then seat the bowl down onto the floor against the flange and apply even pressure, in a slight rocking motion, until the toilet is seated level against the floor. A hairline fracture in the bowl cannot be repaired, so the toilet has to be removed and replaced.",
          "That last cause is easy to miss, because a cracked bowl can leak like a failed seal. Before you buy another wax ring, dry the bowl and look closely around the base and the trap for a thin crack. If the toilet rocks when you push it, see the rocking section above, because movement loosens the seal.",
        ],
        table: {
          head: ["American Standard cause", "What American Standard says to do"],
          rows: [
            ["Flange not level at the floor (most common)", "Uninstall the bowl and inspect the flange. If it is damaged, replace or repair it before reinstalling the toilet."],
            ["Wax ring did not make a proper seal", "Uninstall the toilet and install a new wax ring, pressed firmly against the bottom of the bowl."],
            ["Seating the toilet", "Seat the bowl down onto the floor against the flange, applying even pressure in a slight rocking motion until it is seated level against the floor."],
            ["Hairline fracture in the ceramic bowl", "Cannot be repaired; the toilet must be removed and replaced."],
          ],
        },
        links: [
          { label: "Toilet leaking from the tank", guideSlug: "toilet-leaking-from-tank" },
          { label: "When to replace vs. repair a toilet", guideSlug: "when-to-replace-vs-repair" },
        ],
      },
      {
        heading: "What fixing the seal costs",
        paragraphs: [
          "Water at the base usually means the wax ring under the toilet has failed. HomeGuide puts the cost to have a plumber pull the toilet, replace the wax ring and reseat it at around $230. Doing it yourself, a flange kit, wax ring and spacers run about $10 to $50.",
          "HomeGuide says a wax ring should last 20 to 30 years, and lists sewer smell, water stains on the ceiling below, and a toilet that wobbles as signs it has cracked. Don't wait on a leak at the base: water that sits under the toilet can rot the subfloor.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does my toilet leak at the base only when I flush?",
        answer:
          "Water that shows up under the base shortly after a flush, while the floor stays dry between flushes, almost always means the wax ring under the toilet has failed. Each flush pushes a little water past the broken seal. Stop using that toilet until the seal is replaced, because most of the water goes into the subfloor where you can't see it.",
      },
      {
        question: "How much does it cost to fix a toilet leaking at the base?",
        answer:
          "If it is the wax seal, HomeGuide puts a plumber pulling the toilet, replacing the wax ring and resetting it at around $230. Doing it yourself, a flange kit, wax ring and spacers run about $10 to $50. A leaking supply line is cheaper still: a braided stainless line costs about ten dollars. Costs go up if the flange is broken or the subfloor has rotted.",
      },
      {
        question: "Can I just caulk around the base to stop the leak?",
        answer:
          "Caulking the base is normal practice, but it is not a repair for a failed seal — it stops mop water getting underneath and holds the toilet steady. Caulking over an active wax-ring leak traps the water under the toilet where you cannot see it, which is worse than the visible puddle. Fix the seal, then caulk, and leave a gap at the back so any future leak still shows itself.",
      },
      {
        question: "How urgent is a leaking toilet base?",
        answer:
          "More urgent than it looks. The visible water is a fraction of what is escaping; the rest goes into the subfloor. Stop using that toilet until it is fixed. If the floor around it already feels soft, the damage has started and it should be looked at within days rather than weeks.",
      },
      {
        question: "How long does a wax ring last?",
        answer:
          "Typically decades if the toilet is stable and never moves. They fail early when a toilet rocks, when it has been reset without replacing the ring, or when the flange sits too low relative to a floor that has had tile added on top of it.",
      },
      {
        question: "How much does it cost to replace a toilet flange?",
        answer:
          "HomeGuide puts a toilet flange replacement at $85 to $350 on average with a plumber. Doing it yourself, a flange kit, wax ring and spacers run about $10 to $50. The flange is the pipe fitting that bolts the toilet to the floor and connects it to the drain, so a toilet that rocks or leaks again after a new wax ring is the usual reason to check it.",
      },
      {
        question: "How much does a plumber charge to reseat a toilet?",
        answer:
          "HomeGuide says a plumber charges about $200 to reseat a toilet, and that price includes a new wax ring, bolts and a supply line. A plain wax ring replacement, which means pulling the toilet, replacing the ring and setting it back down, is around $230 in the same guide. If a plumber also finds a damaged flange, that is a separate $85 to $350.",
      },
      {
        question: "What does it cost to fix a leaking toilet tank?",
        answer:
          "HomeGuide says a leaking tank can often be repaired or replaced without buying a new toilet, for up to about $300, and that a complete rebuild of the tank parts (handle, flush valve, flapper, ballcock (fill valve) and tank bolts) is around $300. The simplest fix, a new flapper, is about $12 to $30, and a plumber service call is $50 to $200 plus parts. If the water is coming from between the tank and bowl, see the tank bolt and gasket section above.",
      },
      {
        question: "Can I reuse a toilet wax ring?",
        answer:
          "No. Danco says traditional wax rings are designed for one-time use and should be replaced every time the toilet is removed, because a compressed ring will not reseal. A wax-free seal may be reusable if it is still in good condition. A new ring is cheap next to a slow leak into the subfloor.",
      },
      {
        question: "What wax ring do I need after installing new tile?",
        answer:
          "New tile raises the floor, so the flange often ends up below the finished surface. Danco says a flange below floor level usually needs an extra-thick wax ring, and Fluidmaster's seal kit instructions treat more than 1/4 inch below the floor as its own case and say a flange more than 1/2 inch below needs a flange extender. Measure the gap before you buy.",
      },
      {
        question: "Does homeowners insurance cover a toilet leaking at the base?",
        answer:
          "Usually not if it is a slow leak. Washington State's insurance regulator says most homeowners policies don't cover gradual leaks that have continued for long, even if you didn't know they started, and treats damage that develops over more than a couple of days as a maintenance problem. A failing wax ring that seeps a little with every flush fits that description. Read your own policy, and fix the seal promptly so the damage doesn't keep growing.",
      },
      {
        question: "Is a burst toilet supply line covered by insurance?",
        answer:
          "Often, yes. A supply line that suddenly bursts is the kind of sudden, accidental water damage home insurance is meant for; Washington State's insurance regulator gives a burst supply line under a sink as an example, and the Insurance Information Institute lists accidental discharge of water from a plumbing system as a covered peril. Report it to your insurer quickly and follow its repair instructions. Replacing an old rubber hose with a braided stainless line ahead of time is cheap insurance of its own.",
      },
      {
        question: "Why is my newly installed toilet leaking around the base when I flush?",
        answer:
          "American Standard says the most common cause is a toilet flange that is not level at the floor, so the toilet cannot seal properly. It also lists a wax ring that did not make a proper seal, and a possible hairline fracture in the ceramic bowl. Pull the toilet, inspect the flange and bowl, and reseat it on a new wax ring.",
      },
      {
        question: "Can a cracked toilet bowl cause a leak at the base?",
        answer:
          "Yes. American Standard lists a possible hairline fracture in the ceramic bowl as one cause of leaking around the base of a toilet, and says this cannot be repaired: the toilet has to be removed and replaced. Check the bowl for a thin crack before replacing the wax ring again.",
      },
      {
        question: "Why is my toilet leaking at the base without flushing?",
        answer: "If water collects when nobody has flushed, check for condensation and for drips from the tank or supply line, and also check the bowl for cracks. Kohler says condensation forms when humid air meets a cold tank, in winter as well as summer, and warns that condensation can hide a real leak. Dry everything and watch where the water returns before replacing the wax ring.",
      },
      {
        question: "What should I do if my toilet is clogged and leaking at the base?",
        answer: "Stop flushing so the bowl doesn't overflow, then clear the clog. Dry the floor and flush once to see whether water still comes out under the base; if it does, check the wax ring and flange. Angi lists $85-$600 to repair a clogged toilet (July 2026), and HomeGuide lists $100-$275 for a plumber to unclog one (2024).",
      },
      {
        question: "Can a toilet leaking at the base leak into the basement or ceiling below?",
        answer: "Yes. HomeGuide notes that water stains on the ceiling below a toilet are a sign the wax seal may need replacement. Angi says a broken flange lets the toilet rock, which can break the wax seal and allow water to leak into the subfloor, the bathroom floor and the ceiling below. Stop using the toilet, dry the floor and have the seal, flange and flooring checked.",
      },
    ],
    sources: [
      { label: "HomeGuide: Toilet repair cost (2024; wax ring, flange, reseat, tank and flapper prices; checked 2026-11-29)", url: "https://homeguide.com/costs/toilet-repair-cost" },
      { label: "Danco: How to choose the right toilet wax ring size (standard vs extra-thick by flange height, 3- or 4-inch rings, one-time use, wax-free for heated floors, set level before tightening; checked 2026-12-12)", url: "https://www.danco.com/news/determine-wax-ring-size-toilet/" },
      { label: "Fluidmaster 7530 toilet seal kit instructions (flange above, even with or up to 1/4 in below, more than 1/4 in below; flange extender required beyond 1/2 in; checked 2026-12-12)", url: "https://www.fluidmaster.com/wp-content/uploads/2020/08/7-1338_Grev3_7530_Instr_060319_web.pdf" },
      { label: "Fluidmaster 7513 extra-thick wax ring: instruction sheet (wax at least 70°F, compress with body weight, twist slightly, tighten bolts carefully) and product page (40% more wax for tall flooring; checked 2026-12-12)", url: "https://www.fluidmaster.com/wp-content/uploads/2016/12/7513_installation_instructions_english.pdf" },
      { label: "Washington State Office of the Insurance Commissioner: Leaks, water damage, and mold (sudden and accidental vs gradual leaks, burst supply line example, damage over more than a couple of days treated as maintenance, delayed repairs, limited mold coverage; checked 2026-12-17)", url: "https://www.insurance.wa.gov/insurance-resources/home-insurance/how-home-insurance-works/leaks-water-damage-and-mold" },
      { label: "Insurance Information Institute: Which disasters are covered by homeowners insurance? (accidental discharge or overflow of water from plumbing or a household appliance is a covered peril; gradual wear and tear and mold excluded; checked 2026-12-17)", url: "https://www-legacy.iii.org/article/which-disasters-are-covered-by-homeowners-insurance" },
      { label: "American Standard Knowledge Base: How do I fix my toilet I just installed and is leaking around the base when I flush? (flange not level at the floor is most common; inspect and repair or replace a damaged flange; new wax ring pressed firmly to the bowl, seat with even pressure; hairline fracture in the bowl cannot be repaired; checked 2026-12-22)", url: "https://faq.americanstandard-us.com/article/14" },
      { label: "Angi: How much do toilet repairs cost? (updated July 20, 2026; checked 2026-12-29)", url: "https://www.angi.com/articles/how-much-should-toilet-repairs-cost.htm" },
      { label: "KOHLER: Condensation on the outside of a toilet tank (checked 2026-12-29)", url: "https://www.kohler.com/en/support/help-and-faq/condensation-on-the-outside-of-a-toilet-tank" },
    ],
  },
  {
    slug: "sewer-backup-vs-clog",
    metaTitle: "Main Sewer Line Clog or Just a Toilet Clog? How to Tell",
    answer:
      "A toilet clog affects one toilet; other drains work. A main sewer line clog shows up in several places: the tub or shower fills when you flush, floor drains gurgle, or the lowest drain in the house backs up first. If more than one fixture is affected, stop using water and call a plumber.",
    title: "Toilet clog or sewer backup?",
    excerpt:
      "Knowing the difference tells you whether to grab the plunger or stop using water and call a plumber, before wastewater spreads.",
    readMinutes: 8,
    updated: "2026-12-26",
    body: [],
    sections: [
      {
        heading: "The one question that tells you which it is",
        paragraphs: [
          "Is it only this toilet? Every drain in your house feeds into one main line that runs out to the city sewer or your septic tank. A clog in the toilet itself affects just that toilet. A clog in the main line affects everything upstream of it, and water from one fixture starts coming up through another.",
          "So before you plunge, run the bathroom sink for ten seconds and watch the toilet and the tub. Then check the lowest drain in the house, such as a basement floor drain, shower or laundry standpipe. If they're all fine, you have a toilet clog. If water appears where it shouldn't, stop.",
        ],
      },
      {
        heading: "Signs of a main sewer line clog",
        paragraphs: [
          "The tub or shower fills or gurgles when you flush the toilet. Several drains are slow at the same time. A basement floor drain or the lowest shower backs up first, because water finds the lowest opening. Sewage smell from drains. Water bubbling up from the cleanout pipe in the yard or basement. The washing machine draining causes the toilet to rise.",
          "Any one of these, together with a clogged toilet, points to the main line rather than the toilet.",
        ],
      },
      {
        heading: "What to do right now",
        paragraphs: [],
        steps: [
          "Stop using water everywhere in the house: no flushing, showers, dishwasher or laundry. Every gallon you send down has nowhere to go but up the lowest drain.",
          "Don't plunge hard. Plunging a toilet against a main-line clog can push sewage out of the tub or floor drain instead.",
          "Keep people and pets away from any backed-up water. Sewage carries bacteria, and you shouldn't clean it up barehanded.",
          "Find your cleanout, a capped pipe (often 3 to 4 inches wide) in the yard near the house, in a basement or crawlspace, or on an outside wall. A plumber will want to know where it is. Don't open it yourself if it's under pressure; it can spray.",
          "Call a plumber. A main-line clog needs a powered drain machine through the cleanout, which isn't a homeowner tool.",
          "Take photos if water has reached floors or walls. You'll want them if you make an insurance claim.",
        ],
      },
      {
        heading: "What causes main line clogs",
        paragraphs: [
          "Tree roots are the classic cause in older neighborhoods. They find tiny gaps in older clay or cast-iron joints, grow into the pipe and catch everything that passes. Grease poured down the kitchen sink cools and coats the pipe until it closes. Wipes, even \"flushable\" ones, snag on roots and joints and build up. Settled or broken pipe can create a low spot (called a belly) where waste collects, or a section can collapse entirely.",
          "Sometimes the problem is the city's main, not yours. If neighbors are having the same problem at the same time, call your city or sewer district too.",
        ],
      },
      {
        heading: "Whose problem is it: yours or the city's?",
        paragraphs: [
          "In most places, the homeowner is responsible for the sewer lateral, the pipe from the house to where it joins the public main, and the city is responsible for the main itself. The exact dividing line varies by city and sometimes by property line, so check with your city or sewer district. If the plumber finds the blockage is in the public main, the city usually handles it.",
        ],
      },
      {
        heading: "What clearing a main line costs",
        paragraphs: [
          "National guides put emergency sewer line work at $500-$3,800, depending on whether it's a simple obstruction cleared with a snake or a broken line that needs partial replacement (HomeGuide). Angi lists main sewer line clog repair at $1,325-$5,000. The spread is wide because a root clog cleared through a cleanout and a collapsed pipe that has to be dug up are very different jobs.",
          "If it keeps happening, ask for a camera inspection. It shows whether you have roots, grease, a belly or a break, so you're paying to fix the cause rather than clearing the same clog every few months.",
        ],
      },
      {
        heading: "Snake, hydro jetting or camera: which one and what it costs",
        paragraphs: [
          "Most main line clogs are cleared one of two ways. Snaking runs a flexible metal cable through the cleanout to punch through the blockage; HomeGuide puts a sewer line snake at $200 to $500. Hydro jetting blasts the pipe walls clean with high-pressure water and removes grease and roots more completely; HomeGuide puts it at $600 to $1,400, about $1,000 on average. Snaking is cheaper, but HomeGuide notes it only opens a hole in the clog, so it tends to come back sooner.",
          "A sewer camera inspection shows what is actually in the pipe: roots, grease, a belly or a break. HomeGuide puts it at $125 to $500 (about $280 on average) when the house has a cleanout, and $175 to $750 when the plumber has to pull a toilet to get in. Inspection alone doesn't include snaking or repairs.",
          "If the camera finds damage, HomeGuide puts sewer line repair at $150 to $3,800 on average, and a full sewer line replacement at $2,000 to $10,000 ($50 to $250 per linear foot). These are national averages, not quotes; get the camera footage and a written quote before agreeing to dig.",
        ],
      },
      {
        heading: "How to clean and sanitize safely after a sewer backup (CDC ratios)",
        paragraphs: [
          "Short answer: If wastewater reaches a floor drain, tub, or bathroom floor, the CDC advises wearing rubber boots, rubber gloves, and goggles before touching anything, washing hard surfaces with soap and warm clean water first, and then sanitizing with unscented household chlorine bleach (5% to 9% sodium hypochlorite). Never mix bleach with ammonia or any other cleaner, and open windows and doors for fresh air.",
          "Throw away porous items that soaked up sewage, and use the CDC dilution chart below on non-porous surfaces like tile, porcelain, and sealed concrete once the plumber clears the main line.",
        ],
        table: {
          head: ["Cleanup step or surface", "CDC safety / bleach ratio", "How to apply"],
          rows: [
            ["Personal protective gear (sewage)", "Rubber boots, rubber gloves, and goggles", "Wear before entering backed-up water or handling wet debris; add an N95 mask when cleaning mold or dust"],
            ["Pre-wash step", "Soap and warm, clean water", "Wash dirt and organic debris off hard surfaces and rinse with clean water before sanitizing"],
            ["Hard non-porous floors & sinks", "1 cup (8 oz / 240 mL) bleach per 5 gallons of water", "Apply 5%–9% unscented household bleach solution after washing; allow surfaces to air dry"],
            ["Mold on hard surfaces", "1 cup (8 oz / 240 mL) bleach per 1 gallon of water", "Wash and scrub rough surfaces with a stiff brush, rinse with clean water, and let air dry"],
          ],
        },
        links: [
          { label: "Toilet overflowing: what to do first", guideSlug: "toilet-overflowing" },
          { label: "Toilet leaking at the base", guideSlug: "toilet-leaking-at-base" },
        ],
      },
    ],
    faqs: [
      {
        question: "How do I know if my main sewer line is clogged?",
        answer:
          "Look for more than one fixture affected at once: the tub fills when you flush, several drains are slow, or the lowest drain in the house backs up first. A clog that affects only one toilet is almost always in the toilet itself.",
      },
      {
        question: "Can I unclog a main sewer line myself?",
        answer:
          "It's not a good idea. Clearing a main line needs a powered drain machine through the cleanout, and opening a cleanout with sewage backed up behind it can spray. Stop using water and call a plumber.",
      },
      {
        question: "Does homeowners insurance cover a sewer backup?",
        answer:
          "It depends on your policy. HomeGuide notes that insurance typically covers sudden events but not damage from neglect, and many policies need a separate sewer or water backup endorsement. Check your policy, document everything with photos, and call your insurer early.",
      },
      {
        question: "Is a sewer backup an emergency?",
        answer:
          "Yes, if sewage is coming into the house. It's a health hazard and the damage spreads the longer water keeps flowing. Stop using water immediately; a plumber can usually clear the line the same day.",
      },
      {
        question: "Why does my toilet gurgle or bubble when the shower or washing machine drains?",
        answer:
          "Water from one fixture showing up in another is a warning sign of a partial main sewer line clog: the drain water can't get past the blockage, so it pushes air and water back up the nearest low opening, often the toilet or tub. If more than one drain is slow or gurgling at once, stop running water and call a plumber before it turns into a full backup.",
      },
      {
        question: "How much does it cost to clear a main sewer line clog?",
        answer:
          "National guides put emergency sewer line work at $500 to $3,800 (HomeGuide), and Angi lists main sewer line clog repair at $1,325 to $5,000. A root clog cleared with a snake through the cleanout sits at the low end; a broken or collapsed pipe that has to be dug up sits at the high end. If it keeps coming back, ask for a camera inspection so you fix the cause.",
      },
      {
        question: "Should I snake or hydro jet a main sewer line clog?",
        answer:
          "Snaking ($200 to $500, HomeGuide) is usually enough to open a simple clog. Hydro jetting ($600 to $1,400) cleans grease, sludge and roots off the pipe walls, so it lasts longer and suits clogs that keep coming back. On older pipes, HomeGuide says a camera inspection first can show whether the pipe can handle high-pressure water.",
      },
      {
        question: "How much does a sewer camera inspection cost?",
        answer:
          "HomeGuide puts a sewer camera inspection at $125 to $500, about $280 on average, if your home has a cleanout. Without one, the plumber may need to pull a toilet to get the camera in, which raises it to $175 to $750. Snaking and repairs cost extra.",
      },
      {
        question: "How much does it cost to replace a main sewer line?",
        answer:
          "HomeGuide puts a full sewer line replacement at $2,000 to $10,000, or $50 to $250 per linear foot, while spot repairs average $150 to $3,800. These are national averages; get camera footage and a written quote before agreeing to dig.",
      },
      {
        question: "What bleach ratio does the CDC recommend after a sewage backup on hard floors?",
        answer:
          "After washing with soap and warm clean water and rinsing, the CDC recommends sanitizing non-food hard surfaces such as tile floors and sinks with 1 cup (8 oz / 240 mL) of unscented household bleach (5% to 9% sodium hypochlorite) per 5 gallons of water, then letting the surface air dry. Never mix bleach with ammonia or other cleaners.",
      },
      {
        question: "What safety gear should I wear when cleaning up a sewer backup?",
        answer:
          "The CDC specifically advises wearing rubber boots, rubber gloves, and goggles whenever sewage is involved, plus opening windows and doors for ventilation when using bleach indoors.",
      },
    ],
    sources: [
      { label: "HomeGuide: Emergency plumber cost", url: "https://homeguide.com/costs/emergency-plumber-cost" },
      { label: "Angi: Emergency plumber cost (2026)", url: "https://www.angi.com/articles/emergency-plumber-cost.htm" },
      { label: "HomeGuide: Sewer camera inspection cost (checked 2026-12-02)", url: "https://homeguide.com/costs/sewer-camera-inspection-cost" },
      { label: "HomeGuide: Hydro jetting cost (checked 2026-12-02)", url: "https://homeguide.com/costs/hydro-jetting-cost" },
      { label: "CDC: Guidelines for Cleaning Safely After a Disaster (checked 2026-12-26)", url: "https://www.cdc.gov/natural-disasters/safety/index.html" },
      { label: "CDC: How to Safely Clean and Sanitize with Bleach (checked 2026-12-26)", url: "https://www.cdc.gov/natural-disasters/safety/how-to-safely-clean-and-sanitize-with-bleach.html" },
    ],
  },
  // ---------------------------------------------------------------------
  // Low-competition symptom guides, added 2026-10-09 from an Ahrefs US pull
  // (Keywords Explorer overview, 2026-10-09). Volumes are monthly US.
  // ---------------------------------------------------------------------
  {
    // "toilet tank not filling" 3,700/mo KD 0; "toilet tank filling slowly" 600/mo KD 0
    slug: "toilet-tank-not-filling",
    title: "Toilet tank not filling (or filling slowly)",
    metaTitle: "Toilet Tank Not Filling or Filling Slowly? 5 Causes",
    excerpt:
      "A tank that won't refill, or takes minutes to do it, is nearly always the supply valve, the fill valve, or debris in the valve. Here's the order to check.",
    answer:
      "A toilet tank that won't fill, or fills slowly, is usually a partly closed shut-off valve, a fill valve clogged with sediment, a float set too low, or a kinked supply line. Open the valve behind the toilet fully, flush the fill valve to clear debris, and replace the fill valve if it still won't refill.",
    readMinutes: 6,
    updated: "2026-12-07",
    body: [],
    sections: [
      {
        heading: "Check the shut-off valve first",
        paragraphs: [
          "The oval handle on the wall behind the toilet controls all the water going into the tank. If someone turned it during a repair, or it has been bumped, it may be only partly open. Turn it counter-clockwise until it stops.",
          "If the valve won't move, don't force it. Old valves can snap or start leaking at the stem. That is a good reason to call a plumber.",
        ],
      },
      {
        heading: "Clear debris from the fill valve",
        paragraphs: [
          "Sediment and mineral flakes collect in the small opening at the top of the fill valve, especially in hard-water areas. The water still comes in, just slowly.",
        ],
        steps: [
          "Turn the water off at the shut-off valve.",
          "Remove the cap on top of the fill valve (on most modern valves, press down and twist a quarter turn).",
          "Hold a cup upside down over the open valve so you don't spray the ceiling.",
          "Turn the water on for a few seconds to flush grit out, then off again.",
          "Refit the cap, turn the water on, and watch it fill.",
        ],
      },
      {
        heading: "Check the float and water level",
        paragraphs: [
          "If the tank fills but stops well short, the float is set too low. Adjust the screw or clip on the fill valve until the water stops about an inch below the top of the overflow tube.",
          "A float rubbing against the tank wall or the flush valve can stick and shut the water off early. Make sure it moves freely.",
        ],
      },
      {
        heading: "Look at the supply line",
        paragraphs: [
          "The flexible hose from the valve to the tank can kink when a toilet is pushed back, and older plastic or metal lines narrow inside over time. A new braided supply line is a cheap part and a quick swap.",
        ],
      },
      {
        heading: "What the fill valve maker says to try, in order",
        paragraphs: [
          "Fluidmaster, which makes one of the most common replacement fill valves, says the main reason a tank won't fill or fills slowly is the fill valve itself: usually debris, or a valve that has simply been in service a long time. Debris can build up anywhere in the path, including the valve body, the supply line and the shut-off valve at the wall, and it says valves in use for 7 years or more can start to wear out inside.",
          "Its order of repair: flush debris out of the valve first. If that doesn't fix it, replace the seal or the top cap assembly. If that still doesn't help, replace the whole fill valve. Its installation instructions also say to replace the water supply connector if it is worn or more than 5 years old, to prevent flooding.",
          "One thing to stop doing: Fluidmaster warns that drop-in tank cleaners containing bleach or chlorine damage tank parts, may cause flooding, and void its warranty. If you use tablets in the tank and the fill valve keeps failing, that may be why.",
          "Parts are cheap. HomeGuide lists fill, shut-off and flush valves at $12 to $60, a plumber's simple valve replacement at $70 to $150, and a minimum call-out charge of $50 to $200 (re-checked 2026-12-07).",
        ],
        steps: [
          "Turn off the water at the wall and flush to empty the tank.",
          "Lift and hold the float cup up so the valve shaft can't turn.",
          "Unlock the top cap (on Fluidmaster's 400A, an eighth of a turn counter-clockwise) and lift it off. Check the rubber seal for grit.",
          "Hold a cup upside down over the open valve and turn the water on full for 10 to 15 seconds to blow debris out.",
          "Refit the cap, turn the water on and time the refill.",
        ],
      },
      {
        heading: "When to replace the fill valve",
        paragraphs: [
          "If the valve is open, the line is clear and the tank still won't fill properly, the fill valve itself has worn out. Fill valves are close to universal and are one of the easier toilet repairs. If the whole house has low pressure, not just the toilet, that is a plumbing issue to have looked at.",
        ],
      },
      {
        heading: "What it costs if you'd rather not do it",
        paragraphs: [
          "Most slow or empty tanks come down to the fill valve or the shut-off valve, and the parts are inexpensive. If you hire it out, HomeGuide puts typical toilet repair at $130 to $300 for parts and labor, and most plumbers have a minimum call-out charge of $50 to $200.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does my toilet take so long to fill?",
        answer:
          "A slow fill is almost always restricted flow into the tank: a partly closed shut-off valve, debris in the fill valve, or an old supply line. Flushing the fill valve clears it in most cases. If the whole house has low water pressure, the problem is upstream of the toilet.",
      },
      {
        question: "Is a toilet that won't fill an emergency?",
        answer:
          "No, unless water is leaking onto the floor. You can still flush by pouring a bucket of water into the bowl. If the tank is also leaking, turn the shut-off valve clockwise to stop the water and get it repaired.",
      },
      {
        question: "How long should a toilet tank take to refill?",
        answer:
          "Most toilets refill within about a minute. If yours takes several minutes, start by flushing debris out of the fill valve.",
      },
      {
        question: "How much does it cost to replace a toilet fill valve?",
        answer:
          "The part is cheap: HomeGuide lists fill, shut-off and flush valves at $12 to $60. If a plumber does it, HomeGuide puts a simple toilet valve replacement at $70 to $150, and most plumbers have a minimum call-out charge of $50 to $200. Fill valves are close to universal, so it is one of the easier toilet repairs to do yourself.",
      },
      {
        question: "How do I adjust the water level in my toilet tank?",
        answer:
          "Turn the adjustment screw or slide the clip on the fill valve until the water stops about an inch below the top of the overflow tube. Too low and the tank won't fill enough to flush well; too high and water runs into the overflow and the toilet keeps running. Older toilets with a float ball on a rod adjust at the rod; HomeGuide puts replacing the float ball and rod at about $110 if you hire it out.",
      },
      {
        question: "Can a bad shut-off valve stop a toilet tank from filling?",
        answer:
          "Yes. If the oval valve behind the toilet is only partly open, or old and seized inside, the tank fills slowly or not at all. Turn it counter-clockwise until it stops. If it won't move, don't force it: old valves can snap or leak at the stem, which is a job for a plumber.",
      },
      {
        question: "How long does a toilet fill valve last?",
        answer:
          "Fluidmaster says fill valves in use for 7 years or more can have their working parts start to wear out, which shows up as a slow or incomplete fill. If flushing debris out of the valve and replacing the seal or cap doesn't fix it, replace the valve. Its instructions also say to replace the supply connector if it is over 5 years old.",
      },
      {
        question: "Can toilet tank cleaner tablets stop a tank from filling?",
        answer:
          "They can damage the parts that fill it. Fluidmaster warns that in-tank drop-in cleaners containing bleach or chlorine damage tank components, may cause flooding and property damage, and void its warranty. If your fill valve keeps failing and you use bleach tablets, stop using them and replace the damaged parts.",
      },
    ],
    sources: [
      { label: "HomeGuide: Toilet repair cost (re-checked 2026-12-07)", url: "https://homeguide.com/costs/toilet-repair-cost" },
      { label: "Fluidmaster: Toilet tank not filling or fills slowly (checked 2026-12-07)", url: "https://fluidmaster.com/toilet-problems/toilet-wont-fill-slow-filling-tank-remove-fill-valve-cap-replace-seal/" },
      { label: "Fluidmaster: 400A fill valve instructions, supply connector and in-tank cleaner warnings (checked 2026-12-07)", url: "https://fluidmaster.com/wp-content/uploads/2016/12/400a_installation_instructions_english.pdf" },
      { label: "HomeGuide: Toilet installation and repair costs", url: "https://homeguide.com/costs/toilet-installation-cost" },
    ],
  },
  {
    // "toilet runs intermittently" 400/mo KD 0; "phantom flush" 150 KD 0; "toilet phantom flush" 100 KD 0
    slug: "toilet-runs-by-itself",
    title: "Toilet runs by itself every few minutes (phantom flush)",
    metaTitle: "Toilet Runs by Itself? How to Fix a Phantom Flush",
    excerpt:
      "A toilet that refills on its own for a few seconds is leaking water from the tank into the bowl. It's a slow, silent leak and usually a cheap fix.",
    answer:
      "A toilet that runs on its own for a few seconds every so often, called a phantom flush, is leaking water from the tank into the bowl. The usual cause is a worn flapper or a dirty flapper seat. Confirm it with a dye test, clean the seat, and replace the flapper if colour still reaches the bowl.",
    readMinutes: 6,
    updated: "2026-12-08",
    body: [],
    sections: [
      {
        heading: "What a phantom flush actually is",
        paragraphs: [
          "Nobody touched the handle, but the toilet refills for a few seconds. What happened is that water has been seeping from the tank into the bowl. When the level drops far enough, the fill valve tops it up. It sounds like a short flush.",
          "Less often, water is siphoning out through the fill valve's refill tube because the tube is pushed too far down into the overflow pipe.",
        ],
      },
      {
        heading: "Confirm it with a dye test",
        paragraphs: [],
        steps: [
          "Put a few drops of food colouring in the tank.",
          "Don't flush for 20 to 30 minutes.",
          "If colour shows up in the bowl, water is getting past the flapper.",
        ],
      },
      {
        heading: "Fix it",
        paragraphs: [
          "Turn off the water and flush to empty the tank. Wipe the ring the flapper lands on; mineral scale or grit there stops even a new flapper from sealing. If the flapper is stiff, warped or slimy, replace it with one the same size (2-inch or 3-inch). Take the old one to the store.",
          "Check the chain too. If it's too short it holds the flapper slightly open. About half an inch of slack is right.",
          "Finally, clip the refill tube so its end sits above the top of the overflow pipe, not down inside it.",
        ],
      },
      {
        heading: "Find exactly where it's leaking: the pencil-mark test",
        paragraphs: [
          "Fluidmaster, the fill valve and flapper maker, says the refill sound can come every few minutes or every few hours, and it means the toilet is losing water, either inside the tank or outside it. Before buying parts, check the refill tube first: if it is pushed too far into the overflow pipe, pull it out and clip it to the outside of the pipe. That alone often stops a phantom flush.",
          "Fluidmaster also notes a dye test confirms a faster leak but doesn't always catch a slow one, and doesn't show where the water is getting out. Its test for finding the leak point:",
        ],
        steps: [
          "With a full tank, turn the water off at the shut-off valve. Don't flush.",
          "Make a pencil mark inside the tank at the water level.",
          "Wait 15 minutes. If the level has dropped, make a new mark; if it hasn't moved much, wait longer.",
          "Repeat until the level stops dropping. The water stops at the height of the leak.",
          "If it stops just below the flapper, the flapper is worn or the seat it rests on is damaged. If the tank drains almost completely, the gasket that seals the flush valve to the tank is likely leaking.",
        ],
      },
      {
        heading: "What Fluidmaster says to replace, and when",
        paragraphs: [
          "Flapper: if it is more than 5 years old, just replace it. If it is newer, wipe slime and debris off the underside and the seat. A warped flapper needs replacing, and Fluidmaster says chlorine tablets in the tank cause that warping. Leave 1/4 to 1/2 inch of slack in the chain.",
          "Flush valve: if the seat has nicks, corrosion or an uneven rim you can feel with a finger, or a new flapper doesn't fix it, replace the whole flush valve. On a new install that leaks at the flush valve gasket, the lock nut should go no more than 1/2 turn past hand tight.",
          "Leaks outside the tank also cause refills. Check that the fill valve lock nut under the tank is snug, look at the supply line (Fluidmaster suggests replacing one older than 5 years), and watch for water running down the back of the bowl, which points to failed tank-to-bowl seals.",
        ],
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "EPA says an old or worn flapper can make a toilet flush on its own or silently leak thousands of gallons a year. EPA's own test is the same one above: put a few drops of food colouring in the tank and see whether colour shows up in the bowl.",
          "A flapper is usually a $12 to $30 fix if you do it yourself, according to HomeGuide. Take the old one (or a photo of it) to the hardware store so the new one fits, which is also EPA's tip.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does a phantom flush waste a lot of water?",
        answer:
          "It wastes water around the clock, because the leak never stops between refills. It is usually less than a toilet that runs constantly, but it still shows up on the water bill and is worth fixing.",
      },
      {
        question: "I replaced the flapper and it still does it. Why?",
        answer:
          "The seat the flapper sits on may be scratched or scaled, the new flapper may be the wrong size, or the refill tube may be siphoning water. Check those three. If the flush valve seat is damaged, the flush valve or the whole tank kit needs replacing.",
      },
      {
        question: "How much does it cost to fix a toilet that runs by itself?",
        answer:
          "Usually very little. A new flapper costs $12 to $30 if you fit it yourself, according to HomeGuide. If you hire a plumber, HomeGuide lists installing a new flapper and chain, adjusting the linkage and checking it at about $130, and most plumbers have a minimum call-out charge of $50 to $200.",
      },
      {
        question: "How often should a toilet flapper be replaced?",
        answer:
          "EPA WaterSense says the rubber wears out, so the flapper should be checked from time to time and replaced at least every five years to keep a good seal. Replace it sooner if it feels stiff, warped or slimy, or if the dye test shows a leak.",
      },
      {
        question: "How can I tell if my toilet is leaking silently?",
        answer:
          "Use EPA's dye test: put a few drops of food colouring in the tank and don't flush. If any colour shows up in the bowl after 10 minutes, the toilet is leaking. Flush right after the test so the dye doesn't stain the tank. EPA also suggests checking your water meter before and after a two-hour period when no water is being used; if it moves, there is a leak somewhere in the house.",
      },
      {
        question: "Can a toilet phantom flush if the leak is outside the tank?",
        answer:
          "Yes. Fluidmaster says the refill sound means the toilet is losing water internally or externally. Outside the tank, check the fill valve lock nut under the tank, the water supply line (replace it if it is older than 5 years), and the tank-to-bowl seals if water runs down the back of the bowl.",
      },
      {
        question: "How do I find where my toilet tank is leaking?",
        answer:
          "Use Fluidmaster's pencil-mark test: with a full tank, shut off the water without flushing, mark the water level, and re-mark every 15 minutes until it stops dropping. If it stops just below the flapper, the flapper or its seat is the problem; if the tank drains almost empty, the flush valve gasket is likely leaking.",
      },
    ],
    sources: [
      { label: "US EPA WaterSense: Fix a Leak Week (dye test, meter test, replace flappers at least every five years; checked 2026-11-24)", url: "https://www.epa.gov/watersense/fix-leak-week" },
      { label: "HomeGuide: Toilet repair cost (flapper $12-$30, flapper and chain installed about $130, $50-$200 minimum call-out; checked 2026-11-24)", url: "https://homeguide.com/costs/toilet-repair-cost" },
      { label: "Fluidmaster: Toilet ghost flushing and refill sounds (refill tube first, internal vs external leaks, 5-year supply line; checked 2026-12-08)", url: "https://fluidmaster.com/toilet-problems/solutions-toilet-making-refill-sounds/" },
      { label: "Fluidmaster: Leaking toilet flapper (pencil-mark leak test, 5-year flapper, chain slack, chlorine tablet warping, flush valve lock nut; checked 2026-12-08)", url: "https://fluidmaster.com/toilet-problems/identify-fix-toilet-flapper-leaks/" },
    ],
  },
  {
    // "toilet overflowing" 1,700/mo KD 0 (parent: "what to do if toilet is overflowing")
    slug: "toilet-overflowing",
    title: "Toilet overflowing? What to do right now",
    metaTitle: "Toilet Overflowing? What to Do in the First 60 Seconds",
    excerpt:
      "Stop the water first, then deal with the clog. Here's the order that keeps water off your floor and out of the ceiling below.",
    answer:
      "If a toilet is overflowing, lift the tank lid and push the flapper down to stop water entering the bowl, then turn the shut-off valve behind the toilet clockwise. Don't flush again. Once the water stops, clear the clog with a flange plunger. If other drains are backing up too, call a plumber.",
    readMinutes: 4,
    updated: "2026-12-21",
    body: [],
    sections: [
      {
        heading: "Stop the water (first 60 seconds)",
        paragraphs: [],
        steps: [
          "Lift the tank lid and press the rubber flapper at the bottom of the tank closed. That stops more water flowing into the bowl.",
          "Lift the float or float arm up to stop the tank refilling.",
          "Turn the shut-off valve behind the toilet clockwise until it stops.",
          "If the valve won't turn, shut off the water to the house at the main valve.",
        ],
      },
      {
        heading: "Then clear the clog",
        paragraphs: [
          "Once the bowl level drops, use a flange plunger. Seal it over the drain hole and pump firmly without breaking the seal. If two good tries don't clear it, use a closet auger, not chemicals.",
          "Do not flush to test it until the water in the bowl drains on its own.",
        ],
      },
      {
        heading: "When it's more than a toilet clog",
        paragraphs: [
          "If the tub, shower or a floor drain backs up when the toilet overflows, the blockage is in the main sewer line. Stop using water in the whole house and call a plumber. Plunging won't fix a main line.",
          "If water has soaked into the floor or is coming through a ceiling below, dry it fast and check for damage. Water that sits under flooring causes rot and mould.",
        ],
      },
      {
        heading: "Sewage or dirty water on the floor? How to clean up safely after an overflow",
        paragraphs: [
          "Short answer: if the water that overflowed came from the bowl, or other drains backed up too, treat it as sewage. The Massachusetts Department of Public Health says that in any flood cleanup, regardless of the source, you should assume pathogens are present. Wear protective gloves, eyewear and boots, keep sewage off your face and eyes, and cover cuts and scrapes.",
          "Remove standing water with pumps, a wet vac or mopping, then use dehumidifiers and ventilation to dry the area. Wash affected surfaces with a detergent solution to remove sewage contamination, then disinfect and let them dry. For disinfection, the state says surfaces should first be washed with warm soapy water and rinsed; a household bleach solution made with one quarter cup of household bleach to one gallon of water is an effective disinfectant, and bleach should never be used undiluted.",
          "Throw away anything porous that sewage soaked and that can't be properly cleaned. The state's guide lists food, cosmetics, medicines, stuffed animals, toys, mattresses and pillows, upholstered couches and chairs, carpet padding and cardboard as items to always discard, and foam rubber, large carpets, and books and paper products as items to usually discard. If other drains backed up along with the toilet, the blockage may be in the main line, which is covered in the sewer backup vs. toilet clog guide linked below.",
        ],
        table: {
          head: ["Cleanup step", "What the Massachusetts Department of Public Health advises"],
          rows: [
            ["Protect yourself", "Wear protective gloves, eyewear and boots; avoid contact with sewage, especially face and eyes; protect cuts and scrapes."],
            ["Remove water and dry", "Remove excess water with pumps, wet vacs or mopping; use dehumidifiers and ventilation when available."],
            ["Clean, then disinfect", "Wash with a detergent solution, then disinfect and let dry. Wash with warm soapy water and rinse before applying disinfectant."],
            ["Bleach mix", "One quarter cup of household bleach to one gallon of water; never use bleach undiluted."],
            ["Always discard", "Food, cosmetics, medicines, stuffed animals, toys, mattresses and pillows, upholstered furniture, carpet padding, cardboard."],
            ["Usually discard", "Foam rubber, large carpets, books and paper products."],
          ],
        },
        links: [
          { label: "Sewer backup vs. toilet clog: how to tell", guideSlug: "sewer-backup-vs-clog" },
          { label: "How to unclog a toilet", guideSlug: "how-to-unclog-a-toilet" },
        ],
      },
      {
        heading: "If you need a plumber",
        paragraphs: [
          "HomeGuide puts the typical plumber cost to unclog a toilet at $100 to $275, and says it costs more when the clog is further down the sewer line. If other drains are backing up too, read our guide to telling a toilet clog from a sewer backup before you call, so you can describe what's happening.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will an overflowing toilet stop on its own?",
        answer:
          "Usually, once the tank has emptied into the bowl. But if the fill valve keeps running, or the flapper is stuck open, it can keep overflowing. Push the flapper closed and turn off the shut-off valve to be sure.",
      },
      {
        question: "Is toilet overflow water dangerous?",
        answer:
          "Treat it as contaminated if it came from the bowl. Wear gloves, clean hard surfaces with disinfectant, and throw away soaked rugs or cardboard. Sewage from a main-line backup needs a more thorough clean-up.",
      },
      {
        question: "Why does my toilet overflow when I flush?",
        answer:
          "Almost always because the drain is partly or fully clogged, so water fills the bowl faster than it can leave. Less often the fill valve or float is set too high or stuck, so the tank keeps sending water. If the bowl rises and then slowly drains, it's a clog: plunge it. If the tank keeps running after the flush, lift the float and check the fill valve.",
      },
      {
        question: "Should I turn off the water if my toilet is overflowing?",
        answer:
          "Yes. Turn the shut-off valve behind the toilet clockwise until it stops, and push the flapper closed in the tank to stop water entering the bowl right away. If the valve is stuck or there's no valve, shut off the main water valve to the house.",
      },
      {
        question: "How much does a plumber charge to fix an overflowing toilet?",
        answer:
          "Usually $100 to $275 to clear the clog, according to HomeGuide, and more if the blockage is farther down the sewer line and needs special equipment. Most plumbers also have a minimum call-out charge of $50 to $200. Stop the water first and try a flange plunger; if other drains are backing up too, it's likely a main-line problem and worth the call.",
      },
      {
        question: "What if the shut-off valve behind the toilet won't turn?",
        answer:
          "Don't force it, because an old valve can snap or start leaking. Keep the flapper pushed closed, then shut off the main water valve to the house. Once the emergency is over, have the valve replaced: HomeGuide puts a simple toilet valve replacement at $70 to $150, and the valve part itself at $12 to $60.",
      },
      {
        question: "How do I disinfect a floor after a toilet overflowed with sewage?",
        answer:
          "The Massachusetts Department of Public Health advises removing standing water, washing surfaces with a detergent solution, then disinfecting and letting them dry. Wash with warm soapy water and rinse before disinfecting. A household bleach solution of one quarter cup of bleach to one gallon of water is an effective disinfectant; never use bleach undiluted. Wear gloves, eyewear and boots.",
      },
      {
        question: "What should I throw away after sewage from an overflowing toilet soaked it?",
        answer:
          "The Massachusetts guide lists food, cosmetics, medicines, stuffed animals, toys, mattresses and pillows, upholstered couches and chairs, carpet padding and cardboard as items to always discard after sewage contamination, and foam rubber, large carpets, and books and paper products as items to usually discard. Assume anything sewage touched is contaminated.",
      },
      {
        question: "Why does my toilet tank keep running and overflow into the bowl?",
        answer:
          "If the bowl isn't clogged but water keeps coming, the float or fill valve is usually set too high or stuck. Lift the float to stop the flow, then adjust or replace it. HomeGuide lists replacing a tank float ball and rod at about $110 with a plumber, and a fill valve replacement at $70 to $150.",
      },
    ],
    sources: [
      { label: "HomeGuide: Toilet repair cost (June 26, 2024; unclog $100-$275, $50-$200 minimum call-out, valve replacement $70-$150, valve part $12-$60, float ball and rod about $110; checked 2026-11-26)", url: "https://homeguide.com/costs/toilet-repair-cost" },
      { label: "Massachusetts Department of Public Health: Flooding and Sewage Back-ups Home Care Guide (assume pathogens present; protective gear; remove water and dry; wash with detergent then disinfect; bleach mix of one quarter cup per gallon of water; items to discard; checked 2026-12-21)", url: "https://www.mass.gov/guides/flooding-and-sewage-back-ups-home-care-guide" },
    ],
  },
  {
    // "toilet leaking from tank" 1,900/mo KD 3
    slug: "toilet-leaking-from-tank",
    title: "Toilet leaking from the tank",
    metaTitle: "Toilet Leaking From the Tank? Bolts, Gasket or Crack",
    excerpt:
      "Water dripping from under the tank usually comes from the tank bolts, the tank-to-bowl gasket, or the supply connection, and occasionally a crack.",
    answer:
      "A toilet leaking from the tank is usually leaking at the tank bolts, the rubber tank-to-bowl gasket, or the supply line connection, and sometimes through a hairline crack. Dry the tank, run your hand under each bolt and the fill-valve nut, and look for the first drip. Worn bolts and gaskets come as an inexpensive kit.",
    readMinutes: 5,
    updated: "2026-12-25",
    body: [],
    sections: [
      {
        heading: "Find the drip",
        paragraphs: [
          "Dry the outside of the tank and the floor. Put dry paper towel under the tank and wait. Check, in order: the supply line nut under the left side, the two or three tank bolts underneath, and the joint between the tank and bowl.",
          "Water beading on the whole tank surface on a humid day is condensation, not a leak.",
        ],
      },
      {
        heading: "Tank bolts and gasket",
        paragraphs: [
          "The rubber washers on the tank bolts and the big gasket between tank and bowl harden over time. Tightening a little can stop a drip, but over-tightening cracks porcelain. If it still drips, replace the bolts, washers and gasket together as a kit.",
        ],
      },
      {
        heading: "Supply line and fill valve nut",
        paragraphs: [
          "A drip at the supply connection is usually a worn line or a loose nut. Snug it by hand, then a quarter turn. If the line is old, replace it with a braided one.",
        ],
      },
      {
        heading: "If the tank is cracked",
        paragraphs: [
          "A hairline crack that weeps cannot be reliably repaired. Turn the water off and replace the tank or the whole toilet. A crack can split further without warning.",
        ],
      },
      {
        heading: "Why tank-to-bowl gaskets leak (and why new gaskets still drip)",
        paragraphs: [
          "Korky notes that the combined weight of the porcelain tank and water compresses the rubber tank-to-bowl gasket over time. Leaning back against the tank or bumping it while cleaning can shift the tank slightly, loosening the bolts and opening a path for water.",
          "If you already replaced the gasket and it still drips, Korky highlights two common mistakes: tightening one tank bolt ahead of the other (which tilts the tank and leaves a gap) and installing the wrong gasket size. Alternate sides while tightening—ideally with a partner applying even downward pressure on both sides of the tank—and stop before the porcelain tank touches the bowl.",
        ],
        table: {
          head: ["Leak cause (Korky)", "What happens", "How to stop a repeat leak"],
          rows: [
            [
              "Compressed or aged gasket",
              "Tank weight and water flatten the rubber seal; tank bolts loosen over time.",
              "Replace the tank-to-bowl gasket and bolt hardware together rather than only snugging old bolts.",
            ],
            [
              "Unevenly tightened tank bolts",
              "Tightening one side first tilts the tank and leaves a gap along the seal.",
              "Alternate sides while a partner presses evenly on both sides of the tank; never overtighten or let porcelain touch porcelain.",
            ],
            [
              "Wrong gasket size or brand fit",
              "A mismatched rubber ring cannot seal the flush valve spud against the bowl.",
              "Match the exact size: most toilets use a standard 2-inch or large 3-inch gasket, while some models (such as Mansfield 210/211) require a brand-specific gasket.",
            ],
          ],
        },
        links: [
          { label: "Toilet leaking at the base", guideSlug: "toilet-leaking-at-base" },
          { label: "When to replace vs. repair a toilet", guideSlug: "when-to-replace-vs-repair" },
        ],
      },
      {
        heading: "What the fix usually costs",
        paragraphs: [
          "EPA says most toilet leaks come from old or worn-out flappers, and that a few drops of food colouring in the tank will show a leak into the bowl. HomeGuide puts a flapper fix at about $12 to $30 if you do it yourself.",
          "If the leak is from the tank bolts or the tank-to-bowl gasket instead, HomeGuide says a full tank rebuild (handle, flush valve, flapper, ballcock (fill valve) and tank bolts) by a plumber costs around $300. A cracked tank can't be reliably repaired and should be replaced.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I keep using a toilet that leaks from the tank?",
        answer:
          "For a slow drip at a bolt, yes, for a short time with a towel underneath, but get it fixed soon. Water under the floor causes rot. For a cracked tank, turn the water off and don't use it.",
      },
      {
        question: "Why is my toilet leaking between the tank and bowl?",
        answer:
          "Usually the rubber tank-to-bowl gasket or the washers on the tank bolts have hardened. Tightening the bolts a little can stop a drip, but over-tightening cracks porcelain. If it still drips, replace the bolts, washers and gasket together as a kit.",
      },
      {
        question: "How can I tell if my toilet tank is leaking into the bowl?",
        answer:
          "Put a few drops of food colouring in the tank and don't flush. If colour shows up in the bowl, water is leaking past the flapper. EPA says worn flappers cause most toilet leaks, and HomeGuide puts a DIY flapper fix at about $12 to $30.",
      },
      {
        question: "How much does a plumber charge to fix a toilet leaking from the tank?",
        answer:
          "Usually a few hundred dollars at most. HomeGuide says most plumbers have a minimum call-out charge of $50 to $200, a simple toilet valve replacement costs $70 to $150, and a complete tank rebuild (flush handle, flush valve, flapper, ballcock (fill valve) and tank bolts) costs around $300. A new bolt-and-gasket kit is cheap if you do it yourself.",
      },
      {
        question: "Can you replace just the tank on a toilet?",
        answer:
          "Often, yes. HomeGuide says a leaking tank can be replaced or repaired without buying a whole new toilet, for up to about $300, and that a replacement tank alone runs about $30 to $260 depending on the brand and style. The new tank has to match your bowl's make and model, so check the model number inside the tank first.",
      },
      {
        question: "How do I check for a hidden toilet leak with my water meter?",
        answer:
          "EPA suggests reading your water meter before and after a two-hour period when no water is being used. If the reading changes at all, you probably have a leak. For the toilet itself, add a few drops of food colouring to the tank and check the bowl after 10 minutes, then flush so the dye doesn't stain.",
      },
      {
        question: "Why is my toilet still leaking after I replaced the tank-to-bowl gasket?",
        answer:
          "Korky points to two usual culprits: unevenly tightened tank bolts that tilt the tank and leave a gap, or the wrong gasket size for your flush valve. Alternate sides as you tighten while keeping even pressure on both sides of the tank, and confirm whether your toilet takes a standard 2-inch, large 3-inch, or brand-specific gasket (such as Mansfield 210/211).",
      },
      {
        question: "Are toilet tank-to-bowl gaskets universal?",
        answer:
          "No. Korky notes that while most toilets use either a standard 2-inch or a large 3-inch tank-to-bowl gasket, certain models require a specific-fit gasket—for example, Mansfield toilets with a 210 or 211 flush valve. Take the old gasket or your tank model number to the hardware store before buying a kit.",
      },
    ],
    sources: [
      { label: "US EPA WaterSense: Residential toilets", url: "https://www.epa.gov/watersense/residential-toilets" },
      { label: "US EPA WaterSense: Fix a Leak Week (meter and food colouring leak checks; checked 2026-11-27)", url: "https://www.epa.gov/watersense/fix-leak-week" },
      { label: "HomeGuide: Toilet repair cost (2024; call-out $50-$200, valve $70-$150, tank rebuild about $300, tank $30-$260; checked 2026-11-27)", url: "https://homeguide.com/costs/toilet-repair-cost" },
      { label: "Korky: How to Fix a Leak Between Toilet Tank and Bowl (compressed gasket, alternating bolt tightening without letting tank touch bowl, 2-inch/3-inch/Mansfield 210-211 gasket fit; checked 2026-12-25)", url: "https://www.korky.com/toilet-repair-help/how-to-fix-leak-between-toilet-tank-and-bowl" },
    ],
  },
  {
    // "toilet installation cost" 2,300/mo KD 0; "toilet replacement cost" 1,200/mo KD 2;
    // "cost to install/replace a toilet" 600/500; "toilet repair cost" 350. Ahrefs US, 2026-10-09.
    slug: "toilet-installation-cost",
    title: "How much does toilet installation cost?",
    metaTitle: "Toilet Installation Cost (2026): What to Expect to Pay",
    answer:
      "Nationally, professional toilet installation typically costs about $224-$533 (Angi, 2026; average about $374). HomeGuide puts it at $350-$800 including a standard toilet (average about $600), with labor alone at $150-$450. Removing the old toilet adds $50-$200, and a broken flange or damaged floor adds more.",
    excerpt:
      "Sourced national price ranges for installing or replacing a toilet, what's included, the extras that change a quote, and how to get an accurate price.",
    readMinutes: 9,
    updated: "2026-12-29",
    body: [],
    sections: [
      {
        heading: "Why the published numbers don't match",
        paragraphs: [
          "If you've seen very different figures online, it's usually because they're measuring different things. Some quote installation labor only, some include the toilet, and some include removal and haul-away. Here's what two widely used national cost guides say, and what each figure covers.",
          "Angi (2026 data): professional toilet installation typically costs $224-$533, with most homeowners paying around $374. The low end is about $120 and the high end can reach $826. Angi says replacing a toilet, including removing the old one and installing the new one, typically costs $275-$480, averaging around $375.",
          "HomeGuide: $350-$800 for the toilet plus installation labor, with a national average of $600. Labor alone is $150-$450, and can go past $900 for complicated jobs.",
          "These are national figures. Prices in your area may be higher or lower. The only way to know your price is a written quote, and the rest of this guide will help you get an accurate one.",
        ],
      },
      {
        heading: "What the toilet itself costs",
        paragraphs: [
          "If you're buying the toilet yourself and paying only for installation, add the fixture price. HomeGuide puts a standard two-piece toilet (separate tank and bowl, the most common type in the US) at $100-$500 before installation, and a one-piece toilet at $200-$900. Angi lists average prices of about $375 for a two-piece and $800 for a one-piece.",
          "Specialty toilets cost more to buy and often to install. HomeGuide lists wall-mounted toilets at $300-$1,500 before installation, because the tank sits inside the wall, and upflush (macerating) toilets at $750-$1,500 before labor. These are used in basements where there's no drain below the floor.",
        ],
      },
      {
        heading: "Extras that change the quote",
        paragraphs: [
          "Most quotes for a straight swap are close to the national ranges above. These are the things that push a quote up, with the figures the cost guides give.",
          "Removing and disposing of the old toilet: $50-$200 (both Angi and HomeGuide).",
          "A broken or corroded flange, the fitting that anchors the toilet to the drain: $145-$300 on average to replace (Angi). You often don't know until the old toilet is off.",
          "Damaged flooring under the old toilet, usually from a slow leak: $8-$24 per square foot for bathroom flooring (Angi). HomeGuide puts tile and grout repair at $10-$50 per square foot.",
          "Moving the toilet to a new spot: about $3,000 on average, because the drain and vent have to move too (Angi).",
          "After-hours or emergency service: HomeGuide says this sometimes doubles or triples the cost. If your only toilet is broken, a same-day weekday appointment is much cheaper than a Sunday night.",
        ],
      },
      {
        heading: "Wall-hung, basement and new-plumbing toilet installation costs",
        paragraphs: [
          "Short answer: replacing a toilet in the same spot is usually the cheapest job. A wall-hung toilet, a basement toilet or a toilet that needs new plumbing costs more because the installer has to open walls, add drain or water lines, or pump waste upward.",
          "Sources: HomeGuide toilet installation cost (written September 22, 2025), HomeGuide basement bathroom cost (written February 6, 2026) and Angi toilet installation cost (updated May 30, 2026), all checked December 29, 2026. Don't add every row together: some installed prices already include part of the work. Ask each installer to itemize the fixture, labor and new plumbing.",
        ],
        table: {
          head: ["Job", "Published cost", "What to confirm in the quote"],
          rows: [
            ["Standard replacement", "HomeGuide: $350-$800 for the toilet and installation labor", "Whether the toilet, wax ring, supply line and removal are included"],
            [
              "Wall-hung toilet",
              "HomeGuide: $600-$2,400 installed; toilet alone $300-$1,500",
              "Whether opening and repairing the wall is included. Angi lists drywall repair at $50-$100 per square foot",
            ],
            [
              "Basement toilet where plumbing is needed",
              "HomeGuide's basement bathroom guide lists toilet installation at $350-$800 and rough-in plumbing separately at $450-$1,800 (rough-in for the bathroom, not only the toilet)",
              "Whether the basement already has rough-in plumbing and whether permits are included",
            ],
            [
              "Basement toilet without breaking the concrete",
              "HomeGuide: upflush (macerating) toilet $1,000-$2,000 installed",
              "Whether an upflush or macerating system fits the bathroom",
            ],
            ["Moving a toilet to a new location", "Angi: about $3,000 on average", "Whether drain, vent and water lines are all included"],
          ],
        },
        links: [
          {
            label: "When to replace vs. repair a toilet",
            guideSlug: "when-to-replace-vs-repair",
          },
          {
            label: "Toilet leaking at the base",
            guideSlug: "toilet-leaking-at-base",
          },
        ],
      },
      {
        heading: "Installed cost by toilet type",
        paragraphs: [
          "HomeGuide's 2026 cost guide (checked 2026-12-01) gives these average installed prices, toilet plus labor, by type. Use them to sanity-check a quote once you know which toilet you want.",
          "Two-piece toilet, the most common type: $250-$950 installed ($100-$500 for the toilet alone). One-piece toilet: $350-$1,400 installed ($200-$900 for the toilet).",
          "Dual-flush toilet: $250-$1,500 installed. Pressure-assisted (power flush) toilet: $500-$2,000 installed.",
          "Upflush (macerating) toilet for a basement without a floor drain: $1,000-$2,000 installed. Wall-mounted toilet: $600-$2,400 installed, because of the extra work inside the wall.",
          "Smart toilet: $750-$2,500 installed, and HomeGuide says some cost more to install because they need electrical work. Bidet toilet: $650-$2,100 installed.",
          "HomeGuide notes that installing a toilet upstairs or in a tight spot costs more than an easy first-floor swap, and that plumbers charge about $75-$150 an hour to relocate a toilet or install one where there wasn't one before.",
        ],
      },
      {
        heading: "Does a new toilet pay for itself? What EPA's WaterSense numbers say",
        paragraphs: [
          "Short answer: if you're replacing an older, inefficient toilet, the water savings can cover a good part of the installation cost. EPA says that replacing old toilets with WaterSense labeled models can cut the water a family uses for toilets by 20 to 60 percent, nearly 13,000 gallons a year, and save more than $170 a year in water costs and $3,400 over the life of the toilets (EPA WaterSense, checked 2026-12-10).",
          "Why the savings are that large: EPA says toilets are the main source of water use in the home, nearly 30 percent of an average home's indoor water use, and older toilets can use as much as 6 gallons per flush. WaterSense labeled toilets use 1.28 gallons per flush or less, which is 20 percent less than the current federal standard of 1.6 gallons per flush, and they are independently certified for flushing performance as well as efficiency.",
          "Two money tips from the same EPA page: many utilities offer rebates or vouchers that lower the price of a WaterSense labeled toilet, so check with your water utility before you buy. And if the old toilet is only running or leaking, EPA notes most toilet leaks come from a worn flapper, an inexpensive part that's quick to replace. That can be cheaper than a new toilet.",
          "In Utah, don't count on a rebate. The Utah Division of Water Resources says the statewide Utah Water Savers toilet replacement program, designed for homes built before 1994, closed to new applications on November 1, 2026, with no exceptions. Salt Lake City Public Utilities, which listed the rebate at up to $150 per toilet for up to two toilets per property, gives the same end date (both checked 2026-12-15). Budget the full installed price, and check your own water utility in case it runs a separate program.",
          "Our rough math: at EPA's figure of more than $170 a year, a mid-range installed price of around $600 (HomeGuide's national average, above) would take a few years to pay back on water alone. Your water rates, how old the toilet is and how many people use it change that a lot.",
        ],
      },
      {
        heading: "Home Depot toilet installation cost: what its own guide says",
        paragraphs: [
          "Short answer: The Home Depot's toilet installation cost guide says you can expect to pay a plumber $185 to $400 for labor, and $350 to $800 in total once you include a mid-range toilet. It says plumbers usually charge a flat rate or an hourly rate for the job, which takes about 1 to 3 hours (read 2026-12-15).",
          "How that compares: Home Depot's labor range sits inside HomeGuide's $150-$450 for installation labor and close to Angi's $224-$533, and its $350-$800 total matches HomeGuide's toilet-plus-labor range exactly. In other words, a store-arranged install is priced like a typical plumber visit, not at a discount. Home Depot says its installers will install toilets you've already bought from it.",
          "What moves a Home Depot quote: the guide lists the condition of the existing hardware (it says the most common reason a quote goes up is what the plumber finds under the old toilet, such as a compromised floor flange or a faulty shut-off valve), the type of toilet, local labor rates, and removal, haul-away and floor leveling. It also says many plumbing services now add separate line items for travel and logistics.",
          "Our advice: before you pay, get the price in writing and ask the same questions you'd ask any plumber (see below): is haul-away included, are the wax ring, bolts and supply line included, and what happens to the price if the flange or valve needs replacing. Toilet prices on Home Depot's guide run from about $100 for a basic model to $3,000 or more for a smart toilet, so pick the toilet first.",
        ],
      },
      {
        heading: "Before you get quotes",
        paragraphs: [
          "A few minutes of checking makes quotes more accurate and avoids buying the wrong toilet.",
        ],
        steps: [
          "Measure the rough-in: the distance from the finished wall behind the toilet to the center of the floor bolts. Most US homes are 12 inches, but 10 and 14 exist. The new toilet has to match.",
          "Check whether the shut-off valve behind the toilet turns easily. If it's stiff or crusty, ask for it to be replaced at the same time while the water is off.",
          "Press on the floor around the base. Soft or spongy flooring means there's been a leak and there may be subfloor work.",
          "Decide whether you want a standard or comfort-height bowl, and round or elongated. Elongated bowls need a little more room in front.",
          "Look for the WaterSense label. EPA says WaterSense toilets use 1.28 gallons per flush or less, and many utilities offer rebates on them.",
        ],
      },
      {
        heading: "Questions to ask a plumber",
        paragraphs: [
          "Is this a flat price or hourly? Does it include a new wax ring or seal, new closet bolts and a new supply line? Does it include removing and hauling away the old toilet? What happens to the price if the flange is broken? Do you warranty the installation? How long should we wait before using it?",
          "A detailed written quote that answers these is worth more than the lowest number. Leaks from rushed installs often show up weeks later, under the floor.",
          "Buying the toilet and the installation from a home improvement store? Ask the same questions before you pay: whether the wax ring, closet bolts and supply line are included or you need to buy them, whether hauling away the old toilet is part of the price, and what happens to the price if the flange or shut-off valve needs replacing.",
        ],
      },
      {
        heading: "What standard toilet installation covers — and rough-in checks before you buy",
        paragraphs: [
          "Manufacturer installation programs draw a clear line between a basic swap and extra plumbing work. Kohler's Install Services price guide defines standard one- and two-piece toilet installation as installing the parts in the box plus a customer-supplied non-bidet seat, removing and hauling away the old toilet (a $50-$200 value), and installing a wax ring plus a water supply line and shutoff valve if needed.",
          "What sits outside a standard install quote—and adds extra labor—is any work that modifies your bathroom space: cutting drywall, removing tile, replacing or moving pipes or the water supply line, relocating the toilet to another spot, or adding a valve or plumbing not already present.",
          "Before you buy a replacement toilet or book an installer, verify your rough-in so the new fixture actually fits the drain without moving pipes. Kohler's Toilet Buying Guide says to measure a floor-mount rough-in from the finished wall—not the baseboard—to the floor bolts attaching the toilet. Twelve inches is the most common rough-in, while 10-inch and 14-inch rough-ins also exist. For wall-hung toilets, measure between the wall studs so the in-wall tank matches either 2x4 or 2x6 framing.",
        ],
      },
      {
        heading: "Repair instead of replace?",
        paragraphs: [
          "If the toilet is running, leaking at the base, or the handle is loose, you may not need a new one. HomeGuide puts typical toilet repair at $130-$300 for parts and labor. Our repair-or-replace guide explains how to decide.",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does it cost to replace a toilet?",
        answer:
          "Angi puts toilet replacement, including removing the old toilet and installing the new one, at about $275-$480, averaging around $375. HomeGuide's range of $350-$800 includes a standard toilet. A specialty toilet, a broken flange or floor damage increases the cost.",
      },
      {
        question: "How long does it take to install a toilet?",
        answer:
          "HomeGuide says a professional typically installs a toilet in 2 to 3 hours. A wall-mounted toilet or a toilet in a new location can take 4 to 6 hours or more because of the extra plumbing and wall work.",
      },
      {
        question: "Is toilet installation cheaper if I buy the toilet myself?",
        answer:
          "Often, because you control the fixture price, and installation-only labor runs $150-$450 according to HomeGuide. Make sure it matches your rough-in and that the plumber is willing to install a customer-supplied toilet; some don't warranty fixtures they didn't supply.",
      },
      {
        question: "How much do plumbers charge to install a toilet?",
        answer:
          "Angi puts professional toilet installation at about $224-$533, with most homeowners paying around $374 (2026). HomeGuide puts installation labor alone at $150-$450, or $350-$800 if the plumber supplies a standard toilet. Removing the old toilet, a broken flange or after-hours service adds to that, so ask for a flat written price.",
      },
      {
        question: "How much does Home Depot charge to install a toilet?",
        answer:
          "The Home Depot's own cost guide puts plumber labor for a toilet installation at $185 to $400, or $350 to $800 including a mid-range toilet, for a job that takes about 1 to 3 hours. A damaged flange, a bad shut-off valve, haul-away and travel fees can raise the final price, so ask for a written quote that lists them.",
      },
      {
        question: "Is there still a toilet rebate in Utah?",
        answer:
          "Not from the state. The Utah Division of Water Resources says the Utah Water Savers toilet replacement program, designed for homes built before 1994, closed to new applications on November 1, 2026, with no exceptions. Salt Lake City Public Utilities, which listed it at up to $150 per toilet, gives the same end date. Check your own water utility before you buy in case it offers something separate.",
      },
      {
        question: "Does toilet installation cost include removing the old toilet?",
        answer:
          "Not always. Removing and disposing of the old toilet adds $50-$200 according to both Angi and HomeGuide, while Angi's full replacement figure of about $275-$480 already includes removal. Ask whether removal, a new wax ring, closet bolts and a supply line are included before you compare quotes.",
      },
      {
        question: "How long after installing a toilet can you use it?",
        answer:
          "Technically right away, but HomeGuide says professionals recommend waiting 48 to 72 hours for sealants to dry completely. Some caulk dries in a few hours and some takes 24 hours or more, so ask your installer which they used.",
      },
      {
        question: "How long do toilets last?",
        answer:
          "HomeGuide says most toilets last 10 to 20 years, and some last 50 or more. Parts such as the flapper, chain and wax seal can need replacing sooner. Signs it may be time for a new toilet include frequent clogs or leaks, a wobbling tank, cracks in the bowl or tank, and a toilet that keeps running even after a new flapper.",
      },
      {
        question: "How much does it cost to install a smart toilet or bidet toilet?",
        answer:
          "HomeGuide puts a smart toilet at $750-$2,500 installed ($600-$2,000 for the toilet alone) and a bidet toilet at $650-$2,100 installed. HomeGuide notes that some smart toilets cost more to install because of added electrical requirements, so ask whether you need a new outlet near the toilet.",
      },
      {
        question: "Is it worth replacing an old toilet to save water?",
        answer:
          "Often, yes. EPA says replacing old, inefficient toilets with WaterSense labeled models can cut toilet water use by 20 to 60 percent, nearly 13,000 gallons a year for an average family, and save more than $170 a year in water costs. Older toilets can use up to 6 gallons per flush.",
      },
      {
        question: "How many gallons per flush does a WaterSense toilet use?",
        answer:
          "1.28 gallons per flush or less, according to EPA. That is 20 percent less than the current federal standard of 1.6 gallons per flush. WaterSense labeled toilets are independently certified for flushing performance as well as water use, and many utilities offer rebates on them.",
      },
      {
        question: "Can I install a toilet myself?",
        answer:
          "Many homeowners do. It's mostly lifting, leveling and making a good seal. The risks are a cracked bowl from overtightened bolts, a wax ring that doesn't seal, and a seized shut-off valve that breaks. If the flange is damaged or the floor is soft, call a plumber.",
      },
      {
        question: "What is usually included in a standard toilet installation?",
        answer:
          "Kohler's Install Services guide defines standard one- and two-piece toilet installation as assembling and setting the parts in the box (plus a customer-supplied standard seat), removing and hauling away the old toilet (typically a $50-$200 value), setting a wax ring, and installing a supply line and shutoff valve if needed. Cutting drywall, removing tile, moving pipes or relocating the toilet cost extra.",
      },
      {
        question: "How do I measure my toilet rough-in before buying a replacement?",
        answer:
          "Per Kohler's Toilet Buying Guide, measure straight from the finished wall—not the baseboard—to the center of the floor bolts that hold the toilet down. Twelve inches is the most common rough-in, though 10-inch and 14-inch rough-ins also exist. Buying the wrong rough-in prevents a straightforward swap.",
      },
      {
        question: "How much does a wall-hung toilet cost to install?",
        answer: "HomeGuide puts a wall-mounted toilet at $600-$2,400 installed, or $300-$1,500 for the toilet alone (checked December 29, 2026). It costs more than a standard floor toilet because of the work inside the wall. The installation usually takes 4 to 6 hours or more, according to HomeGuide.",
      },
      {
        question: "How much does it cost to install a toilet in a basement?",
        answer: "HomeGuide's basement bathroom guide (February 6, 2026) lists toilet installation at $350-$800 and rough-in plumbing separately at $450-$1,800 for the bathroom. If you don't want to break the concrete slab, HomeGuide lists an upflush (macerating) toilet at $1,000-$2,000 installed. Tell installers whether the basement already has plumbing so their quotes cover the same work.",
      },
      {
        question: "How much does Lowe's charge to install a toilet?",
        answer: "Lowe's toilet installation page does not list a fixed price; it says the cost varies by area, toilet type and job complexity (checked December 29, 2026). You add installation to your cart with an eligible toilet. The service includes delivery, removing and hauling away the old toilet, and installing the new one in the existing location, with a one-year labor warranty. A local dump fee may apply, and adding new drain or water lines is not included.",
      },
    ],
    sources: [
      { label: "Angi: How much does toilet installation cost? (2026)", url: "https://www.angi.com/articles/how-much-does-toilet-installation-cost.htm" },
      { label: "The Home Depot: Toilet Installation Cost Guide (labor $185-$400, $350-$800 with a mid-range toilet, 1-3 hours, quote factors; read 2026-12-15)", url: "https://www.homedepot.com/services/c/cost-install-toilet/55af3b94a" },
      { label: "Utah Division of Water Resources: One Last Flush: Utah Retires Toilet Rebate Program (closed to new applications Nov 1, 2026; checked 2026-12-15)", url: "https://water.utah.gov/one-last-flush-utah-retires-toilet-rebate-program/" },
      { label: "Salt Lake City Public Utilities: Toilet rebate ending November 1, 2026 (checked 2026-12-15)", url: "https://www.slc.gov/utilities/toilet-rebate/" },
      { label: "HomeGuide: How much does toilet installation cost? (installed cost by type, sealant wait, lifespan; checked 2026-12-01)", url: "https://homeguide.com/costs/toilet-installation-cost" },
      { label: "US EPA WaterSense: Residential toilets (water savings, 1.28 gpf, utility rebates; checked 2026-12-10)", url: "https://www.epa.gov/watersense/residential-toilets" },
      { label: "Kohler Install Services: Toilets & Faucets Price Guide (standard one- and two-piece toilet install inclusions vs. space-modification exclusions; checked 2026-12-20)", url: "https://www.kohler.com/en/services/installation-services/toilets-faucets-price-guide" },
      { label: "Kohler Toilet Buying Guide (measuring floor-mount rough-in from finished wall not baseboard: 10, 12, 14 in; wall-hung 2x4 vs. 2x6 studs; checked 2026-12-20)", url: "https://www.kohler.com/en/inspiration/buying-guides/toilets-buying-guide" },
      { label: "HomeGuide: How much does it cost to put a bathroom in the basement? (written February 6, 2026; checked 2026-12-29)", url: "https://homeguide.com/costs/cost-to-put-bathroom-in-basement" },
      { label: "Lowe's: Toilet Installation (checked 2026-12-29)", url: "https://www.lowes.com/l/toilet-installation" },
    ],
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}

/**
 * Internal links: each guide points at the service page that fixes the
 * problem and at closely related guides. Service pages read this in reverse
 * to list "guides for this problem".
 */
export const GUIDE_LINKS: Record<string, { service: string; guides: string[] }> = {
  "why-toilet-keeps-clogging": { service: "clogged-toilet", guides: ["how-to-unclog-a-toilet", "toilet-wont-flush", "sewer-backup-vs-clog"] },
  "running-toilet-cost": { service: "running-toilet", guides: ["why-is-my-toilet-running", "toilet-runs-by-itself", "toilet-tank-not-filling"] },
  "when-to-replace-vs-repair": { service: "toilet-replacement", guides: ["toilet-installation-cost", "toilet-leaking-at-base", "why-toilet-keeps-clogging"] },
  "how-to-unclog-a-toilet": { service: "clogged-toilet", guides: ["why-toilet-keeps-clogging", "toilet-overflowing", "sewer-backup-vs-clog"] },
  "why-is-my-toilet-running": { service: "running-toilet", guides: ["toilet-runs-by-itself", "running-toilet-cost", "toilet-tank-not-filling"] },
  "toilet-wont-flush": { service: "clogged-toilet", guides: ["how-to-unclog-a-toilet", "why-toilet-keeps-clogging", "toilet-tank-not-filling"] },
  "toilet-leaking-at-base": { service: "toilet-leak", guides: ["toilet-leaking-from-tank", "when-to-replace-vs-repair", "toilet-installation-cost"] },
  "sewer-backup-vs-clog": { service: "sewer-backup", guides: ["how-to-unclog-a-toilet", "toilet-overflowing", "why-toilet-keeps-clogging"] },
  "toilet-tank-not-filling": { service: "running-toilet", guides: ["why-is-my-toilet-running", "toilet-wont-flush", "toilet-runs-by-itself"] },
  "toilet-runs-by-itself": { service: "running-toilet", guides: ["why-is-my-toilet-running", "running-toilet-cost", "toilet-leaking-from-tank"] },
  "toilet-overflowing": { service: "emergency-plumber", guides: ["how-to-unclog-a-toilet", "sewer-backup-vs-clog", "toilet-wont-flush"] },
  "toilet-leaking-from-tank": { service: "toilet-leak", guides: ["toilet-leaking-at-base", "toilet-runs-by-itself", "when-to-replace-vs-repair"] },
  "toilet-installation-cost": { service: "toilet-install", guides: ["when-to-replace-vs-repair", "toilet-leaking-at-base", "why-toilet-keeps-clogging"] },
};

export function relatedGuides(slug: string): Guide[] {
  return (GUIDE_LINKS[slug]?.guides ?? [])
    .map((g) => getGuide(g))
    .filter((g): g is Guide => Boolean(g));
}

/** Guides whose fix is this service, for the service page. */
export function guidesForService(serviceSlug: string): Guide[] {
  const extra: Record<string, string[]> = {
    "toilet-install": ["when-to-replace-vs-repair"],
    "toilet-replacement": ["toilet-installation-cost"],
    "emergency-plumber": ["sewer-backup-vs-clog", "how-to-unclog-a-toilet"],
  };
  const slugs = [
    ...Object.entries(GUIDE_LINKS)
      .filter(([, v]) => v.service === serviceSlug)
      .map(([k]) => k),
    ...(extra[serviceSlug] ?? []),
  ];
  return [...new Set(slugs)]
    .map((g) => getGuide(g))
    .filter((g): g is Guide => Boolean(g));
}

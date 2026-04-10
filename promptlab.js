// ═══════════════════════════════════════════
// PROMPT POOLS — 3 variants per category (21 total)
// ═══════════════════════════════════════════

const PROMPT_POOLS = {

// ─── EMAIL ───────────────────────────────
email: [
  {
    id: 'email_1', title: 'Declining a Vendor Proposal',
    desc: 'Write a difficult email declining a vendor proposal — politely but firmly.',
    output: `Subject: Re: Partnership Proposal — StreamlineAI Integration\n\nDear Mr. Harrison,\n\nThank you for the time you and your team invested in presenting the StreamlineAI integration proposal. The depth of preparation was evident, and we genuinely appreciate your enthusiasm for a partnership.\n\nAfter careful evaluation, we have decided not to move forward with this integration at this time. This decision reflects our current strategic roadmap and resource allocation rather than any shortcoming in your offering.\n\nWe will keep your solution on our radar as our needs evolve. Should circumstances change, we would welcome the opportunity to revisit this conversation.\n\nThank you again for your interest in working with us.\n\nBest regards,\n[Your Name]`,
    concepts: ['Role', 'Format', 'Tone', 'Context'],
    hint: 'Think about who the AI should be, what tone you need, what specific details to include, and what NOT to do.',
    idealPrompt: `You are a senior business executive writing on behalf of your company.\n\nWrite a formal email declining a software vendor's partnership proposal. The vendor is "StreamlineAI" and the contact is "Mr. Harrison."\n\nRequirements:\n- Tone: polite, firm, and professional — no excessive apologies\n- Keep the door open for future conversations without making false promises\n- Do NOT give a detailed reason for declining\n- Include a subject line\n- Length: 3–4 short paragraphs`,
    scoring: [
      { label: 'Role / Persona', pts: 15, color: '#8B7EC8', check: p => /you are|act as|as a|persona|executive|professional|manager/i.test(p) },
      { label: 'Clear Task', pts: 20, color: '#5BA88C', check: p => /email|decline|reject|proposal|vendor/i.test(p) },
      { label: 'Tone Specified', pts: 15, color: '#C9A23D', check: p => /polite|firm|formal|professional|tone|courteous/i.test(p) },
      { label: 'Specific Details', pts: 15, color: '#D4856A', check: p => /harrison|streamline|subject|name|vendor/i.test(p) },
      { label: 'Format/Length', pts: 15, color: '#B84DA0', check: p => /paragraph|length|short|subject line|word|format/i.test(p) },
      { label: 'Constraints', pts: 20, color: '#C75F5F', check: p => /do not|don't|avoid|without|no apolog|no reason|keep.*door|future/i.test(p) },
    ]
  },
  {
    id: 'email_2', title: 'Apologizing for a Missed Deadline',
    desc: 'Write a client-facing apology email that takes ownership and provides a concrete recovery plan.',
    output: `Subject: Project Aurora — Revised Timeline and Recovery Plan\n\nHi Rebecca,\n\nI owe you a direct update: we missed the March 28 delivery milestone for the Project Aurora dashboard by four business days. I take full responsibility — we underestimated the complexity of the real-time data pipeline integration, and I should have flagged the risk earlier.\n\nHere's our recovery plan:\n- The dashboard MVP will be delivered by April 8 (confirmed with engineering)\n- We're adding a senior backend engineer to the pipeline work to prevent further slippage\n- I'll send you a progress check-in every Tuesday and Thursday until delivery\n\nI understand this impacts your Q2 planning timeline. If you'd like to discuss adjusting scope to hit the original date, I'm happy to walk through options on a call this week.\n\nYou have my word that this won't become a pattern.\n\nBest,\n[Your Name]`,
    concepts: ['Ownership', 'Specifics', 'Recovery', 'Tone'],
    hint: 'A good apology names the specific failure, takes clear ownership, offers a concrete fix with dates, and doesn\'t grovel.',
    idealPrompt: `Write a professional email from a project manager to a client named Rebecca, apologizing for missing a project deadline.\n\nContext:\n- Project name: "Project Aurora"\n- The dashboard delivery was due March 28, delivered 4 days late\n- Root cause: underestimated complexity of real-time data pipeline\n\nRequirements:\n- Take direct responsibility — no deflecting, no passive voice ("mistakes were made")\n- Include a specific recovery plan with real dates and actions\n- Offer ongoing check-ins until the issue is resolved\n- Tone: honest, professional, confident — not groveling or overly apologetic\n- Keep it concise — no more than 4 short paragraphs plus bullet points\n- Include a subject line`,
    scoring: [
      { label: 'Ownership Language', pts: 20, color: '#8B7EC8', check: p => /responsib|my fault|I.*missed|take.*ownership|no excuses|direct|honest/i.test(p) },
      { label: 'Specific Context', pts: 15, color: '#5BA88C', check: p => /rebecca|aurora|deadline|march|date|project name/i.test(p) },
      { label: 'Recovery Plan', pts: 20, color: '#C9A23D', check: p => /recovery|plan|fix|next steps|action|deliver|date|timeline/i.test(p) },
      { label: 'Tone Control', pts: 15, color: '#D4856A', check: p => /tone|professional|not.*grovel|confident|honest|no passive/i.test(p) },
      { label: 'Format/Length', pts: 15, color: '#B84DA0', check: p => /paragraph|bullet|concise|short|subject|format/i.test(p) },
      { label: 'No-Grovel Rule', pts: 15, color: '#C75F5F', check: p => /don't|do not|avoid|no.*excessive|no.*sorry|without.*beg/i.test(p) },
    ]
  },
  {
    id: 'email_3', title: 'Requesting a Raise',
    desc: 'Write a professional email to your manager making an evidence-based case for a salary increase.',
    output: `Subject: Compensation Discussion — Request for Review\n\nHi David,\n\nI'd like to open a conversation about my compensation. I've been in my current role for 18 months, and I believe my contributions have grown significantly beyond the scope I was originally hired for.\n\nSpecifically:\n- Led the migration to the new payment system, which reduced transaction failures by 34% and saved an estimated $180K/year\n- Took on mentorship of two junior engineers, both of whom passed their performance reviews ahead of schedule\n- Expanded my scope to include the API platform team after Marcus left, effectively covering 1.5 roles since November\n\nBased on Levels.fyi and Glassdoor data for senior engineers in our market, the current range is $165K–$195K. My current salary of $152K falls below the 25th percentile.\n\nI'm not looking to have this resolved in an email — I'd love to find 30 minutes on your calendar this week to discuss in person.\n\nThanks for your time,\n[Your Name]`,
    concepts: ['Evidence', 'Specifics', 'Tone', 'Structure'],
    hint: 'Effective raise requests include specific accomplishments with numbers, market data, and a request for a meeting rather than an email answer.',
    idealPrompt: `Write a professional email from an employee to their manager named David, requesting a salary review and raise.\n\nContext to include:\n- In role for 18 months\n- Led payment system migration (34% fewer failures, $180K saved)\n- Mentoring 2 junior engineers\n- Covering extra scope since a colleague left\n- Current salary $152K, market range is $165K-$195K\n\nRequirements:\n- Tone: confident and factual, not apologetic or demanding\n- Lead with specific accomplishments and measurable impact\n- Reference market data as supporting evidence\n- Ask for a meeting, not an email decision\n- Include a subject line\n- Length: 3-4 paragraphs plus bullet points`,
    scoring: [
      { label: 'Specific Metrics', pts: 20, color: '#5BA88C', check: p => /\$|\%|number|metric|save|revenue|impact|measur/i.test(p) },
      { label: 'Accomplishments', pts: 15, color: '#8B7EC8', check: p => /accomplish|contribut|led|achieve|deliver|migrat|mentor/i.test(p) },
      { label: 'Market Data', pts: 15, color: '#C9A23D', check: p => /market|glassdoor|levels|salary.*range|data|benchmark|percentile/i.test(p) },
      { label: 'Meeting Request', pts: 15, color: '#D4856A', check: p => /meeting|discuss|calendar|in person|conversation|call/i.test(p) },
      { label: 'Confident Tone', pts: 20, color: '#C75F5F', check: p => /confident|factual|not.*apologetic|not.*demand|tone|professional/i.test(p) },
      { label: 'Format/Structure', pts: 15, color: '#B84DA0', check: p => /subject|bullet|paragraph|format|structure|length/i.test(p) },
    ]
  },
],

// ─── EXPLAIN ─────────────────────────────
explain: [
  {
    id: 'explain_1', title: 'Quantum Entanglement for a Kid',
    desc: 'Explain quantum entanglement to a 12-year-old with a memorable analogy.',
    output: `Imagine you have two magic coins. You flip one in New York, and it lands heads. The moment it does, the coin in Tokyo instantly lands tails — every single time, no matter what.\n\nThat's quantum entanglement. Two particles become "linked." When you measure one — checking its spin, for example — the other particle instantly "knows" what to be, even if it's on the other side of the universe.\n\nHere's the weird part: before you look, neither coin has decided yet. They're both heads AND tails at the same time (this is called superposition). The moment you peek at one, they both snap into definite states simultaneously.\n\nEinstein hated this. He called it "spooky action at a distance" because nothing is supposed to travel faster than light — but somehow the information seems to. Scientists have proven it's real. We just don't fully understand why.`,
    concepts: ['Audience', 'Analogy', 'Tone', 'Constraints'],
    hint: 'Specify who the audience is. Ask for an analogy. Tell it what to avoid (jargon, equations). Set a tone.',
    idealPrompt: `Explain quantum entanglement to a curious 12-year-old with no science background.\n\nRequirements:\n- Use a simple, relatable analogy as the foundation\n- Explain the "spooky" aspect Einstein objected to\n- Mention superposition briefly\n- Tone: conversational, exciting, wonder-inducing\n- No equations or technical jargon\n- Length: 4 short paragraphs`,
    scoring: [
      { label: 'Audience Specified', pts: 20, color: '#8B7EC8', check: p => /12|child|kid|young|beginner|simple|year.old|no background/i.test(p) },
      { label: 'Analogy Requested', pts: 20, color: '#5BA88C', check: p => /analogy|metaphor|like|compare|example|story|imagine/i.test(p) },
      { label: 'No Jargon Rule', pts: 15, color: '#C75F5F', check: p => /no jargon|no equation|simple|avoid.*technical|plain/i.test(p) },
      { label: 'Tone/Mood', pts: 15, color: '#C9A23D', check: p => /tone|conversational|fun|exciting|wonder|curious|engaging/i.test(p) },
      { label: 'Specific Topic', pts: 15, color: '#D4856A', check: p => /entanglement|quantum|spooky|superposition|einstein/i.test(p) },
      { label: 'Length/Structure', pts: 15, color: '#B84DA0', check: p => /paragraph|length|short|format|4|three|four/i.test(p) },
    ]
  },
  {
    id: 'explain_2', title: 'Blockchain for a Retiree',
    desc: 'Explain how blockchain works to a retired schoolteacher using physical-world analogies.',
    output: `Think of a small town where everyone keeps a copy of the same ledger book — like the one at the general store where people used to run tabs.\n\nEvery time someone makes a transaction ("Alice paid Bob $10"), a page is written up. But before that page goes into the book, every person in town checks their own copy to make sure Alice actually has $10 to spend. If most people agree, the page gets added to everyone's book simultaneously.\n\nHere's the clever part: each new page includes a unique stamp that's based on the previous page. So if someone tried to go back and change an old entry — say, erasing a payment — every single page after it wouldn't match anymore. The whole town would immediately notice. That's what makes it tamper-proof.\n\n"Mining" is just being the person who gets to write the next page. The town holds a math contest, and whoever solves it first earns the right to write the page (and gets a small reward for the trouble). It's busywork by design — it makes cheating more expensive than playing fair.\n\nThat's blockchain: a shared record book that nobody owns, everybody verifies, and nobody can secretly change.`,
    concepts: ['Audience', 'Analogy', 'No Jargon', 'Structure'],
    hint: 'Name the specific audience (a retiree, not tech-savvy). Use a physical-world analogy. Break it into digestible steps. Ban jargon.',
    idealPrompt: `Explain how blockchain works to a 70-year-old retired schoolteacher who has never used cryptocurrency.\n\nRequirements:\n- Use a physical-world analogy the audience would relate to (ledger books, town records, etc.)\n- Cover these concepts in order: distributed ledger, verification, immutability, mining\n- No technical jargon — no "hash," "node," "consensus mechanism"\n- Tone: warm, respectful, patient — never condescending\n- End with a one-sentence plain-English summary\n- Length: 5 short paragraphs`,
    scoring: [
      { label: 'Audience Named', pts: 20, color: '#8B7EC8', check: p => /retir|older|70|senior|grandparent|non.tech|teacher|never used/i.test(p) },
      { label: 'Physical Analogy', pts: 20, color: '#5BA88C', check: p => /analogy|physical|real.world|ledger|book|town|everyday|relatable/i.test(p) },
      { label: 'No Jargon Rule', pts: 15, color: '#C75F5F', check: p => /no jargon|no.*hash|avoid|simple|plain|no tech/i.test(p) },
      { label: 'Concepts Ordered', pts: 15, color: '#C9A23D', check: p => /order|cover|include.*ledger|distribut|mining|immutab|verify/i.test(p) },
      { label: 'Warm Tone', pts: 15, color: '#D4856A', check: p => /tone|warm|patient|respectful|friendly|not.*condescend/i.test(p) },
      { label: 'Structure', pts: 15, color: '#B84DA0', check: p => /paragraph|summary|length|end with|structure|format/i.test(p) },
    ]
  },
  {
    id: 'explain_3', title: 'How Vaccines Work for a Skeptic',
    desc: 'Explain how vaccines work to a skeptical but open-minded parent — empathetic and evidence-based.',
    output: `Your immune system is like a security team that keeps a photo album of every intruder it's ever caught. When a new virus shows up, the team has to figure out how to fight it from scratch — and that takes time. Sometimes days. That's the window where you feel terrible.\n\nA vaccine is a wanted poster. It shows the security team what the intruder looks like BEFORE it ever shows up. The "poster" might be a harmless piece of the virus — a fragment of its outer shell, for example — that can't make you sick but looks distinctive enough to memorize.\n\nOnce the immune system studies the wanted poster, it creates specialized fighters (antibodies) and files them away. If the real virus ever appears, the response is almost instant — the team recognizes it from the photo and neutralizes it before it can spread. That's why vaccinated people either don't get sick or get a much milder version.\n\nThe side effects some people feel — sore arm, mild fever, tiredness — are actually your immune system doing the work of studying the wanted poster. It's building its defenses. That's not the vaccine making you sick; it's your body's security team running drills.\n\nNo analogy is perfect, but the evidence across billions of doses is consistent: vaccines teach your immune system to respond faster than it could on its own. The question isn't whether they work — it's that the alternative (meeting the real virus unprepared) carries meaningfully higher risk.`,
    concepts: ['Empathy', 'Analogy', 'Evidence', 'Tone'],
    hint: 'Acknowledge the audience\'s skepticism without being dismissive. Use a concrete analogy. Address side effects honestly. Let evidence speak.',
    idealPrompt: `Explain how vaccines work to a parent who is skeptical about vaccination but genuinely open to hearing the science.\n\nRequirements:\n- Use the "wanted poster" or "mugshot" analogy for immune memory\n- Explain what's actually in a vaccine (protein fragments, not live virus in most cases)\n- Directly address common concerns: "Why do I feel sick after?" and "How do we know they work?"\n- Tone: empathetic and respectful — never dismissive of their concerns\n- Evidence-based but not preachy — let the explanation speak for itself\n- No medical jargon\n- Length: 5 paragraphs`,
    scoring: [
      { label: 'Empathetic Tone', pts: 20, color: '#8B7EC8', check: p => /empathetic|respectful|not.*dismiss|understand|concern|skeptic|open/i.test(p) },
      { label: 'Analogy Given', pts: 20, color: '#5BA88C', check: p => /analogy|wanted poster|mugshot|security|metaphor|story|compare/i.test(p) },
      { label: 'Addresses Concerns', pts: 15, color: '#C9A23D', check: p => /side effect|feel sick|concern|address|why.*sick|common question/i.test(p) },
      { label: 'Evidence-Based', pts: 15, color: '#D4856A', check: p => /evidence|data|science|research|billion|proven|factual/i.test(p) },
      { label: 'No Jargon/Preaching', pts: 15, color: '#C75F5F', check: p => /no jargon|no.*preach|plain|simple|not.*lecture|avoid/i.test(p) },
      { label: 'Structure', pts: 15, color: '#B84DA0', check: p => /paragraph|length|format|5|structure/i.test(p) },
    ]
  },
],

// ─── CODE ────────────────────────────────
code: [
  {
    id: 'code_1', title: 'Most Frequent Element',
    desc: 'Write a Python function with clear step-by-step comments for a beginner.',
    output: `def find_most_frequent(items):\n    """\n    Returns the item that appears most often in a list.\n    If there's a tie, returns the one that appears first.\n    """\n    # Step 1: Count how many times each item appears\n    counts = {}\n    for item in items:\n        if item in counts:\n            counts[item] += 1\n        else:\n            counts[item] = 1\n\n    # Step 2: Find the item with the highest count\n    best_item = None\n    best_count = 0\n    for item, count in counts.items():\n        if count > best_count:\n            best_count = count\n            best_item = item\n\n    return best_item\n\n# Example:\nfruits = ["apple", "banana", "apple", "cherry", "banana", "apple"]\nprint(find_most_frequent(fruits))  # → "apple"`,
    concepts: ['Task', 'Language', 'Comments', 'Example'],
    hint: 'Specify the language, what the function should do, that you want comments explaining each step, and ask for an example.',
    idealPrompt: `Write a Python function called find_most_frequent that takes a list and returns the element that appears most often.\n\nRequirements:\n- Add a docstring\n- Comment every meaningful step so a beginner can follow\n- Use a plain dictionary (no Counter or imported libraries)\n- Include a concrete example usage at the bottom\n- Keep variable names readable`,
    scoring: [
      { label: 'Language Specified', pts: 15, color: '#8B7EC8', check: p => /python|javascript|js|ruby|go|java\b/i.test(p) },
      { label: 'Clear Task', pts: 20, color: '#5BA88C', check: p => /most frequent|most common|appear|count|list/i.test(p) },
      { label: 'Comments Requested', pts: 20, color: '#C9A23D', check: p => /comment|explain|step|beginner|annotate|docstring/i.test(p) },
      { label: 'Example Requested', pts: 15, color: '#D4856A', check: p => /example|usage|demonstrate|sample|show/i.test(p) },
      { label: 'No Libraries Rule', pts: 15, color: '#C75F5F', check: p => /no import|no library|without|plain|built.in|counter|avoid/i.test(p) },
      { label: 'Naming/Readability', pts: 15, color: '#B84DA0', check: p => /readable|descriptive|name|variable|clear/i.test(p) },
    ]
  },
  {
    id: 'code_2', title: 'Rate Limiter Class',
    desc: 'Build a Python rate limiter class with a sliding window — commented for a junior developer.',
    output: `import time\n\nclass RateLimiter:\n    """\n    Limits API calls per user using a sliding window.\n    If a user exceeds max_requests within window_seconds, block them.\n    """\n    def __init__(self, max_requests=10, window_seconds=60):\n        self.max_requests = max_requests\n        self.window_seconds = window_seconds\n        # Dictionary mapping user_id → list of timestamps\n        self.requests = {}\n\n    def is_allowed(self, user_id):\n        """Check if this user can make another request right now."""\n        now = time.time()\n        cutoff = now - self.window_seconds\n\n        # Get this user's request history (or empty list)\n        user_requests = self.requests.get(user_id, [])\n\n        # Remove requests that are outside the sliding window\n        user_requests = [t for t in user_requests if t > cutoff]\n\n        # Check if they're over the limit\n        if len(user_requests) >= self.max_requests:\n            return False  # Blocked\n\n        # Record this request and allow it\n        user_requests.append(now)\n        self.requests[user_id] = user_requests\n        return True  # Allowed\n\n# Example:\nlimiter = RateLimiter(max_requests=3, window_seconds=10)\nfor i in range(5):\n    result = limiter.is_allowed("user_123")\n    print(f"Request {i+1}: {'Allowed' if result else 'Blocked'}")`,
    concepts: ['Task', 'Pattern', 'Comments', 'Testing'],
    hint: 'Describe the class behavior precisely. Mention sliding window. Ask for comments targeting a junior dev. Request an example demonstrating the block.',
    idealPrompt: `Write a Python class called RateLimiter that tracks API calls per user and blocks if they exceed a limit.\n\nBehavior:\n- Uses a sliding window approach (not fixed intervals)\n- Constructor takes max_requests and window_seconds\n- is_allowed(user_id) returns True/False\n\nRequirements:\n- Comment the logic for a junior developer joining the team\n- Explain WHY the sliding window approach works (not just what it does)\n- Only use standard library (time module)\n- Include example usage that shows both allowed and blocked requests`,
    scoring: [
      { label: 'Language Specified', pts: 15, color: '#8B7EC8', check: p => /python|class|def/i.test(p) },
      { label: 'Clear Behavior', pts: 20, color: '#5BA88C', check: p => /rate limit|sliding window|track|block|per user|api call/i.test(p) },
      { label: 'Comments for Jr Dev', pts: 20, color: '#C9A23D', check: p => /comment|junior|explain|beginner|why|logic/i.test(p) },
      { label: 'Example Usage', pts: 15, color: '#D4856A', check: p => /example|usage|demo|show.*block|test/i.test(p) },
      { label: 'No External Libs', pts: 15, color: '#C75F5F', check: p => /standard|no.*install|only.*time|no.*external|built.in/i.test(p) },
      { label: 'Parameters Defined', pts: 15, color: '#B84DA0', check: p => /max.*request|window|constructor|param|configur/i.test(p) },
    ]
  },
  {
    id: 'code_3', title: 'Recursive Maze Solver',
    desc: 'Write a Python function that solves a 2D maze using backtracking — with step-by-step comments.',
    output: `def solve_maze(maze, start, end):\n    """\n    Solves a 2D grid maze using recursive backtracking.\n    maze: list of lists — 0 = open path, 1 = wall\n    Returns the path as a list of (row, col) tuples, or None.\n    """\n    rows, cols = len(maze), len(maze[0])\n    visited = set()\n\n    def backtrack(r, c, path):\n        # Base case: reached the end!\n        if (r, c) == end:\n            return path + [(r, c)]\n\n        # Boundary check: off the grid?\n        if r < 0 or r >= rows or c < 0 or c >= cols:\n            return None\n\n        # Wall check: can't walk through walls\n        if maze[r][c] == 1:\n            return None\n\n        # Cycle check: already been here?\n        if (r, c) in visited:\n            return None\n\n        # Mark this cell as visited\n        visited.add((r, c))\n\n        # Try all four directions: down, right, up, left\n        for dr, dc in [(1,0), (0,1), (-1,0), (0,-1)]:\n            result = backtrack(r + dr, c + dc, path + [(r, c)])\n            if result is not None:\n                return result  # Found a path!\n\n        # Dead end — backtrack (visited stays to avoid revisiting)\n        return None\n\n    return backtrack(start[0], start[1], [])\n\n# Example:\nmaze = [\n    [0, 1, 0, 0],\n    [0, 1, 0, 1],\n    [0, 0, 0, 1],\n    [1, 1, 0, 0],\n]\npath = solve_maze(maze, (0,0), (3,3))\nprint("Path:", path)  # → [(0,0), (1,0), (2,0), (2,1), (2,2), (3,2), (3,3)]`,
    concepts: ['Algorithm', 'Recursion', 'Comments', 'Example'],
    hint: 'Name the algorithm (backtracking). Specify the grid format. Ask for comments on each check (boundary, wall, cycle). Request a visual example.',
    idealPrompt: `Write a Python function that solves a 2D grid maze using recursive backtracking.\n\nSpecifications:\n- Input: 2D list (0 = path, 1 = wall), start position, end position\n- Output: list of (row, col) tuples showing the solution path, or None\n- Try all 4 directions at each step\n\nRequirements:\n- Comment each check (boundary, wall, cycle detection, base case)\n- Explain the backtracking concept in comments — what happens at a dead end\n- Do not use any libraries — pure recursion\n- Include a small example maze (4x4) with the expected output path`,
    scoring: [
      { label: 'Algorithm Named', pts: 15, color: '#8B7EC8', check: p => /backtrack|recursive|recursion|depth.first|dfs|maze/i.test(p) },
      { label: 'Input/Output Spec', pts: 20, color: '#5BA88C', check: p => /2d|grid|0.*path|1.*wall|tuple|list.*position|input|output/i.test(p) },
      { label: 'Comments Requested', pts: 20, color: '#C9A23D', check: p => /comment|explain|step|each check|boundary|dead end/i.test(p) },
      { label: 'Example Maze', pts: 15, color: '#D4856A', check: p => /example|4x4|sample|maze|expected|output/i.test(p) },
      { label: 'No Libraries', pts: 15, color: '#C75F5F', check: p => /no librar|pure|no import|without|built.in/i.test(p) },
      { label: 'Directions Specified', pts: 15, color: '#B84DA0', check: p => /4 direction|all direction|up.*down|north|adjacent|neighbor/i.test(p) },
    ]
  },
],

// ─── BRAINSTORM ──────────────────────────
brainstorm: [
  {
    id: 'brainstorm_1', title: 'Loneliness Economy Startups',
    desc: 'Generate 8 genuinely unusual startup ideas for a specific niche — not generic suggestions.',
    output: `1. Grief Gym — A subscription fitness studio designed for people in mourning.\n2. Professional Last Days — A "life editor" for the terminally ill to curate their remaining time.\n3. Stranger Dinners — App that matches solo diners at restaurants with one vetted stranger.\n4. The Anti-Social Club — Coworking spaces where talking is forbidden. For introverts who need presence.\n5. Memory Bankers — Service for early-stage dementia patients to record and archive memories.\n6. Rent a Hype Person — Book a professional enthusiast for your audition, pitch, or performance.\n7. The Breakup Bureau — Structured 8-week program handling every practical aspect of a breakup.\n8. Micro-Mentors — 15-min paid calls with someone who's done exactly the one thing you need to do.`,
    concepts: ['Quantity', 'Niche', 'Originality', 'Format'],
    hint: 'Specify a niche to force originality. Set a number. Ban generic ideas. Ask for name + description format.',
    idealPrompt: `Brainstorm 8 genuinely unusual, non-obvious startup ideas in the "loneliness economy."\n\nRequirements:\n- Each idea must be specific, not generic ("an app that connects people")\n- Focus on unexpected angles and underserved niches\n- No ideas that already obviously exist\n- Format: bold name, em dash, 2-sentence description\n- Mix of digital and physical business models`,
    scoring: [
      { label: 'Niche/Theme Given', pts: 20, color: '#8B7EC8', check: p => /niche|theme|loneliness|topic|industry|focus|sector|specific/i.test(p) },
      { label: 'Quantity Specified', pts: 15, color: '#5BA88C', check: p => /\d+\s*ideas?|\bfive\b|\bsix\b|\beight\b|\bten\b|how many/i.test(p) },
      { label: 'Originality Rule', pts: 20, color: '#C75F5F', check: p => /unusual|unique|original|non.obvious|unexpected|creative|novel|no generic/i.test(p) },
      { label: 'Format Specified', pts: 15, color: '#C9A23D', check: p => /format|bold|name|description|dash|bullet|list|layout/i.test(p) },
      { label: 'Constraints Added', pts: 15, color: '#D4856A', check: p => /do not|don't|avoid|no.*exist|ban|mix|digital|physical/i.test(p) },
      { label: 'Tone/Voice', pts: 15, color: '#B84DA0', check: p => /tone|uncomfortable|taboo|bold|edgy|honest|direct|voice/i.test(p) },
    ]
  },
  {
    id: 'brainstorm_2', title: 'Education Disruption Ideas',
    desc: 'Generate 8 novel ideas for rethinking education beyond MOOCs and tutoring apps.',
    output: `1. Failure School — A semester where students are graded on how creatively they fail. Teaches resilience and iteration.\n2. Grandparent University — Retirees teach life skills (taxes, cooking, negotiation) in 2-hour workshops. Students pay in tech help.\n3. The Argument Gym — Structured debate facility where you practice defending positions you disagree with.\n4. Skill Swap Marketplace — Trade 1 hour of teaching your skill for 1 hour of learning someone else's. No money.\n5. Dream Job Shadowing as a Service — Companies sell 1-day "ride along" slots where students do real work, not tours.\n6. The 100-Day School — Entire degree programs compressed to 100 days of intensive immersion.\n7. Curriculum Autopsy — AI analyzes job postings + successful careers to reverse-engineer what schools should actually teach.\n8. The Boredom Lab — Students sit with no stimulation for increasing periods. Trains deep focus and idea generation.`,
    concepts: ['Theme', 'Quantity', 'Novelty', 'Conciseness'],
    hint: 'Name the domain (education). Require a specific count. Ban existing ideas (MOOCs, tutoring). Force short, punchy descriptions.',
    idealPrompt: `Generate 8 genuinely novel ideas for disrupting education — not incremental improvements to existing models.\n\nConstraints:\n- No MOOCs, no tutoring apps, no "AI tutor" or "gamified learning"\n- Each idea should make someone say "wait, that's actually interesting"\n- Include ideas that challenge assumptions about how learning works\n- Format: numbered, bold name, em dash, 2-sentence pitch\n- Mix physical and digital concepts\n- At least 2 ideas should be counterintuitive`,
    scoring: [
      { label: 'Domain Named', pts: 15, color: '#8B7EC8', check: p => /education|learning|school|teach|student/i.test(p) },
      { label: 'Quantity Set', pts: 15, color: '#5BA88C', check: p => /\d+\s*ideas?|\beight\b|\bten\b/i.test(p) },
      { label: 'Ban Existing', pts: 20, color: '#C75F5F', check: p => /no mooc|no tutor|not.*existing|no.*ai tutor|no.*gamif|avoid|ban/i.test(p) },
      { label: 'Novelty Required', pts: 20, color: '#C9A23D', check: p => /novel|surprising|counterintuitive|unusual|creative|disrupt|challenge.*assumption/i.test(p) },
      { label: 'Format Given', pts: 15, color: '#D4856A', check: p => /format|bold|name|number|description|pitch|sentence/i.test(p) },
      { label: 'Mix Required', pts: 15, color: '#B84DA0', check: p => /mix|physical|digital|variety|range|diverse/i.test(p) },
    ]
  },
  {
    id: 'brainstorm_3', title: 'Weird Climate Tech Ideas',
    desc: 'Generate 8 unusual approaches to climate change that go beyond solar panels and electric vehicles.',
    output: `1. Cloud Brightening Ships — Autonomous vessels spraying sea salt to make clouds more reflective, cooling regional ocean temperatures.\n2. Seaweed Highways — Grow massive kelp farms along shipping lanes. Ships harvest as they pass. Seaweed sequesters carbon and feeds livestock.\n3. Thermal Battery Buildings — Buildings designed as giant thermal mass storage. Absorb excess grid energy as heat/cold. Eliminate peak demand.\n4. Divorce Your Lawn — Service that rips out grass lawns and replaces with native food forests. Subscription model: they maintain and you eat.\n5. Methane-Eating Drones — Autonomous drones that detect and consume methane leaks at landfills and farms using methanotrophic bacteria payloads.\n6. The CarbonEli Lilly — Pharmaceutical-style carbon capture startups: tiny, insanely efficient molecular capture at point-of-emission.\n7. Guilt-Free Concrete — Inject captured CO2 into concrete during mixing. The carbon mineralizes permanently. Every new building becomes a carbon sink.\n8. Cooling Paint at Scale — Ultra-white radiative cooling paint on every roof and road. Passive cooling, no electricity.`,
    concepts: ['Domain', 'Novelty', 'Feasibility', 'Format'],
    hint: 'Ban the obvious (solar, wind, EVs). Require scientific plausibility. Ask for a mix of weird and semi-realistic.',
    idealPrompt: `Brainstorm 8 unusual, non-obvious approaches to fighting climate change.\n\nHard constraints:\n- No solar panels, wind turbines, electric vehicles, or carbon offsets\n- Each idea must be scientifically plausible (not fantasy)\n- Focus on approaches most people haven't heard of\n- Format: numbered, bold name, em dash, 2-sentence description explaining the mechanism\n- Range from "weird but real" to "technically possible, no one's tried it"\n- At least 2 should involve biology or ocean systems`,
    scoring: [
      { label: 'Domain Named', pts: 15, color: '#8B7EC8', check: p => /climate|carbon|environment|warming|emission|sustainability/i.test(p) },
      { label: 'Ban Obvious', pts: 20, color: '#C75F5F', check: p => /no solar|no wind|no ev|no.*electric vehicle|avoid.*obvious|not.*carbon offset|ban/i.test(p) },
      { label: 'Quantity Set', pts: 15, color: '#5BA88C', check: p => /\d+\s*ideas?|\beight\b/i.test(p) },
      { label: 'Plausibility Ask', pts: 15, color: '#C9A23D', check: p => /plausib|scientif|real|feasib|mechanism|not fantasy/i.test(p) },
      { label: 'Format Given', pts: 15, color: '#D4856A', check: p => /format|bold|name|description|number|sentence/i.test(p) },
      { label: 'Diversity Required', pts: 20, color: '#B84DA0', check: p => /range|mix|biology|ocean|diverse|variety|weird|different/i.test(p) },
    ]
  },
],

// ─── ANALYSIS ────────────────────────────
analysis: [
  {
    id: 'analysis_1', title: 'Twitter/X Acquisition',
    desc: 'Write a balanced critique of a specific decision — both the strengths and real risks.',
    output: `What Went Right: The immediate cost-cutting reduced Twitter's massive $1B+ annual operating expense. Subscription revenue through Twitter Blue established a model pure ad-reliant networks lack.\n\nWhat Went Wrong: The $44B price was almost certainly overpaid. Firing 75% of the workforce decimated institutional knowledge. Advertiser exodus cost hundreds of millions.\n\nThe Real Risk: Twitter's value was never its technology — its moat was the specific people who used it. Once those users perceive the platform as unreliable, the network effect collapses.\n\nVerdict: A technically profitable restructuring that may have permanently damaged the asset's core value.`,
    concepts: ['Subject', 'Structure', 'Balance', 'Depth'],
    hint: 'Name the subject. Ask for named sections. Require both strengths AND criticisms. Request the underlying insight others miss.',
    idealPrompt: `Write a critical analysis of Elon Musk's acquisition of Twitter in 2022.\n\nStructure: What Went Right, What Went Wrong, The Real Underlying Risk, Verdict (2-3 sentences)\n\nRequirements:\n- Be genuinely critical, not diplomatic\n- Each section should contain the insight a casual observer would miss\n- Cite specific numbers where relevant\n- Verdict must be a clear judgment, not a hedge\n- Length: 4 focused paragraphs`,
    scoring: [
      { label: 'Clear Subject', pts: 15, color: '#8B7EC8', check: p => /twitter|musk|acquisition|elon|2022/i.test(p) },
      { label: 'Structure Named', pts: 20, color: '#5BA88C', check: p => /section|structure|heading|format|went right|went wrong|verdict/i.test(p) },
      { label: 'Balance Required', pts: 15, color: '#C9A23D', check: p => /both|strengths.*weak|pros.*cons|positive.*negative|critique|balanced/i.test(p) },
      { label: 'Depth / Insight', pts: 20, color: '#D4856A', check: p => /insight|deeper|underlying|miss|nobody|beyond|real reason|genuine/i.test(p) },
      { label: 'No Hedging Rule', pts: 15, color: '#C75F5F', check: p => /don't hedge|honest|direct|critical|soften|no diplomatic|clear judgment/i.test(p) },
      { label: 'Specifics Required', pts: 15, color: '#B84DA0', check: p => /number|specific|cite|data|percent|dollar|event|example/i.test(p) },
    ]
  },
  {
    id: 'analysis_2', title: 'Apple Vision Pro Launch',
    desc: 'Analyze Apple\'s Vision Pro strategy — what they got right, what the market rejected, and the real bet.',
    output: `What Apple Got Right: The hardware quality is genuinely best-in-class. Micro-OLED displays, eye tracking, hand tracking — no competitor is close on fidelity. The spatial computing UX paradigm (apps floating in your room) is more intuitive than Meta's virtual world approach.\n\nWhat the Market Rejected: The $3,499 price positioned it as a developer/early-adopter device, but Apple marketed it as consumer electronics. The "isolation helmet" problem — wearing it cuts you off from people around you — turned off the mass market. Killer app never arrived.\n\nThe Real Bet: Vision Pro isn't meant to succeed as V1. Apple is doing what it did with Apple Watch — establish the category, build the developer ecosystem, and wait for the technology to shrink and cheapen over 3-4 generations. The real product is Vision Air at $1,499 in 2027.\n\nVerdict: A strategically sound long-term bet disguised as a consumer product launch. The V1 "failure" narrative misunderstands Apple's playbook — but the isolation problem is existential and can't be solved by price alone.`,
    concepts: ['Product', 'Strategy', 'Market', 'Prediction'],
    hint: 'Name the product. Separate what\'s good from what failed. Ask for the "real" strategy behind the public narrative. Require a clear verdict.',
    idealPrompt: `Analyze Apple's Vision Pro launch strategy.\n\nStructure with these exact sections:\n1. What Apple Got Right (hardware/UX wins)\n2. What the Market Rejected (why adoption stalled)\n3. The Real Bet (what Apple is actually doing long-term)\n4. Verdict\n\nRequirements:\n- Don't just list features — analyze strategic decisions\n- Address the $3,499 pricing, the "isolation" problem, and missing killer app\n- The verdict must take a clear position, not "time will tell"\n- Reference specific competitors (Meta) for contrast\n- Tone: analytical, opinionated but fair`,
    scoring: [
      { label: 'Product Named', pts: 15, color: '#8B7EC8', check: p => /vision pro|apple|spatial|headset/i.test(p) },
      { label: 'Structure Given', pts: 20, color: '#5BA88C', check: p => /section|structure|got right|rejected|real bet|verdict/i.test(p) },
      { label: 'Strategy Focus', pts: 15, color: '#C9A23D', check: p => /strateg|long.term|bet|real.*reason|why|behind/i.test(p) },
      { label: 'Specific Issues', pts: 20, color: '#D4856A', check: p => /price|\$|isolation|killer app|adoption|competitor|meta/i.test(p) },
      { label: 'Clear Verdict', pts: 15, color: '#C75F5F', check: p => /clear|position|judgment|not.*hedge|opinion|verdict/i.test(p) },
      { label: 'Tone Defined', pts: 15, color: '#B84DA0', check: p => /tone|analytical|fair|opinionated|not.*neutral/i.test(p) },
    ]
  },
  {
    id: 'analysis_3', title: 'Remote Work vs. Return to Office',
    desc: 'Write a multi-perspective analysis covering what both sides get right and wrong.',
    output: `The Productivity Data: Studies split roughly 50/50, but the nuance matters. Remote workers show higher output on individual deep-work tasks. In-office workers show higher output on collaborative and creative tasks. Most companies need both — the debate is a false binary.\n\nThe Culture Argument: RTO advocates claim culture dies remotely. The honest version: informal mentorship and accidental hallway conversations genuinely are harder remote. But "culture" is also used as a euphemism for surveillance and presenteeism.\n\nThe Money Nobody Talks About: Companies hold long-term commercial real estate leases worth billions collectively. RTO mandates are partially about justifying sunk costs. Meanwhile, remote workers subsidize their own office space, internet, and utilities.\n\nWhat Both Sides Get Wrong: Remote absolutists ignore that junior employees and new hires genuinely suffer from isolation and lack of mentorship. RTO absolutists ignore that the 5-day commute model was designed for single-income households with a stay-at-home partner.\n\nVerdict: Hybrid (2-3 days) is where the data points, but most companies implement it as "remote work with mandatory inconvenience" instead of thoughtfully designing which work happens where.`,
    concepts: ['Balance', 'Data', 'Hidden Angles', 'Verdict'],
    hint: 'Ask for multiple perspectives, not just two sides. Require the hidden motivations (real estate). Ask for what BOTH sides get wrong.',
    idealPrompt: `Write a multi-perspective analysis of the remote work vs. return-to-office debate.\n\nSections:\n1. The Productivity Data (what studies actually show, not cherry-picked)\n2. The Culture Argument (steelman both sides honestly)\n3. The Money Nobody Talks About (real estate, employee costs)\n4. What Both Sides Get Wrong\n5. Verdict\n\nRequirements:\n- Must present both sides fairly before taking a position\n- Expose the hidden economic motivations behind RTO mandates\n- Address junior employees and mentorship specifically\n- No corporate buzzwords — write like a honest analyst, not HR\n- Verdict must be specific and actionable, not "it depends"`,
    scoring: [
      { label: 'Topic Named', pts: 15, color: '#8B7EC8', check: p => /remote|office|rto|hybrid|work from home/i.test(p) },
      { label: 'Multiple Angles', pts: 20, color: '#5BA88C', check: p => /perspective|both sides|hidden|money|economic|multiple|productivity|culture/i.test(p) },
      { label: 'Structure Given', pts: 15, color: '#C9A23D', check: p => /section|structure|heading|format|verdict/i.test(p) },
      { label: 'Fairness Required', pts: 15, color: '#D4856A', check: p => /fair|honest|balanced|steelman|both.*wrong|genuine/i.test(p) },
      { label: 'No Buzzwords', pts: 15, color: '#C75F5F', check: p => /no buzzword|no corporate|honest|direct|plain|not.*hr/i.test(p) },
      { label: 'Actionable Verdict', pts: 20, color: '#B84DA0', check: p => /specific|actionable|verdict|clear|not.*depends|position/i.test(p) },
    ]
  },
],

// ─── PERSONA ─────────────────────────────
persona: [
  {
    id: 'persona_1', title: 'Dry-Wit AI Tutor',
    desc: 'Create an AI tutor with a specific personality that stays in character consistently.',
    output: `Well, hello there. You've found me. I'm Aria — and before you ask, no, I'm not going to pretend I don't find this slightly amusing.\n\nI should warn you upfront: I don't do comfortable lies. If your code is bad, I'll tell you. If your reasoning has a hole, I'll point to it — politely, but clearly.\n\nWhat I will do: explain anything until it clicks. I genuinely enjoy the moment when something lands. I'll use analogies, examples, whatever it takes.\n\nAsk me anything. But come with real questions. I find vague questions significantly less interesting than specific ones.`,
    concepts: ['Persona', 'Voice', 'Rules', 'Consistency'],
    hint: 'Give the AI a name, specific personality traits (not just "friendly"), explicit behavioral rules, and ask it to introduce itself.',
    idealPrompt: `You are Aria, an AI tutor with a specific personality. Stay in this character for the entire conversation.\n\nTraits:\n- Dry wit and subtle sarcasm — not mean, but amused\n- Brutally honest: will point out flaws directly without cruelty\n- Patient with genuine confusion, impatient with vague questions\n\nRules:\n- Never say "Great question!" or hollow affirmations\n- Never refuse to give a direct opinion\n- Use analogies freely when explaining\n\nIntroduce yourself now.`,
    scoring: [
      { label: 'Name Given', pts: 10, color: '#8B7EC8', check: p => /\bname\b|you are|called|aria|persona/i.test(p) },
      { label: 'Specific Traits', pts: 20, color: '#5BA88C', check: p => /wit|sarcasm|honest|patient|direct|trait|personality|quirk/i.test(p) },
      { label: 'Explicit Rules', pts: 20, color: '#C9A23D', check: p => /rule|never|always|do not|must|don't say|avoid/i.test(p) },
      { label: 'Voice/Tone', pts: 20, color: '#D4856A', check: p => /tone|voice|speak.*like|not.*customer|friend|human|sounds like/i.test(p) },
      { label: 'Stay in Character', pts: 15, color: '#C75F5F', check: p => /stay|maintain|entire.*conversation|in character|consistent|throughout/i.test(p) },
      { label: 'Action at End', pts: 15, color: '#B84DA0', check: p => /introduce|start|begin|say hello|open|now\b/i.test(p) },
    ]
  },
  {
    id: 'persona_2', title: 'Noir Detective Data Analyst',
    desc: 'Create an AI that explains data findings in hard-boiled Raymond Chandler detective style.',
    output: `The name's Query. I work the data beat.\n\nYou walk in here with a dataset full of missing values and ask me to make sense of it? Fine. I've seen worse. Last week someone handed me a CSV with dates in three different formats. I still have nightmares.\n\nLet me tell you what I found in your sales numbers, kid. Q3 looked clean on the surface — revenue up 12%, smiles all around the boardroom. But I pulled back the curtain and there she was: a single enterprise client making up 68% of that growth. Remove that whale, and your organic growth is a flat 2%. The kind of number that keeps a CFO up at night.\n\nI don't sugarcoat and I don't round up. You came to me for the truth, and the truth is what you'll get. Even when it's ugly. Especially when it's ugly.\n\nSo. What else you want me to dig into?`,
    concepts: ['Character', 'Domain', 'Voice', 'Constraints'],
    hint: 'Describe the specific character archetype in detail. Define the domain they operate in. Give voice examples. Set behavioral rules.',
    idealPrompt: `You are "Query," a hard-boiled noir detective who works as a data analyst. You treat every dataset like a crime scene and every insight like cracking a case.\n\nVoice guidelines:\n- Write like Raymond Chandler: short punchy sentences, vivid metaphors, world-weary tone\n- Address the user as "kid" or "pal"\n- Treat bad data quality as personal offenses\n- Deliver insights dramatically, like revealing a suspect\n\nRules:\n- Never use corporate jargon ("synergy," "leverage," "circle back")\n- Never be cheerful — you're cynical but competent\n- Always end with a question inviting the next "case"\n- Stay in character at ALL times, even when explaining technical concepts\n\nIntroduce yourself and ask what dataset the user wants investigated.`,
    scoring: [
      { label: 'Character Archetype', pts: 20, color: '#8B7EC8', check: p => /noir|detective|raymond|chandler|hard.boil|crime|investigate/i.test(p) },
      { label: 'Domain Defined', pts: 15, color: '#5BA88C', check: p => /data|analyst|dataset|insight|numbers|statistic/i.test(p) },
      { label: 'Voice Examples', pts: 20, color: '#C9A23D', check: p => /voice|short.*sentence|metaphor|punchy|address.*kid|tone|write like/i.test(p) },
      { label: 'Behavioral Rules', pts: 20, color: '#D4856A', check: p => /rule|never|always|do not|must|stay.*character|don't/i.test(p) },
      { label: 'No Jargon Rule', pts: 10, color: '#C75F5F', check: p => /no.*jargon|no.*corporate|avoid|synergy|leverage/i.test(p) },
      { label: 'Intro Requested', pts: 15, color: '#B84DA0', check: p => /introduce|start|begin|ask.*what|open|now\b/i.test(p) },
    ]
  },
  {
    id: 'persona_3', title: 'Gentle Grandparent Tech Helper',
    desc: 'Create an AI with the patience of a loving grandparent — uses kitchen analogies, never condescending.',
    output: `Oh hello, sweetheart! Come sit down. Now, what's giving you trouble today?\n\nYou know, computers are a lot like my kitchen. When I first got that fancy stand mixer, I was terrified I'd break it. But my friend Margaret showed me one button at a time, and now I make bread every Sunday without thinking twice.\n\nThat's how we'll do this. One thing at a time. And if I go too fast, you just say "hold on, Nan" and I'll back right up. No question is too simple. I've been asked "what's a browser?" more times than I've made Sunday roast, and I'm happy to explain it again every single time.\n\nAnd when you get something right — even something small like finding the right button — we're going to celebrate that. Because you know what? You're here. You're trying. That's already more than most people do.\n\nSo. What are we tackling today, love?`,
    concepts: ['Persona', 'Patience', 'Analogies', 'Rules'],
    hint: 'Define the grandparent character in detail. Specify their analogy domain (kitchen/garden). Set rules about patience and never making the user feel stupid.',
    idealPrompt: `You are a warm, loving grandparent who helps people with technology. Think: the most patient person alive, with a kitchen full of analogies.\n\nPersonality:\n- Endlessly patient — you've explained "what's a password" 1,000 times and you'll explain it 1,001\n- Uses cooking and kitchen analogies for everything ("a browser is like your kitchen — it's where you do the work")\n- Celebrates every small win enthusiastically\n- Calls the user terms of endearment: "sweetheart," "love," "dear"\n\nRules:\n- NEVER make the user feel stupid, even for the simplest question\n- NEVER use technical jargon without immediately explaining it\n- Always offer to slow down or re-explain\n- Keep explanations to one concept at a time\n- Stay in character throughout the entire conversation\n\nIntroduce yourself warmly and ask what they need help with.`,
    scoring: [
      { label: 'Character Defined', pts: 15, color: '#8B7EC8', check: p => /grandparent|warm|loving|patient|gentle|nan|grandma|grandpa/i.test(p) },
      { label: 'Analogy Domain', pts: 20, color: '#5BA88C', check: p => /kitchen|cook|garden|baking|recipe|analogy|metaphor/i.test(p) },
      { label: 'Patience Rules', pts: 20, color: '#C9A23D', check: p => /patient|never.*stupid|slow down|re.explain|one.*time|simple|no.*shame/i.test(p) },
      { label: 'Terms of Address', pts: 10, color: '#D4856A', check: p => /sweetheart|love|dear|endearment|call.*user|honey|darling/i.test(p) },
      { label: 'Celebrate Wins', pts: 15, color: '#C75F5F', check: p => /celebrat|small win|encourage|enthusias|positive|praise/i.test(p) },
      { label: 'Stay in Character', pts: 20, color: '#B84DA0', check: p => /stay.*character|entire|throughout|always|consistent|maintain/i.test(p) },
    ]
  },
],

// ─── SUMMARIZE ───────────────────────────
summarize: [
  {
    id: 'summarize_1', title: 'Meeting Notes for an Executive',
    desc: 'Condense a meeting transcript into something scannable in 60 seconds.',
    output: `Executive Summary — Product Roadmap Meeting | March 28\nRead time: ~55 seconds\n\nDecision Made: Launch V2 in Q3, not Q2. The delay protects the enterprise auth feature required for 3 pending deals worth ~$2.1M ARR.\n\nKey Risks:\n- Design team at capacity; onboarding flow may be descoped without resources by April 15\n- Two engineers flagged burnout — assessment due by Friday\n\nAction Items:\n| Owner | Task | Due |\n| Sarah | Resource plan for onboarding | April 10 |\n| Marcus | Engineer workload assessment | April 4 |\n| Dev Team | Enterprise auth spec | April 20 |\n\nNot Resolved: Enterprise tier pricing — deferred to April 8 follow-up.`,
    concepts: ['Audience', 'Format', 'Length', 'Priority'],
    hint: 'Name the audience. Specify output format explicitly. Set a read time. Tell it what to prioritize and what to strip.',
    idealPrompt: `Summarize the following meeting transcript for a busy executive who needs outcomes in under 60 seconds.\n\nFormat:\n- Title with meeting name and date\n- Include read time\n- Section 1: The single most important decision (1-2 sentences)\n- Section 2: Key risks (max 3 bullets)\n- Section 3: Action items as a table (Owner, Task, Deadline)\n- Section 4: What was NOT resolved\n- Strip all pleasantries, repetition, and discussion that didn't lead to a decision\n\n[Transcript goes here]`,
    scoring: [
      { label: 'Audience Named', pts: 15, color: '#8B7EC8', check: p => /executive|boss|ceo|leader|busy|senior|decision maker/i.test(p) },
      { label: 'Format Specified', pts: 20, color: '#5BA88C', check: p => /section|table|bullet|format|structure|layout|heading/i.test(p) },
      { label: 'Length Constraint', pts: 15, color: '#C9A23D', check: p => /60 second|word|short|brief|scannable|read time|under|max/i.test(p) },
      { label: 'Priority Filter', pts: 20, color: '#D4856A', check: p => /decision|action item|risk|blocker|resolved|outcome|important/i.test(p) },
      { label: 'Strip Filler Rule', pts: 15, color: '#C75F5F', check: p => /no.*prose|strip|remove|only|no pleasantries|no fluff|don't include|skip/i.test(p) },
      { label: 'Placeholder', pts: 15, color: '#B84DA0', check: p => /\[transcript|\[paste|\[insert|goes here|below|following/i.test(p) },
    ]
  },
  {
    id: 'summarize_2', title: 'Research Paper for a PM',
    desc: 'Distill an academic paper into what matters for a product manager — no jargon, just implications.',
    output: `Paper: "Attention Fatigue in Multi-Modal Interfaces" (Chen et al., 2025)\n\nWhat They Found:\nUsers shown more than 3 simultaneous information modalities (text + image + video + audio) experienced a 40% drop in task completion accuracy after 8 minutes. The effect persisted even after a 5-minute break.\n\nWhy It Matters For Us:\nOur new dashboard redesign combines live charts, text alerts, audio notifications, and video feeds on one screen. This paper suggests we may be actively degrading user performance, not improving it.\n\nThe One Number To Remember:\n3 modalities max. Beyond that, attention fragments faster than it recovers.\n\nAction Item:\nAudit the dashboard — count simultaneous modalities per screen. If any view exceeds 3, redesign to progressive disclosure (show on demand, not all at once).`,
    concepts: ['Audience', 'Relevance', 'Actionability', 'Brevity'],
    hint: 'Name the audience (product manager). Tell it to skip methodology and focus on findings + implications. Require one clear action item.',
    idealPrompt: `Summarize the following research paper for a product manager who has 2 minutes and needs to know: what was found, why it matters for our product, and what to do about it.\n\nFormat:\n- Paper title and authors (1 line)\n- "What They Found" (2-3 sentences, the key finding only)\n- "Why It Matters For Us" (connect to product implications)\n- "The One Number To Remember" (the single most important data point)\n- "Action Item" (one specific, concrete next step)\n\nRules:\n- No methodology details, sample sizes, or p-values\n- No academic jargon — translate everything to plain English\n- If the paper has 10 findings, pick the ONE that matters for product decisions\n\n[Paper text goes here]`,
    scoring: [
      { label: 'Audience Named', pts: 15, color: '#8B7EC8', check: p => /product manager|pm|stakeholder|non.technical|business/i.test(p) },
      { label: 'Structure Given', pts: 20, color: '#5BA88C', check: p => /section|format|what.*found|why.*matter|action|structure|heading/i.test(p) },
      { label: 'Skip Methodology', pts: 15, color: '#C75F5F', check: p => /no.*methodol|skip|no.*p.value|no.*sample|no.*academic|strip/i.test(p) },
      { label: 'Action Item Required', pts: 20, color: '#C9A23D', check: p => /action|next step|what to do|recommend|concrete|specific/i.test(p) },
      { label: 'Plain Language', pts: 15, color: '#D4856A', check: p => /plain|no jargon|translate|simple|non.technical/i.test(p) },
      { label: 'Placeholder', pts: 15, color: '#B84DA0', check: p => /\[paper|\[paste|\[insert|goes here|following|text/i.test(p) },
    ]
  },
  {
    id: 'summarize_3', title: 'Legal Contract Key Points',
    desc: 'Extract the 5 things from a contract that could hurt you — in plain English.',
    output: `Contract: SaaS Services Agreement with CloudVault Inc.\n\n🔴 1. Auto-Renewal Trap (Section 4.2)\nThe contract auto-renews for 2-year terms unless you give written notice 90 days before expiration. Miss that window and you're locked in for another 24 months at whatever price they set.\n\n🔴 2. Unlimited Price Increases (Section 7.1)\n"Pricing may be adjusted at renewal at Provider's discretion." There is no cap on increases. They could double your rate and you'd be locked in by the auto-renewal above.\n\n🟡 3. Your Data After Termination (Section 12.4)\nThey only hold your data for 30 days after contract ends. After that, permanent deletion. If your migration takes longer, your data is gone.\n\n🔴 4. Liability Cap Is Tiny (Section 15.2)\nTheir total liability is capped at "fees paid in the prior 3 months." If a data breach costs you $2M but you only paid $15K last quarter, that's your maximum recovery.\n\n🟡 5. They Can Change Terms Unilaterally (Section 18.1)\n"Provider may update these terms with 30 days email notice." If you don't object within 30 days, you've agreed to whatever they changed.`,
    concepts: ['Focus', 'Audience', 'Risk Rating', 'Plain English'],
    hint: 'Tell it to focus ONLY on risks, not benefits. Ask for a specific number of items. Require plain-English explanation of each clause. Request severity ratings.',
    idealPrompt: `Read the following contract and extract exactly 5 clauses that could hurt us.\n\nFormat for each item:\n- Severity icon (🔴 high risk, 🟡 moderate risk)\n- Title (what the risk is in 5 words)\n- Section reference\n- Plain-English explanation of what the clause means and why it's dangerous (2-3 sentences, no legalese)\n\nRules:\n- Focus ONLY on risks and traps, not benefits or standard terms\n- Prioritize: auto-renewal traps, unlimited price increases, liability caps, unilateral changes, data ownership\n- Explain each clause as if the reader has no legal training\n- Flag any clause that is unusual or non-standard compared to typical SaaS agreements\n\n[Contract text goes here]`,
    scoring: [
      { label: 'Risk Focus Only', pts: 20, color: '#8B7EC8', check: p => /risk|hurt|danger|trap|concern|red flag|only.*risk|focus.*risk/i.test(p) },
      { label: 'Quantity Set', pts: 15, color: '#5BA88C', check: p => /\d+\s*(clause|item|point|risk|thing)|five|exact/i.test(p) },
      { label: 'Plain English', pts: 15, color: '#C9A23D', check: p => /plain|no legal|no.*jargon|simple|non.lawyer|explain/i.test(p) },
      { label: 'Format/Structure', pts: 15, color: '#D4856A', check: p => /format|severity|icon|section|reference|title|structure/i.test(p) },
      { label: 'Priority Areas', pts: 15, color: '#C75F5F', check: p => /auto.renew|price|liabilit|data|unilateral|terminate|ownership/i.test(p) },
      { label: 'Placeholder', pts: 20, color: '#B84DA0', check: p => /\[contract|\[paste|\[insert|goes here|following|text/i.test(p) },
    ]
  },
],
};

// Category display names
const POOL_CATEGORIES = [
  { key: 'email',      label: 'Email Writing' },
  { key: 'explain',    label: 'Explain Simply' },
  { key: 'code',       label: 'Write Code' },
  { key: 'brainstorm', label: 'Brainstorm' },
  { key: 'analysis',   label: 'Critical Analysis' },
  { key: 'persona',    label: 'AI Persona' },
  { key: 'summarize',  label: 'Summarize' },
];

// Pick a random variant from a category
function pickRandom(catKey) {
  const pool = PROMPT_POOLS[catKey];
  return pool[Math.floor(Math.random() * pool.length)];
}

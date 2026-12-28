/* Sophie's answers for the demo. One engine for the call and the chat.
   Every reply is a list of fixed sentences, so each one has a recorded clip in voice/. */
(function (root) {
const SLOTS = { day: ["10:30 AM", "1:00 PM", "5:30 PM"], food: ["6:30 PM", "7:45 PM", "9:15 PM"] };
const list = s => `${s[0]}, ${s[1]} or ${s[2]}`;

const C = {
  hello: ["Thanks for calling.", "This is Sophie, the AI assistant.", "How can I help you today?"],
  chatHello: ["Hi, this is Sophie, the AI assistant.", "How can I help you today?"],
  which: "Which one suits you?",
  check: "Sure, let me check the calendar.",
  name: "What name should I put it under?",
  nameAgain: "Sorry, what name should I put on the booking?",
  works: s => `${s} works.`,
  allSet: "You're all set.",
  remind: "I'll send a reminder to this number.",
  remindChat: "I'll send you a reminder here.",
  more: "Is there anything else I can help with?",
  bye: ["Thanks for calling.", "Have a lovely day. Goodbye!"],
  byeChat: ["You're welcome.", "Have a lovely day!"],
  ai: "Yes, I'm an AI assistant.", aiMore: "I can help you right away, or pass you to the team if you'd like a person.",
  person: "Of course. I'll ask the team to call you back.", personChat: "Of course. I'll ask someone from the team to reply to you.",
  change: "No problem. I'll pass that to the team, and they'll confirm the change with you.",
  onlyTomorrow: "I can only see tomorrow's calendar in this demo.",
  noTime: "I don't have that time tomorrow, sorry.",
  whichTime: "Which time would you like tomorrow?",
  booked: "You already have a booking for tomorrow, so I'll ask the team to help with another one.",
  catch: "Sorry, I didn't quite catch that.", another: "Could you say it another way?",
  unsure: "I'm not sure about that, so I won't guess.", passed: "I've passed your question to the team.",
  still: "Are you still there?", wait: "Of course, take your time.",
  well: "I'm doing well, thanks for asking.", hear: "Yes, I can hear you clearly.",
  lang: "This demo speaks English, but the real assistant can speak other languages too.",
  who: "I'm a demo from Brightlume, software that gives businesses an AI receptionist.",
  welcome: "You're welcome.", hi: "Hello!", sorry: "I'm sorry about that.", sure: "Sure.",
};

const P = {
home: { label: "Home services", biz: "Your Plumbing Company", who: "A customer", slots: SLOTS.day, busy: ["9:00 AM", "Existing job"],
  open: "We're open Monday to Saturday, from 8 AM to 6 PM.", place: "We cover the whole city, and we come to you.",
  does: "We fix leaks, blocked drains, boilers, taps and toilets.", book: "Would you like to book a visit?",
  offer: "A plumber is free tomorrow at", done: s => `A plumber will be with you tomorrow at ${s}.`,
  price: "A call-out is $80, and that includes the first half hour.", price2: "The plumber agrees any other cost with you before starting.", prices: [],
  urgent: [/\bgas\b|spark|on fire|smoke|electric shock|burst|flood|pouring|water everywhere/, "URGENT: a customer reports a possible emergency. Call them now.", ["That sounds urgent, so I've alerted the team right now.", "If it's water, turn off your main valve if you can.", "If you smell gas or see sparks, leave the building and call the emergency line."]],
  expert: [/how do i|fix it myself|what('?s| is) wrong|need (a )?(new|replac)|new (boiler|pipe|tap)|(do|will) i need/, "A customer has a technical question. Please reply.", ["The plumber would need to see it to answer that."]],
  extra: [/guarantee|warranty|insur/, "A customer asked about guarantees. Please reply.", ["I'll ask the team to confirm that for you in writing."]],
  trouble: [/leak|drip|block|clog|hot water|broken|not working|toilet|sink|boiler|heater|\btaps?\b|faucet|pipe|drain|plumb/, "Oh no, sorry to hear that."],
  chips: ["My kitchen sink is leaking", "How much is a visit?", "Are you open on Saturday?", "A pipe has burst"] },
solar: { label: "Solar", biz: "Your Solar Company", who: "A homeowner", slots: SLOTS.day, busy: ["9:00 AM", "Existing home visit"],
  open: "We're open Monday to Saturday, from 8 AM to 7 PM.", place: "We cover the whole city and the nearby towns, and we come to your home.",
  does: "We install solar panels and home batteries, and we look after them too.", book: "Would you like to book a free home visit?",
  offer: "A solar advisor can visit tomorrow at", done: s => `Your free home visit is tomorrow at ${s}.`,
  price: "The home visit and the quote are free.", price2: "The price depends on your roof and how much power you use, so the advisor works it out with you.",
  prices: [[/financ|monthly|loan|pay (it )?(over|in)|instal?lments/, "Yes, monthly payment plans are available, and the advisor can explain them."]],
  urgent: [/\bfire\b|smok(e|ing)|spark|burning|electric shock|exposed wire|hanging wire/, "URGENT: a customer reports a possible danger with their system. Call them now.", ["That sounds urgent, so I've alerted the team right now.", "Please stay away from the panels and the wiring, and call the emergency line if you see smoke or fire."]],
  expert: [/how much (will|would|can|could|do) i save|savings|worth it|tax credit|incentive|rebate|will (it|solar) work|enough (sun|roof)|is my roof|do i need/, "A homeowner has a question about savings or suitability. Please prepare for the visit.", ["That depends on your home, so the advisor will work it out with you at the visit."]],
  extra: [/warranty|guarantee/, "A homeowner asked about the warranty. Please send the details.", ["I'll ask the team to send you the warranty details in writing."]],
  trouble: [/solar|panel|batter(y|ies)|quote|estimate|electric(ity)? bill|power bill|inverter/, "Great, we can help with that."],
  chips: ["I'd like a solar quote", "How much would I save?", "How much does it cost?", "Do you do batteries too?"] },
estate: { label: "Real estate", biz: "Your Real Estate Agency", who: "A customer", slots: SLOTS.day, busy: ["9:00 AM", "Existing viewing"],
  open: "We're open Monday to Saturday, from 9 AM to 6 PM.", place: "The flat is on Park Road, five minutes from the station.",
  does: "We have a two-bedroom flat to rent on Park Road, and the team can search for others.", book: "Would you like to book a viewing?",
  offer: "I can arrange a viewing tomorrow at", done: s => `Your viewing is tomorrow at ${s}.`,
  price: "The two-bedroom flat is $1,850 a month.", price2: "The deposit is one month of rent.", prices: [],
  urgent: [/\bgas\b|on fire|smoke|flood|burst|locked out/, "URGENT: a tenant reports a possible emergency. Call them now.", ["That sounds urgent, so I've alerted the team right now.", "If anyone is in danger, leave the building and call the emergency services."]],
  expert: [/negotia|take less|lower|discount|offer less|contract|legal|mortgage/, "A customer has a question for the agent. Please reply.", ["Only the agent can answer that one."]],
  extra: [/\bpets?\b|\bdogs?\b|\bcats?\b|furnish|balcony|\blift\b|elevator|parking/, "A customer asked for a detail about the flat. Please check.", ["I don't have that detail, so I'll ask the agent to check."]],
  trouble: [/still available|bed(room)?s?\b|flat|apartment|house|property|\brent|looking for/, "Yes, we have a lovely two-bedroom flat available."],
  chips: ["Is the flat still available?", "How much is the rent?", "Where is it?", "Can I bring my dog?"] },
food: { label: "Restaurant", biz: "Your Restaurant", who: "A guest", cal: "Tomorrow's tables", slots: SLOTS.food, busy: ["5:30 PM", "Existing table"],
  open: "We're open every day, from noon to 11 PM.", place: "We're on Sample Street, next to the metro, with parking behind the building.",
  does: "We serve lunch and dinner, with vegetarian and children's menus.", book: "Would you like to book a table?",
  offer: "I have a table tomorrow at", done: s => `Your table is booked for tomorrow at ${s}.`,
  price: "Main courses are $16 to $28.", price2: "The set menu is $35 a person.", prices: [[/kid|child/, "The children's menu is $12."]],
  urgent: [/allerg|\bnuts?\b|gluten|coeliac|celiac/, "ALLERGY: a guest mentioned an allergy. Please call them before the visit.", ["Thank you for telling me.", "I've passed that to the team, and a person will confirm what's safe to eat."]], keep: true,
  expert: [/ingredient|contain|halal|kosher/, "A guest asked what is in the food. Please reply.", ["I don't want to guess about ingredients."]],
  extra: [/birthday|cake|party(?! of)|private|large group|anniversary/, "A guest asked about a special occasion. Please reply.", ["That sounds lovely! I'll ask the team to contact you about it."]],
  trouble: [/vegan|vegetarian|terrace|outside|high ?chair|kids|children/, "Yes, of course."],
  chips: ["Do you have a table tomorrow?", "How much is the set menu?", "Do you have vegetarian food?", "One of us has a nut allergy"] },
salon: { label: "Salon and spa", biz: "Your Salon", who: "A client", slots: SLOTS.day, busy: ["9:00 AM", "Existing client"],
  open: "We're open Tuesday to Sunday, from 10 AM to 8 PM.", place: "We're on Sample Street, next to the metro.",
  does: "We do cuts, colour, nails, facials and massages.", book: "Would you like to book an appointment?",
  offer: "Emma is free tomorrow at", done: s => `You're with Emma tomorrow at ${s}.`,
  price: "A cut is $55, and a cut and colour starts from $120.", price2: "A massage is $90.",
  prices: [[/colou?r|highlight|balayage/, "A cut and colour starts from $120."], [/massage/, "A one-hour massage is $90."], [/nail|manicure/, "A manicure is $40."]],
  urgent: [/burn(ing|t|ed)?\b|swell|swollen|reaction|\brash\b|bleed/, "URGENT: a client reports a reaction. Call them now.", ["I'm so sorry. I've alerted the team right now.", "If you have trouble breathing, or your face is swelling, call the emergency services."]],
  expert: [/will it suit|damage|bleach|correct|pregnan|do i need/, "A client has a question for the stylist. Please reply.", ["The stylist would need to answer that."]],
  extra: [/gift|voucher|package|member/, "A client asked about vouchers or packages. Please reply.", ["I'll ask the team to send you the options."]],
  trouble: [/hair|\bcut\b|colou?r|nail|massage|facial|beard|manicure/, "Lovely, we can do that."],
  chips: ["Can I get a haircut tomorrow?", "How much is a cut and colour?", "Are you open on Sunday?", "Will bleach damage my hair?"] },
b2b: { label: "B2B services", biz: "Your Company", who: "A prospect", slots: SLOTS.day, busy: ["9:00 AM", "Existing meeting"],
  open: "We're open Monday to Friday, from 9 AM to 6 PM.", place: "We work with clients online, and visit your office when needed.",
  does: "We look after computers, email and security for small and mid-size offices.", book: "Would you like to book a call with the sales team?",
  offer: "Our sales team is free for a call tomorrow at", done: s => `Our sales team will call you tomorrow at ${s}.`,
  price: "Support starts from $45 a person each month.", price2: "The sales team gives you an exact quote after a short call.", prices: [],
  urgent: [/hack|breach|ransom|(system|server|network|website|email|everything)( is|'s|s are)? down/, "URGENT: a company reports a serious IT problem. Call them now.", ["That sounds urgent, so I've alerted the team right now.", "Someone will call you as soon as possible."]],
  expert: [/contract|terms|discount|custom|integrat|\bsla\b/, "A prospect has a detailed question. Please reply.", ["I want you to get an exact answer on that."]],
  extra: [/example|case stud|reference|other clients/, "A prospect asked for examples of past work. Please reply.", ["I'll ask the team to send you examples that match your business."]],
  trouble: [/support|\bi\.? ?t\.?\b|service|project|quote|proposal|need (some )?help|computers|laptops/, "Great, we can help with that."],
  chips: ["We need IT support", "What does it cost?", "Can you send examples?", "Our server is down"] },
dental: { label: "Clinic", biz: "Your Clinic", who: "A patient", slots: SLOTS.day, busy: ["9:00 AM", "Existing patient"],
  open: "We're open Monday to Saturday, from 9 AM to 7 PM.", place: "We're on Sample Street, next to the metro, with free parking behind the building.",
  does: "We do check-ups, cleaning, whitening, fillings and braces.", book: "Would you like to book a visit?",
  offer: "Doctor Sana is free tomorrow at", done: s => `You're with Doctor Sana tomorrow at ${s}.`,
  price: "A check-up is AED 200, and a cleaning is AED 300.", price2: "The dentist agrees any treatment price with you first.",
  prices: [[/whiten/, "Whitening is AED 900."], [/clean/, "A cleaning is AED 300."], [/brace|align|implant|crown|veneer|filling/, "That depends on what you need, so the dentist gives you a price after a check-up."]],
  urgent: [/swell|swollen|fever|bleed|can'?t breathe|breathing|swallow|accident|emergency|knocked/, "URGENT: a patient reports a possible emergency. Call them now.", ["That may need urgent care, so I've alerted the team right now.", "If you have trouble breathing or swallowing, or bleeding that won't stop, go to the nearest emergency department."]],
  expert: [/root canal|extract|diagnos|antibiotic|medicine|painkiller|normal\?|do i need|will i need/, "A patient has a clinical question. Please reply.", ["Only the dentist can answer that, after an exam."]],
  extra: [/insur/, "A patient asked about insurance cover. Please check.", ["Cover depends on your plan, so I'll ask the team to check it."]],
  trouble: [/pain|hurt|ache|aching|sore|sensitive|broken|chipped/, "Oh, I'm sorry to hear that."], help: [/whiten|clean|brace|implant|crown|veneer|filling|check.?up|kids|child|dentist|doctor|\bdr\b/, "Yes, we can help with that."],
  chips: ["My tooth really hurts", "How much is a cleaning?", "Are you open on Saturday?", "Do you take insurance?"] },
};
for (const p of Object.values(P)) p.offerLine = `${p.offer} ${list(p.slots)}.`;

/* more lines, used when the live AI is choosing what to say */
const X = ["No worries at all.", "Yes, of course. You can bring someone with you.", "I'd like to think so! Ask me anything.", "Good question.", "Absolutely.", "I understand.", "That's great to hear.", "Nice to meet you.", "I'd be happy to help with that.", "That's very kind of you.", "Ha, good one!", "That makes sense.", "Got it.", "Yes, that's right.", "Yes, we do.", "No, I'm afraid we don't.", "Sorry for the mix-up.", "Could you tell me a little more?", "What can I help you with?", "Is this for you, or for someone else?", "Would you like to go ahead and book it?", "If you're not ready to book, that's fine. You can call any time.", "I don't have anything today, but I do have times tomorrow.", "The earliest I have is ten thirty tomorrow morning.", "You can change or cancel any time before the appointment.", "There's no charge to cancel.", "I've made a note of that.", "What message should I pass on?", "I'll pass that on to the team.", "I can't transfer the call here, but I can pass on a message.", "I don't have that information, but the team can tell you.", "I'd rather not guess, so I'll ask the team to check and get back to you.", "I can't take payments in this demo.", "This is only a demo, so nothing is really booked.", "I can't see real customer records in this demo.", "I'm Sophie, and I answer calls for the team, day and night.", "I don't sleep, which helps with the late calls.", "I'm having a lovely day, thank you.", "I'm not a person, but I'll do my best to help.", "That's a little outside what I do here, but I can help with questions and bookings.", "I can handle many calls at the same time.", "When I can't answer something, I pass it to a person.", "Brightlume sets me up with your own prices, hours and calendar.", "You can book a call with Brightlume using the button on this page.", "The prices are on the Brightlume website.", "Let's keep things polite, please.", "I hope you feel better soon.", "Take your time, there's no rush."];
const M = {"solar": ["Do you own the home?", "About how much is your electricity bill each month?", "Do you know roughly how old your roof is?", "The visit takes about 45 minutes.", "Yes, we install home batteries too.", "There's no obligation, so you can take your time to decide.", "The advisor will check your roof and your last electricity bill.", "Most installations take one or two days, once the permits are approved.", "We take care of the permits for you.", "You can pay in full or monthly.", "The advisor will call you before arriving.", "Yes, we can look at a system that another company installed."], "home": ["Is water pouring out, or is it a slow drip?", "A visit usually takes about an hour.", "Yes, we can fix that.", "We don't do electrical work, sorry.", "You can pay the plumber by card or cash.", "The plumber brings most common parts.", "The plumber will call you before arriving.", "How long has it been like that?", "If you can, turn off the water until we get there."], "estate": ["When are you hoping to move?", "What budget do you have in mind?", "You can move in from the first of next month.", "The minimum stay is twelve months.", "Bills aren't included in the rent.", "The viewing is free, and it takes about 20 minutes.", "We can help you sell or rent out your property too.", "The agent will meet you at the flat.", "It's a bright flat, with two bedrooms and one bathroom."], "food": ["How many people is it for?", "That's no problem for a group that size.", "We're an Italian restaurant, with fresh pasta and pizza.", "Yes, we have vegetarian and vegan dishes.", "Yes, children are very welcome.", "There's no dress code.", "We can hold your table for 15 minutes if you're running late.", "Yes, we do takeaway, but not delivery.", "Would you like to sit inside or on the terrace?"], "salon": ["Is your hair short, medium or long?", "Do you have a style in mind?", "A cut takes about 45 minutes, and colour takes about two hours.", "Emma does cuts and colour.", "Yes, men are welcome too.", "You can pay by card or cash.", "You can ask for a patch test before any colour.", "You can ask for a different stylist, and the team will confirm it."], "b2b": ["How many people work in your office?", "What's causing the most trouble at the moment?", "We can usually start within two weeks.", "We support both Windows and Mac.", "There's a help desk your team can call during the working day.", "We can work alongside your own IT person.", "The first call takes about 15 minutes, and it's free.", "We look after email security and backups too."], "dental": ["Do you have any swelling, fever or bleeding?", "How long has it been hurting?", "A check-up takes about 30 minutes.", "Yes, we see children too.", "You can pay by card or cash.", "New patients are always welcome.", "Please arrive ten minutes early for your first visit.", "Doctor Sana is a general dentist, and she's very gentle.", "We can't give medical advice by phone, but the dentist will check everything."]};
for (const k in M) P[k].more = M[k];

/* "half past ten" and "ten thirty" become 10:30 */
const ONES = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
const N = Object.keys(ONES).join("|");
function normal(t) {
  return t.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\ba\.m\.?/g, "am").replace(/\bp\.m\.?/g, "pm")
    .replace(new RegExp(`half past (${N}|\\d+)`, "g"), (_, h) => `${ONES[h] || h}:30`)
    .replace(new RegExp(`quarter past (${N}|\\d+)`, "g"), (_, h) => `${ONES[h] || h}:15`)
    .replace(new RegExp(`quarter to (${N}|\\d+)`, "g"), (_, h) => `${(ONES[h] || +h) - 1 || 12}:45`)
    .replace(new RegExp(`\\b(${N}|\\d{1,2}) (thirty|forty[- ]five|fifteen|30|45|15)\\b`, "g"), (_, h, m) => `${ONES[h] || h}:${{ thirty: 30, fifteen: 15 }[m] || (/^\d+$/.test(m) ? m : 45)}`)
    .replace(new RegExp(`\\b(${N})( o'?clock| ?am\\b| ?pm\\b)`, "g"), (_, h, r) => ONES[h] + r)
    .replace(new RegExp(`\\b(at|for|the|say|maybe) (${N})\\b(?! (one|bed|person|people|of|option))`, "g"), (m, a, h) => a === "the" && h === "one" ? m : `${a} ${ONES[h]}`);
}

class Sophie {
  constructor(kind, mode) { this.B = P[kind]; this.kind = kind; this.call = mode === "call"; this.state = "idle"; this.slot = ""; this.booking = null; this.notes = []; this.misses = 0; this.last = []; this.asked = false; this.turns = 0; }
  hello() { this.last = this.call ? C.hello : C.chatHello; return this.last; }
  note(t) { if (!this.notes.includes(t)) this.notes.push(t); }
  offer(lead) {
    if (this.booking) { this.note(`${this.B.who} would like a second booking. Please contact them.`); return [C.booked]; }
    this.state = "slot"; return [...lead, this.B.offerLine, C.which];
  }
  resume() { return this.state === "slot" ? [C.whichTime] : this.state === "name" ? [C.name] : this.booking ? [C.more] : [this.B.book]; }
  pick(x) {
    const S = this.B.slots, t = x.replace(/\b(table for|party of|for|of)\s+\d+(?![\d:.]| ?[ap]m| ?o'?clock|$)/g, " ").replace(/\d+[- ]?(bed|people|persons?|guests|adults|kids|children|of us|staff|users|years?|months?|weeks?|days?|minutes)/g, " ");
    if (this.state === "slot" && /^(at )?ten( please)?$/.test(t) && S[0] === "10:30 AM") return S[0];
    if (this.state === "slot" && /^(at |the )?(one|1)( please)?$/.test(t)) return S.find(s => s.startsWith("1:")) || S[0];
    const hit = S.find(s => { const [h, m] = s.split(/[: ]/); return new RegExp(`(^|\\D)${h}[:. ]?${m}(?!\\d)`).test(t); }) || S.find(s => new RegExp(`(^|[^\\d:])${s.split(":")[0]}(?![\\d:]| ?(dollars|dirhams))`).test(t));
    if (hit) return hit;
    if (this.state !== "slot") return "";
    if (/\b(first|earliest|morning|soonest)\b/.test(t)) return S[0];
    if (/\b(second|middle|afternoon|lunch)\b/.test(t)) return S[1];
    if (/\b(third|last|latest|evening|later)\b/.test(t)) return S[2];
    if (/^(yes|yeah|sure|ok(ay)?|any|whichever|either|you choose|doesn't matter)\b/.test(t)) return /any|whichever|either|choose|matter/.test(t) ? S[0] : "";
    return "";
  }
  /* a plain time or name needs no live AI, so the reply is instant */
  sure(raw) {
    const x = normal(raw).trim(), n = x.split(/\s+/).length;
    if (/^(my name is|the name is|this is) [^ ]+( [^ ]+){0,2}$/.test(x) && this.state === "name") return true;
    if (/\?|\b(not|no|don't|sure|why|wait|maybe|later|what|how|who|which|when|where|can|could|is|are|do|does|but|if|because|think)\b/.test(x) && !/^(is|are) /.test(x)) return false;
    if (this.state === "slot") return n < 7 && !!this.pick(x);
    return this.state === "name" && (n < 4 || (n < 7 && /^(my name|it's|i'm|i am|this is|the name|put it|under)\b/.test(x))) && !/\b(hello|yes|yeah|okay|ok|sorry|thanks|thank|please|help|daughter|son|wife|husband|friend|for)\b/.test(x);
  }
  reply(raw) { this.turns++; const r = this.think(raw); if (!r.again) this.last = r.say; return r; }
  think(raw) {
    const B = this.B, x = normal(raw).trim(), out = (...say) => { this.misses = 0; return { say }; };
    const pass = r => { this.note(r[1]); return r[2]; };
    const asked = this.asked; this.asked = false;
    const bye = () => ({ say: this.call ? C.bye : C.byeChat, end: this.call });
    if (B.urgent[0].test(x) && !/^no\b|\bno (swelling|fever|bleeding|allerg)/.test(x)) {
      if (!B.keep) this.state = "idle";
      const u = pass(B.urgent); if (B.keep) return out(...u, ...this.resume()); this.asked = true; return out(...u, C.more);
    }
    if (/\b(are you|r u|is this|is it|am i (talking|speaking|chatting) (to|with))\b.*\b(human|robot|bot|chatbot|ai|a\.i|machine|computer|automated|recording|real|person)\b/.test(x)) return out(C.ai, C.aiMore, ...(this.state === "idle" ? [] : this.resume()));
    if (/\b(say (that|it) again|repeat|pardon|come again|what did you say)\b|^(sorry|what|huh)\??$/.test(x)) return { say: this.last, again: true };
    if (/(can|could) you hear me|^(are you there|you there)\?*$/.test(x) || (this.turns > 1 && /^hello\?*$/.test(x))) return out(C.hear, ...(this.state === "idle" ? [C.more] : this.resume()));
    if (/\b(hold on|one (moment|second|sec|minute)|just a (moment|second|sec|minute)|give me a|let me (think|check))\b/.test(x)) return out(C.wait);
    if (/\b(human|real person|a person|speak to|talk to|call me|(speak|talk) (to|with) someone|someone (call|to call|from)|receptionist|manager|complain|complaint|refund|bill|invoice)\b/.test(x) && !/dentist|doctor/.test(x)) { this.state = "idle"; this.asked = true; this.note(`${B.who} asked for a person. Please contact them.`); return out(...(/complain|refund/.test(x) ? [C.sorry] : []), this.call ? C.person : C.personChat, C.more); }
    if (/cancel|reschedul|change my|move my/.test(x)) { this.state = "idle"; this.asked = true; this.note(`${B.who} wants to change or cancel a booking.`); return out(C.change, C.more); }
    if (/\b(goodbye|bye|that'?s all|that is all|that's it|nothing else|no thanks|no thank you|i'm good|i'm done)\b/.test(x) && this.state !== "name") return bye();
    if (asked && /^(no|nope|nah|not really|not now)\b/.test(x) && x.split(/\s+/).length < 6) return bye();
    if (this.state === "name" && !/\?|price|cost|how much|insur|\bwhere\b|\bwhen\b|\bopen\b|^(what|how|do|can|is|are)\b/.test(x)) {
      const again = this.pick(x); if (again && /\d/.test(x)) { this.slot = again; return out(C.works(again), C.name); }
      const n = raw.trim().replace(/[.!,]+$/, "").replace(/^((yes|yeah|sure|okay|ok|um|uh|please)[,. ]+)+/i, "").replace(/^(((put it |book it )?(under|for))|my (full )?name is|the name is|the name's|my name's|name is|i am|i'm|it is|it's|it’s|this is)[, ]+/i, "").trim();
      if (n.replace(/[^\p{L}]/gu, "").length < 2 || n.split(/\s+/).length > 6) return out(C.nameAgain);
      const nm = n.slice(0, 40).replace(/(^|[\s'-])\p{Ll}/gu, c => c.toUpperCase());
      this.booking = { slot: this.slot, name: nm }; this.state = "idle"; this.asked = true;
      return out(C.allSet, B.done(this.slot), this.call ? C.remind : C.remindChat, C.more);
    }
    const s = this.pick(x), wanted = x.match(/\b(1[0-2]|[1-9])([:.][0-5]\d)? ?(am|pm|o'?clock)|\b(1[0-2]|[1-9])[:.][0-5]\d\b/), time = /\d[:.]\d\d|\d ?[ap]m\b|o'?clock|\bbook|appoint|tomorrow|table/.test(x), money = /price|cost|how much|\bfees?\b|expensive|charge|\brates?\b|deposit|financ|monthly payment|pay monthly|\bloan\b|(what|how).{0,12}\brent\b/.test(x);
    const cost = () => { const p = B.prices.find(p => p[0].test(x)); return p ? [p[1]] : [B.price, B.price2]; };
    if (s && !this.booking && (this.state === "slot" || time)) { this.slot = s; this.state = "name"; return out(...(money ? [cost()[0]] : []), C.works(s), C.name); }
    if (wanted && !s && !money && this.state !== "name" && !/\b(open|close|until|till)\b/.test(x)) return out(...this.offer([C.noTime]));
    if (B.expert[0].test(x)) return out(...pass(B.expert), C.passed, ...this.resume());
    if (money) return out(...cost(), ...this.resume());
    if (B.extra[0].test(x)) return out(...pass(B.extra), ...this.resume());
    if (/\bwhere\b|address|location|located|parking|directions|visit our/.test(x)) return out(B.place, ...this.resume());
    if (/\bhours\b|\bopen\b|\bclosed?\b|weekend|you work\b.*day/.test(x)) return out(B.open, ...this.resume());
    if (/\b(arabic|hindi|spanish|french|telugu|urdu|german|language|languages)\b/.test(x)) return out(C.lang, ...this.resume());
    if (/brightlume|who (made|built) you|how do you work|(want|need|get) (one|this) for my/.test(x)) return out(C.who, C.more);
    if (/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|next week|today|tonight|this week|day after|right now|how soon|as soon as|asap|urgent(ly)?|emergency)\b/.test(x)) return this.booking ? out(...this.offer([])) : (this.misses = 0, { say: this.offer([C.onlyTomorrow]) });
    if (this.kind === "estate" && /\b(buy|sell|other|another|anything else)\b/.test(x)) return out(B.does, ...this.resume());
    if (this.booking && (B.trouble[0].test(x) || (B.help && B.help[0].test(x))) && !/book|appoint|another|visit|time|slot/.test(x)) { this.asked = true; return out(B.does, C.more); }
    if (B.trouble[0].test(x)) return out(...this.offer([B.trouble[1]]));
    if (B.help && B.help[0].test(x)) return out(...this.offer([B.help[1]]));
    if (/what (services|do you (do|offer|have))|which services|what can you|do you (do|offer|sell)|tell me about|\bmenu\b/.test(x)) return out(B.does, ...this.resume());
    if (/\bbook|appoint|\bslots?\b|visit|viewing|table|tomorrow|see (a|the)|availab|schedule|come in|reserv|meeting|a call\b/.test(x)) return out(...this.offer([C.check]));
    if (/thank|cheers|appreciate/.test(x)) { this.asked = true; return out(C.welcome, C.more); }
    if (/^(yes|yeah|yep|sure|ok(ay)?|please|great|perfect)\b/.test(x) && x.split(/\s+/).length < 6) { if (this.state === "idle" && !this.booking) return out(...this.offer([C.check])); return out(...(this.state === "idle" ? [C.sure, C.hello[2]] : this.resume())); }
    if (/how are you|how's it going|how you doing/.test(x)) return out(C.well, C.hello[2]);
    if (/^(hi|hello|hey|salam|good (morning|afternoon|evening))\b/.test(x)) return out(C.hi, C.hello[2]);
    if (/^(no|nope|not|none|neither)\b/.test(x)) { if (this.state === "slot") { this.state = "idle"; this.asked = true; this.note(`${B.who} needs a different time. Please contact them.`); return out(this.call ? C.person : C.personChat, C.more); } this.asked = true; return out(C.sure, C.more); }
    if (!this.misses) { this.misses = 1; return { say: this.state === "idle" ? [C.catch, C.another] : [C.catch, ...this.resume()] }; }
    this.misses = 0; this.note(`${B.who} asked something the assistant couldn't answer: "${raw.trim().slice(0, 80)}"`); this.asked = true;
    return { say: [C.unsure, C.passed, C.more] };
  }
}

/* every sentence that can be spoken on a call */
function lines() {
  const flat = o => Object.entries(o).flatMap(([k, v]) => /chat/i.test(k) || typeof v === "function" ? [] : v);
  const m = { common: [...new Set([...flat(C), ...X])] };
  for (const s of [...SLOTS.day, ...SLOTS.food]) m.common.push(C.works(s));
  for (const [k, B] of Object.entries(P)) m[k] = [...new Set([B.open, B.place, B.does, B.book, B.offerLine, ...B.slots.map(B.done), B.price, B.price2, ...B.prices.map(p => p[1]), ...B.urgent[2], ...B.expert[2], ...B.extra[2], B.trouble[1], ...(B.help ? [B.help[1]] : []), ...B.more])];
  return m;
}
const api = { P, C, Sophie, lines, normal };
if (typeof module !== "undefined") module.exports = api; else root.Brain = api;
})(this);

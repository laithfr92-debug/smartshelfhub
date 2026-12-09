import json, os
H = os.path.dirname(os.path.abspath(__file__))
B = {
 "money_cc": dict(bg="#0B1E33", ac="#F5C542", cover="site/credit-card-debt.jpg", url="smartshelfhub.com"),
 "money_ef": dict(bg="#0E3B3F", ac="#F2C14E", cover="site/emergency-fund.jpg", url="smartshelfhub.com"),
 "ai": dict(bg="#1E1B4B", ac="#FFC93C", cover="site/ai.jpg", url="smartshelfhub.com"),
 "pc": dict(bg="#0F2E4A", ac="#FF9F1C", cover="site/computers.jpg", url="smartshelfhub.com"),
 "net": dict(bg="#0B2A3C", ac="#3DDC97", cover="site/internet.jpg", url="smartshelfhub.com"),
}
def P(kicker, title, body=None, image=None, sec=4.4, stats=None, st=None):
    d = {"kind": "point", "kicker": kicker, "title": title, "seconds": sec}
    if body: d["body"] = body
    if image: d["image"] = "site/" + image
    if stats: d["stats"] = stats; d["statsTitle"] = st
    return d
R = []  # (slug, book, hook_kicker, hook, [points], cta, tiktok_title, caption)
R.append(("ef-7-ways","money_ef","Emergency fund","Saving feels impossible on a tight budget? Start *here.*",[
  P("Idea 1","Start *tiny*","Pick $5 or $10 a week. Right now the habit matters more than the size.","emergency-fund-tracker.jpg"),
  P("Idea 2","Give it its *own* account","Money in checking tends to get spent. Keep the fund somewhere separate.","monthly-budget-worksheet.jpg"),
  P("Idea 3","Pause *one* bill for 90 days","Send that amount to savings. After three months, decide if you even miss it.","emergency-fund.jpg")],
  "Free tracker + 4 more ideas","Build an emergency fund on a tight budget",
  "When money is tight, \"just save more\" doesn't help. Small steps do: a tiny weekly amount, a separate account, and one paused bill. 4 more ideas and a free tracker on smartshelfhub.com (link in bio).\n\n#emergencyfund #savingmoney #budgeting"))
R.append(("ef-how-much","money_ef","Emergency fund","How much should your emergency fund *be?*",[
  P("Step 1","Look at your last *surprise* bills","A car repair, an urgent care visit, a phone that died.","emergency-fund-tracker.jpg"),
  P("Starter goal","Use the *biggest* one","Example: a $600 car repair means a $600 starter fund. Use your own numbers.","emergency-fund.jpg"),
  P("Full goal","A few months of *essentials*","Housing, utilities, food, transportation, insurance and minimum debt payments.","monthly-budget-worksheet.jpg")],
  "Pick your number with the free guide","How much should your emergency fund be?",
  "\"Save 3–6 months\" can feel impossible. Start with a number from your real life: your biggest recent surprise bill. Then grow it. Full guide on smartshelfhub.com (link in bio).\n\n#emergencyfund #moneytips #paychecktopaycheck"))
R.append(("ef-or-debt","money_ef","Tight paycheck","Extra money: savings or credit card *first?*",[
  P("A simple order","Pay every *minimum* first","Missed payments add fees and can hurt your credit.","debt-payoff-tracker.jpg"),
  P("Next","Build a small *starter* fund","So the next surprise bill doesn't land on a credit card.","emergency-fund-tracker.jpg"),
  P("Or split it","Example: *$70* debt, *$30* savings","Of every extra $100, until the starter fund is full. Pick a split you can keep.",None,4.8,
    [{"label":"Toward debt","value":70,"display":"$70","highlight":True},{"label":"Toward savings","value":30,"display":"$30"}],"Every extra $100 (example)")],
  "How to do both on a tight paycheck","Emergency fund or pay off debt first?",
  "Both feel urgent. A small starter fund first keeps the next surprise off your credit card. Then extra money goes to debt. Full step-by-step on smartshelfhub.com (link in bio).\n\n#debtfree #emergencyfund #budgeting"))
R.append(("ef-sinking-fund","money_ef","Budget tip","Bills you *knew* were coming still feel like emergencies?",[
  P("Sinking fund","Save for *expected* bills bit by bit","Car insurance, school costs, holiday gifts, renewals.","monthly-budget-worksheet.jpg"),
  P("The math","Goal ÷ months = *monthly* amount","A $600 bill due in 6 months means $100 a month. Just an illustration.",None,4.6,
    [{"label":"Bill due in 6 months","value":600,"display":"$600"},{"label":"Save each month","value":100,"display":"$100","highlight":True}],"Example"),
  P("Two jobs","Emergency fund for *surprises*","Sinking fund for bills you can see coming. Many people keep both.","emergency-fund-tracker.jpg")],
  "Start one with the free guide","What is a sinking fund?",
  "That 6-month car insurance bill isn't a surprise, but it still hurts. A sinking fund turns it into small monthly deposits. How to start on smartshelfhub.com (link in bio).\n\n#sinkingfunds #budgeting #moneytips"))
R.append(("cc-snowball-avalanche","money_cc",None,None,None,None,"Snowball or avalanche: which debt plan is yours?",
  "Two ways to pay off credit cards. Snowball: smallest balance first for quick wins. Avalanche: highest APR first to pay less interest. Free planner on smartshelfhub.com (link in bio).\n\n#debtfree #creditcarddebt #moneytips"))
R.append(("cc-cant-pay-minimum","money_cc","Do this first","Can't pay your credit card *minimum* this month?",[
  P("Step 1","Don't *ignore* it","A missed payment can bring late fees and a penalty rate. Act before the due date.","credit-card-debt-log.jpg"),
  P("Step 2","Cover your *essentials*","Housing, utilities, food, medicine, and getting to work.","debt-payoff-tracker.jpg"),
  P("Step 3","Call your card issuer *early*","Ask about hardship programs, a lower rate, or a new due date. Get terms in writing.","credit-card-debt.jpg")],
  "Questions to ask + free call log","Can't make your credit card minimum payment?",
  "You have more options than it feels like, and what you do before the due date matters most. What to ask your card issuer, plus a free call log, on smartshelfhub.com (link in bio).\n\n#creditcarddebt #debtfree #moneystress"))
R.append(("cc-balance-transfer","money_cc","Before you say yes","0% balance transfer? Ask these *first.*",[
  P("Question 1","What's the transfer *fee?*","Often a percentage of what you move. Work out the dollar amount.","credit-card-debt-log.jpg"),
  P("Question 2","When does the *0%* end?","And what rate applies to anything still left after that.","debt-snowball-avalanche-planner.jpg"),
  P("Do the math","$4,000 + 3% fee = *$4,120*","Over a 15-month promo, about $275 a month clears it in time. Hypothetical example.",None,4.8,
    [{"label":"Balance moved","value":4000,"display":"$4,000"},{"label":"With 3% fee","value":4120,"display":"$4,120","highlight":True}],"Hypothetical example")],
  "The full 7-question checklist","Balance transfer: ask these questions first",
  "A 0% balance transfer can help, or cost you more. Check the fee, the end date, and the rate after. Full 7-question checklist on smartshelfhub.com (link in bio).\n\n#creditcarddebt #balancetransfer #debtfree"))
R.append(("cc-irregular-income","money_cc","Gig, tips, freelance","Income changes every month? You can still pay off *debt.*",[
  P("Step 1","Find your *baseline*","A monthly income near the low end of your last 6–12 months. Plan on that.","debt-payoff-tracker.jpg"),
  P("Step 2","Pay in this *order*","Essentials, minimums, a small buffer, then extra to one debt.","credit-card-debt-log.jpg"),
  P("Lean month?","Essentials and *minimums* only","Use your buffer to fill the gap. Skipping extra payments is fine.","credit-card-debt.jpg")],
  "The full plan for changing pay","Pay off debt when your income changes",
  "Most budget advice assumes the same paycheck every month. If yours changes, plan on a baseline and set good-month and lean-month rules. Full plan on smartshelfhub.com (link in bio).\n\n#gigworker #debtfree #budgeting"))
R.append(("ai-what-is-ai","ai","For parents & teachers","How do you explain *AI* to a kid?",[
  P("Start here","AI is *software*","It runs on ordinary computers. It has no feelings or wishes.","ai.jpg"),
  P("Machine learning","It learns from *examples*","Show it thousands of labeled handwritten 7s, and it finds the patterns.","how-artificial-intelligence-works-activity-sheet.jpg"),
  P("The real test","Can it handle *new* examples?","If it only works on its practice pictures, it just memorized them.","ai-book.jpg")],
  "Free activity sheet + kids' guide","How to explain AI to kids 8–12",
  "AI is software that learns patterns from examples. A simple way to explain it to kids 8–12, plus a free activity sheet, on smartshelfhub.com (link in bio).\n\n#kidsstem #parentingtips #aiforkids"))
R.append(("ai-chatbot","ai","Ages 8–12","How does a chatbot actually *work?*",[
  P("Try this","Finish it: \"Once upon a *…*\"","You thought \"time.\" A chatbot does the same: it predicts what comes next.","what-is-a-chatbot-activity-sheet.jpg"),
  P("Step by step","It writes one *token* at a time","A token is a word or part of a word.","ai.jpg"),
  P("Remember","It can sound *sure* and still be wrong","Check anything important with a reliable source or a trusted adult.","how-artificial-intelligence-works-activity-sheet.jpg")],
  "Free chatbot activity sheet","What is a chatbot? Explained for kids",
  "A chatbot predicts the next word, one small piece at a time. That's why it can sound sure and still be wrong. Kid-friendly explainer and free activity sheet on smartshelfhub.com (link in bio).\n\n#aiforkids #kidsstem #homeschool"))
R.append(("ai-chatgpt-safe","ai","For parents","Is ChatGPT safe for kids *8–12?*",[
  P("The rule","Not made for kids under *13*","OpenAI says so. With a younger child, an adult should be the one using it.","ai.jpg"),
  P("Worth knowing","An age rule isn't an age *check*","A child can type a different birthday, so the talk at home matters most.","what-is-a-chatbot-activity-sheet.jpg"),
  P("Ages 8–12","Use it *together*","With the adult at the keyboard.","ai-book.jpg")],
  "Full parent guide (checked Oct 2026)","Is ChatGPT safe for kids?",
  "ChatGPT isn't made for kids under 13. For ages 8–12, the safe way is together, with an adult at the keyboard. What the rules and parental controls say, on smartshelfhub.com (link in bio).\n\n#parentingtips #chatgpt #onlinesafety"))
R.append(("ai-training-data","ai","AI for kids","Why can AI mix up *cats* and *dogs?*",[
  P("Training data","AI learns from *examples*","Like pictures labeled \"cat\" or \"dog.\"","how-artificial-intelligence-works-activity-sheet.jpg"),
  P("The catch","Dogs on *grass*, cats on sofas","If every example looks like that, the model might learn \"grass means dog.\"","ai.jpg"),
  P("Data bias","Variety beats *quantity* alone","Show it a cat on grass, and it may get confused.","ai-book.jpg")],
  "Free kids' explainer + activity sheet","What is AI training data?",
  "If every dog photo is on grass, an AI might decide grass means dog. A simple way to explain training data and bias to kids 8–12, on smartshelfhub.com (link in bio).\n\n#aiforkids #kidsstem #teachersoftiktok"))
R.append(("pc-four-jobs","pc","Ages 8–12","Every computer does just *4* jobs",[
  P("Job 1","*Input*","Taking in information: keyboard, mouse, microphone.","how-computers-work-activity-sheet.jpg"),
  P("Jobs 2 and 3","*Processing* and *storage*","Following instructions, then keeping information for later.","computers.jpg"),
  P("Job 4","*Output*","Showing or sending a result: screen, speakers, printer.","parts-of-a-computer-activity-sheet.jpg")],
  "Free activity sheet for kids","How do computers work? 4 jobs",
  "A laptop, a phone and a game console all do the same 4 jobs: input, processing, storage and output. Free activity sheet for kids 8–12 on smartshelfhub.com (link in bio).\n\n#kidsstem #homeschool #howcomputerswork"))
R.append(("pc-ram-storage","pc","Explain it to kids","RAM or storage? Think of a *desk.*",[
  P("RAM","The *desk*","Holds what you're working on now. Very fast, cleared when the power goes off.","parts-of-a-computer-activity-sheet.jpg"),
  P("Storage","The *bookshelf*","Keeps apps, photos and games even when the computer is off.","how-computers-work-activity-sheet.jpg"),
  P("Opening an app","Shelf → desk → *CPU*","The app moves into memory so the CPU can work with it quickly.","computers.jpg")],
  "Free parts-of-a-computer sheet","RAM vs storage explained for kids",
  "RAM is the desk, storage is the bookshelf. One picture that helps kids 8–12 get how memory works. Free activity sheet on smartshelfhub.com (link in bio).\n\n#kidsstem #computerbasics #homeschool"))
R.append(("pc-binary","pc","Binary for kids","What does *1011* mean to a computer?",[
  P("Binary","Just two symbols: *0* and *1*","Like a light switch, off or on. One digit is a bit. 8 bits make a byte.","computers.jpg"),
  P("Place values","8 · 4 · 2 · *1*","Each binary position is worth double the one to its right.","how-computers-work-activity-sheet.jpg"),
  P("Add them up","8 + 0 + 2 + 1 = *11*","So binary 1011 is eleven. In ASCII, 01000001 is the letter A.","computers-book.jpg")],
  "Free kids' explainer","What is binary code? Explained for kids",
  "Computers store a huge amount of information with just 0 and 1. Here's how 1011 becomes eleven. Kid-friendly explainer on smartshelfhub.com (link in bio).\n\n#binary #kidsstem #codingforkids"))
R.append(("pc-bug","pc","Ages 8–12","Why do apps freeze? Meet the *bug.*",[
  P("What it is","A *mistake* in a program","Programs are exact lists of steps, and people write them.","what-is-a-computer-bug-activity-sheet.jpg"),
  P("Try this","Socks → tie laces → *shoes?*","A person spots the problem. A computer follows the steps exactly.","computers.jpg"),
  P("Fun fact: 1947","A real *moth* in a computer","Engineers taped it into their logbook. \"Bug\" was already used for technical problems.","computers-book.jpg")],
  "Free computer bug activity sheet","What is a computer bug? For kids",
  "A computer does exactly what the steps say, even when the steps are wrong. That's a bug. Plus the true story of the 1947 moth. Free activity sheet on smartshelfhub.com (link in bio).\n\n#kidsstem #codingforkids #funfacts"))
R.append(("net-how-it-works","net","Ages 8–12","What happens when you tap a *link?*",[
  P("The Internet","A network of *networks*","Homes, schools and companies, all linked and following shared rules.","how-the-internet-works-activity-sheet.jpg"),
  P("Wi-Fi","The *last* short hop","Radio waves carry information between your device and the nearby router.","internet.jpg"),
  P("Fun fact","Nobody *owns* the whole Internet","Many groups own the pieces. Shared rules called protocols make them work together.","internet-book.jpg")],
  "Free activity sheet + kids' guide","How does the Internet work? For kids",
  "A page from across the world shows up in about a second. Here's the journey, explained for kids 8–12. Free activity sheet on smartshelfhub.com (link in bio).\n\n#kidsstem #howtheinternetworks #homeschool"))
R.append(("net-safety-rules","net","For kids 8–12","Internet safety rules every kid should *know*",[
  P("Rule 1","Keep personal info *private*","Full name, address, school, passwords.","internet-safety-activity-sheet.jpg"),
  P("Watch out","Photos can show *more*","A school logo, a street sign or a house number can show where you are.","internet.jpg"),
  P("Rule 2","Long, secret *passwords*","A different one for every account.","what-is-a-password-activity-sheet.jpg")],
  "All 5 rules + free activity sheet","Internet safety rules for kids",
  "Online safety works like crossing the road: a few rules make it safer. Keep personal info private, check photos before posting, use strong passwords. All 5 rules on smartshelfhub.com (link in bio).\n\n#internetsafety #parentingtips #kidsonline"))
R.append(("net-phishing","net","Spot the trick","\"You won a free game! Click here!\" *Should you?*",[
  P("Phishing","Someone *pretending* to be trusted","A fake bank, game, store, or even a friend.","what-is-phishing-activity-sheet.jpg"),
  P("Warning signs","*Hurry*, prizes, odd links","Real companies won't ask for your password in a message.","internet-safety-activity-sheet.jpg"),
  P("What to do","Stop. Tell a *grown-up.*","Don't click or reply. It's not your fault. Even adults get fooled.","internet.jpg")],
  "Free phishing activity sheet","What is phishing? For kids",
  "Phishing messages are bait: free prizes, a rush, a link that looks almost right. Teach kids to stop and tell a grown-up. Free activity sheet on smartshelfhub.com (link in bio).\n\n#onlinesafety #parentingtips #phishing"))
R.append(("net-passwords","net","Ages 8–12","Is your kid's password easy to *guess?*",[
  P("Weak","*cat* · password · 123456","Short, common, or a name, pet or birthday.","what-is-a-password-activity-sheet.jpg"),
  P("Strong","Long is *strong*","Join unrelated words into a passphrase. Make up your own.","internet-safety-activity-sheet.jpg"),
  P("Also","One account, *one* password","If one is found out, the others stay safe.","internet.jpg")],
  "Free password activity sheet","What makes a strong password? For kids",
  "Length matters most. A passphrase of unrelated words is long, hard to guess, and easier to remember. Kid-friendly guide and free activity sheet on smartshelfhub.com (link in bio).\n\n#onlinesafety #passwords #parentingtips"))

posts = []
for k, (slug, book, hk, hook, pts, cta, ttl, cap) in enumerate(R):
    b = B[book]
    path = os.path.join(H, f"{slug}.json")
    if pts is None:
        spec = json.load(open(os.path.join(H, "..", "drafts", "2026-12-09_tiktok_snowball-vs-avalanche.json")))
    else:
        spec = {"scenes": [{"kind": "hook", "kicker": hk, "title": hook, "image": b["cover"], "seconds": 3.4}] + pts +
                [{"kind": "cta", "title": cta, "image": b["cover"], "seconds": 4}],
                "url": b["url"], "bgColor": b["bg"], "accentColor": b["ac"], "textColor": "#FFFFFF"}
    spec["music"] = "music/calm-lofi.mp3"
    spec["musicStartSeconds"] = [0, 12, 24, 34][k % 4]
    json.dump(spec, open(path, "w"), indent=2)
    posts.append({"slug": slug, "book": book, "title": ttl, "caption": cap})
json.dump(posts, open(os.path.join(H, "posts.json"), "w"), indent=2)
print(len(posts), "specs")

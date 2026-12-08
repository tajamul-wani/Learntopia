/**
 * English content overlay: bodies of text, fetched when a route that renders
 * them is opened.
 *
 * The line between this file and translations.js is what the reader is
 * waiting on:
 *
 *   - read while painting, or by an effect that fires on mount, so it cannot
 *     wait for a fetch            -> translations.js
 *   - the body copy of one page, reachable only through its own lazy route,
 *     and absent until that route loads anyway -> here
 *
 * `translations.js` already carries the headings and labels of the legal and
 * documentation pages; these namespaces add their long `sections` bodies on
 * top, through the deep merge in LanguageContext.
 *
 * The UI namespaces — nav, common, toasts, modals, quiz, contact, thankYou,
 * notFound — were in here briefly and caused a bug: deleting an account
 * reloads the home page and fires `toasts.profileDeleted` from an effect,
 * which ran before this module arrived and printed the key path at the
 * reader. They are 2.6K gzip and belong in the dictionary that exists before
 * the first paint. Do not move them back.
 *
 * See ./index.js for how this loads.
 */

const content = {
  privacy: {
    footerTitle: "Questions about your privacy?",
    footerPre: "Contact us at",
    footerEmail: "Email Privacy Team",
    footerMid: "or review our",
    footerTerms: "Terms of Service",
    sections: [
      { heading: "1. Introduction", body: ["This Privacy Policy explains how Learntopia (\"we\", \"us\", \"our\") collects, uses, stores, and protects your information when you use our website and services (the \"Service\"). We are committed to handling your data responsibly and to collecting only what is necessary to provide the Service.", "By using Learntopia, you agree to the practices described in this policy."] },
      { heading: "2. Information We Collect", body: ["We collect the following limited categories of information:"], list: ["Account information — your display name and email address, provided when you register or through your Google account if you use Google sign-in.", "Profile photo — only where one is provided by your Google account.", "Learning data — the courses you enrol in, your module and course progress, your quiz attempts and scores, and your daily login streak.", "Technical data — authentication session tokens required to keep you securely signed in."] },
      { heading: "3. How We Collect Information", body: ["We collect information directly from you when you create an account or use features of the Service, and automatically as you make progress through courses and quizzes. If you choose to sign in with Google, we receive basic profile details (name, email, and photo) from Google in accordance with your Google account settings."] },
      { heading: "4. How We Use Your Information", body: ["We use your information solely to operate and improve the Service, specifically to:"], list: ["Create and secure your account and maintain your authenticated session.", "Save and display your course enrolments, progress, and quiz scores on your dashboard.", "Calculate and display daily login streaks and leaderboard rankings.", "Provide the core educational features of the platform.", "Maintain the security, integrity, and reliability of the Service."] },
      { heading: "5. How We Store and Protect Your Data", body: ["Your data is stored using Google Firebase — specifically Firebase Authentication and the Cloud Firestore database. Access is governed by strict server-side security rules which ensure that your profile, progress, and quiz data can be read and written only by you while you are authenticated.", "Leaderboard data (display name and total score only) is stored in a separate collection and is readable by any authenticated user. Your email address, course progress, and quiz history are never exposed through the leaderboard.", "We take reasonable technical measures to protect your information; however, no method of transmission or storage is completely secure."] },
      { heading: "6. Data Sharing and Disclosure", body: ["We respect your privacy and limit disclosure of your data. Specifically:"], list: ["We do not sell, rent, or trade your personal information to anyone.", "We do not use your data for targeted advertising.", "We share data only with the infrastructure provider (Google Firebase) that processes and stores it on our behalf.", "We may disclose information if required to do so by law or to protect the rights, safety, or security of users and the Service."] },
      { heading: "7. Children's Privacy", body: ["Learntopia is intended for children and teenagers, so we take children's privacy especially seriously. We collect only the minimal information required to deliver the learning experience and never request unnecessary personal details. We encourage parents and guardians to supervise their child's use of the Service.", "A parent or guardian may contact us at any time to review, correct, or request deletion of a child's information, and we will act on such requests promptly."] },
      { heading: "8. Cookies and Similar Technologies", body: ["We use only the storage strictly necessary to keep you signed in between visits, such as authentication session data managed by Firebase. We do not use advertising or cross-site tracking cookies."] },
      { heading: "9. Data Retention", body: ["We retain your information for as long as your account remains active or as needed to provide the Service. When you request deletion of your account, we will remove your associated personal data, except where we are required to retain it to comply with a legal obligation."] },
      { heading: "10. Your Rights and Choices", body: ["Depending on your location, you may have rights in relation to your personal data, including the right to:"], list: ["Access the personal information we hold about you.", "Request correction of inaccurate or incomplete information.", "Request deletion of your account and associated data.", "Withdraw consent for optional processing where applicable."] },
      { heading: "11. International Data Transfers", body: ["Because we use Google Firebase, your data may be processed and stored on servers located in other countries. Where data is transferred internationally, it remains subject to appropriate safeguards provided by the infrastructure provider."] },
      { heading: "12. Third-Party Services and Links", body: ["The Service depends on Google Firebase for authentication and storage, and your use of Google sign-in is also governed by Google's own privacy policy. The Service may occasionally reference third-party resources; we are not responsible for the privacy practices of those third parties."] },
      { heading: "13. Changes to This Policy", body: ["We may update this Privacy Policy from time to time. When we make material changes, we will revise the \"Last updated\" date at the top of this page and, where appropriate, provide additional notice. We encourage you to review this page periodically."] },
    ],
  },
  terms: {
    footerTitle: "Questions about these Terms?",
    footerPre: "Contact us at",
    footerEmail: "Email Support",
    footerMid: "or review our",
    footerPrivacy: "Privacy Policy",
    sections: [
      { heading: "1. Introduction and Acceptance", body: ["These Terms of Service (\"Terms\") govern your access to and use of the Learntopia website, courses, quizzes, and related services (collectively, the \"Service\"). By creating an account or otherwise using the Service, you confirm that you have read, understood, and agree to be bound by these Terms and by our Privacy Policy, which is incorporated here by reference.", "If you do not agree with any part of these Terms, you must not access or use the Service."] },
      { heading: "2. Definitions", body: ["For clarity, the following terms are used throughout this document:"], list: ["\"We\", \"us\", and \"our\" refer to the operator of Learntopia.", "\"You\" and \"User\" refer to any person who accesses or uses the Service.", "\"Content\" refers to all courses, modules, exercises, quizzes, text, graphics, and other material made available through the Service.", "\"Account\" refers to the personal profile you create to access features of the Service."] },
      { heading: "3. Eligibility and Parental Consent", body: ["The Service is designed as an educational tool for children and teenagers. If you are a minor, you may use the Service only with the knowledge, involvement, and consent of a parent or legal guardian, who agrees to be responsible for your use of the Service and for compliance with these Terms.", "By using the Service, you represent that you have the legal capacity to enter into these Terms, or that a parent or guardian has provided the necessary consent on your behalf."] },
      { heading: "4. Account Registration and Security", body: ["To access certain features, you must create an Account using a valid email address or a supported third-party sign-in provider (such as Google). You agree to provide accurate and complete information and to keep it up to date.", "You are responsible for safeguarding your login credentials and for all activity that occurs under your Account. You must notify us promptly of any unauthorized use of, or access to, your Account. We are not liable for any loss arising from your failure to keep your credentials secure."] },
      { heading: "5. Acceptable Use", body: ["You agree to use the Service only for lawful, educational purposes. In particular, you agree to:"], list: ["Use the courses, modules, and quizzes for genuine learning and self-assessment.", "Treat other users and the community with respect in any interaction.", "Comply with all applicable laws and these Terms while using the Service.", "Provide truthful information when creating and maintaining your Account."] },
      { heading: "6. Prohibited Activities", body: ["You must not, and must not attempt to:"], list: ["Copy, reproduce, resell, or redistribute any Content without our prior written permission.", "Interfere with, disrupt, or gain unauthorized access to the Service, its servers, or its underlying systems.", "Circumvent, disable, or tamper with any security or progress-tracking feature of the Service.", "Use the Service to transmit harmful, unlawful, or malicious material, or to harass any person.", "Use automated means to access the Service in a way that places unreasonable load on our infrastructure."] },
      { heading: "7. Intellectual Property", body: ["The Service and all Content — including the Learntopia name, logo, design, course materials, and software — are owned by us or our licensors and are protected by intellectual-property laws. Subject to your compliance with these Terms, we grant you a limited, non-exclusive, non-transferable, revocable licence to access and use the Service and Content for your own personal, non-commercial learning.", "No other rights are granted. All rights not expressly granted to you are reserved by us."] },
      { heading: "8. Educational Disclaimer", body: ["The Content is provided for general educational and informational purposes only. While we strive to keep it accurate and up to date, we make no warranty regarding the completeness or accuracy of any Content, and we do not guarantee any particular learning outcome, score, qualification, or result from using the Service."] },
      { heading: "9. Service Availability and Modifications", body: ["The Service is currently provided free of charge. We may add, modify, suspend, or discontinue any part of the Service at any time, and we may need to make the Service temporarily unavailable for maintenance or updates. We will make reasonable efforts to minimize disruption but are not liable for any unavailability of the Service."] },
      { heading: "10. Third-Party Services", body: ["The Service relies on third-party providers — including Google Firebase for authentication and data storage. Your use of such features may also be subject to the applicable third party's terms and policies. We are not responsible for the practices of third-party services."] },
      { heading: "11. Suspension and Termination", body: ["We may suspend or terminate your access to the Service, with or without notice, if you breach these Terms or misuse the Service. You may stop using the Service and request deletion of your Account at any time. Provisions that by their nature should survive termination — including intellectual-property, disclaimer, and liability provisions — will continue to apply."] },
      { heading: "12. Disclaimer of Warranties", body: ["The Service is provided on an \"as is\" and \"as available\" basis, without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, and non-infringement, to the maximum extent permitted by law."] },
      { heading: "13. Limitation of Liability", body: ["To the maximum extent permitted by applicable law, we will not be liable for any indirect, incidental, special, consequential, or punitive damages, or for any loss of data or goodwill, arising out of or related to your use of, or inability to use, the Service."] },
      { heading: "14. Indemnification", body: ["You agree to indemnify and hold us harmless from any claims, damages, or expenses arising out of your misuse of the Service or your breach of these Terms, to the extent permitted by applicable law."] },
      { heading: "15. Governing Law", body: ["These Terms are governed by the laws applicable in the operator's jurisdiction, without regard to conflict-of-law principles. Any dispute arising from these Terms will be handled by the competent courts of that jurisdiction."] },
      { heading: "16. Changes to These Terms", body: ["We may update these Terms from time to time. When we make material changes, we will revise the \"Last updated\" date at the top of this page and, where appropriate, provide additional notice. Your continued use of the Service after changes take effect constitutes acceptance of the revised Terms."] },
    ],
  },
  doc: {
    badge: "Documentation",
    title: "Learntopia Documentation",
    subtitle: "Complete guide to how Learntopia works for learners and parents: courses, quizzes, XP, leaderboards, Leo the AI tutor, and account privacy.",
    lastUpdated: "Last updated: December 2026",
    onThisPage: "On this page",
    quickJump: "Quick jump",
    copyLink: "Copy section link",
    copied: "Copied",
    backToTop: "Back to top",

    secOverview: "Overview",
    secOverviewBody1: "Learntopia is a free e-learning platform built for children and teenagers aged 7 to 16. It teaches coding, web development, mathematics, finance, and creative skills through structured courses, timed quizzes, and an AI tutor, with no ads and no paywalls.",
    secOverviewBody2: "You can browse courses and take quizzes as a guest right away. Creating a free account lets you enroll in courses, save module progress, earn XP and badges, keep a daily streak, download completion certificates, and appear on the leaderboard.",
    overviewLoopTitle: "The Learning Loop",
    overviewLoop: [
      { title: "Browse & Preview", text: "Explore the catalog by subject or search, and open any course preview to read the syllabus and module list before enrolling." },
      { title: "Enroll & Learn", text: "Enroll in one click to unlock sequential lesson cards (story, concept, fun fact, pro tip, example, activity, recap) and interactive exercises." },
      { title: "Earn XP & Badges", text: "Finish modules (+50 XP), complete courses (+100 XP), beat quiz high scores, and hit streak milestones to level up and collect badges." },
      { title: "Certificate & Rank", text: "Completed courses unlock a browser-generated completion certificate with a verification ID, and your total XP updates your leaderboard rank." },
    ],
    cardCourses: "Structured Courses",
    cardCoursesDesc: "Preview any syllabus, then enroll to unlock sequential modules and exercises.",
    cardQuizzes: "Timed Quizzes",
    cardQuizzesDesc: "10 randomized questions per topic with a 15-second timer and instant feedback.",
    cardTracking: "Progress & Rewards",
    cardTrackingDesc: "Personal dashboard, unified XP, 5 levels, badges, daily streaks, and certificates.",

    secGettingStarted: "Getting Started",
    gettingStartedHeading: "Getting Started",
    steps: [
      { step: "01", title: "Create a free account", text: "Select Sign Up or Get Started in the navigation bar. Register with an email and password, or sign in with Google in one click. You can also explore courses and quizzes first as a guest." },
      { step: "02", title: "Choose a username and avatar", text: "Pick a display name (no real name is required) and choose from 26 built-in avatars (10 Pets and 16 Characters). If you skip setup, you are assigned a random Pet avatar automatically." },
      { step: "03", title: "Preview and enroll in a course", text: "Open Courses, filter by subject or search by title, and open a course card to preview its modules. Click Enroll to start tracking your progress." },
      { step: "04", title: "Complete modules and quizzes", text: "Read each lesson card and pass the interactive exercise to unlock the next module. Visit Quizzes anytime for a timed 10-question challenge." },
    ],

    secCourses: "Courses & Modules",
    coursesHeading: "Courses & Modules",
    coursesIntro: "Courses are organized into sequential modules designed for learners aged 7 to 16. Every course can be previewed before enrolling, and progress saves automatically to your account.",
    coursesSubLoop: "Course Features",
    coursesSubRules: "Enrollment, Completion & Reset",
    tableColFeature: "Feature / Component",
    tableColDesc: "Behavior",
    coursesTable: [
      { concept: "Course Preview", behaviour: "Every course page shows the full syllabus, module count, and topic overview before you enroll." },
      { concept: "Lesson Player", behaviour: "Presents module content one card at a time across themed cards (Story, Concept, Fun Fact, Pro Tip, Example, Activity, Recap) with code syntax highlighting." },
      { concept: "Exercise Engine", behaviour: "Checks understanding using four interactive formats: Multiple Choice, True/False, Fill-in-the-Blank, and Tap-to-Connect Matching Pairs." },
      { concept: "Auto-Completion", behaviour: "Finishing the final module marks the course complete (validated by security rules), grants the course completion bonus, and unlocks your course badge." },
      { concept: "Certificates", behaviour: "Completed courses generate a downloadable completion certificate in your browser showing your display name, course title, date, and verification ID." },
      { concept: "Strict Focus Mode", behaviour: "Navigating away during an active quiz or module challenge prompts a confirmation dialog so you do not lose progress by accident." },
    ],
    coursesRulesList: [
      "Sequential unlocking: you must pass each module's comprehension exercise before the next module unlocks.",
      "Unenroll and rejoin: you can unenroll from a course in your Dashboard; rejoining later restores your saved module progress.",
      "Start Again: completed courses (100%) show a Start Again option so you can replay lessons for practice without re-earning module or course XP.",
    ],

    secQuizzes: "Quizzes",
    quizzesHeading: "Quizzes",
    quizzesIntro: "Quizzes are topic-based, timed assessments open to both guests and signed-in learners. Only finished attempts that reach the results screen are saved.",
    quizMeta: [
      { label: "Timer", value: "15 seconds per question, resetting on every new question." },
      { label: "Question pool", value: "10 randomized questions per attempt drawn from a larger topic pool, so retakes feel fresh." },
      { label: "Feedback", value: "Each answer reveals the correct option immediately before advancing." },
      { label: "Completion rule", value: "Exiting a quiz early logs nothing and grants no partial XP. Scores are saved only on the results screen." },
      { label: "XP & Retakes", value: "You earn +10 XP for each correct answer beyond your previous best score on that quiz (up to 100 XP total per quiz). Retaking with the same or lower score earns 0 extra XP." },
      { label: "Guest scores", value: "Guests can play any quiz and use the Sign Up or Log In prompt on the results screen to save that score to a new or existing account." },
    ],

    secXpBadges: "XP, Levels, Badges & Streaks",
    xpHeading: "XP, Levels, Badges & Streaks",
    xpIntro: "Learntopia uses a single unified XP total across courses, quizzes, and streak milestones. XP grants are ledger-backed and claimed once per achievement so replaying cannot farm extra points.",
    xpSubLevels: "Level Progression",
    xpSubStreaks: "XP Rules, Badges & Streaks",
    xpLevels: [
      { range: "0 - 99 XP", name: "Level 1: Rookie Coder", desc: "Starting rank for every new learner." },
      { range: "100 - 249 XP", name: "Level 2: Code Explorer", desc: "Unlocked after your first couple of modules or quizzes." },
      { range: "250 - 499 XP", name: "Level 3: Byte Master", desc: "Reached through steady course and quiz progress." },
      { range: "500 - 999 XP", name: "Level 4: Logic Legend", desc: "Awarded to dedicated learners across multiple tracks." },
      { range: "1000+ XP", name: "Level 5: Grandmaster", desc: "Highest rank in Learntopia." },
    ],
    xpRulesList: [
      "Modules and courses: +50 XP per finished module (claimed once) and +100 XP per completed course (claimed once).",
      "Quizzes: +10 XP per new best-score point on a quiz. Repeating a quiz without beating your best score awards 0 XP.",
      "Badges: unlock course completion badges plus milestone badges (First Quiz, First Course, Scholar, Champion #1 on the leaderboard, Streak Master at 30 days, Perfect Score 100%, and Sharp Memory).",
      "Daily streaks: your streak increments once per calendar day (in your local timezone) when you sign in. Missing a day resets the streak to 1.",
      "Streak milestones: reaching 7 days (+20 XP), 15 days (+40 XP), or 30 days (+80 XP) shows a milestone claim popup on that day. If a streak resets and climbs again, milestones can be earned in the new cycle.",
    ],

    secLeaderboards: "Leaderboards",
    leaderboardsHeading: "Leaderboards",
    leaderboardsIntro: "The Leaderboard lets signed-in learners compare their total XP or filter by individual quiz topics.",
    leaderboardsCards: [
      { title: "Global & Per-Quiz Views", text: "View overall rankings by total XP, or select a specific quiz from the sidebar (on desktop) or filter bar (on mobile/tablet) and search learners by display name." },
      { title: "Public vs. Private Data", text: "Leaderboards are visible only to signed-in users and show only your display name, built-in avatar, and score. Your email, Google photo, course progress, and quiz history are never public." },
    ],

    secAiTutor: "AI Tutor",
    aiTutorHeading: "AI Tutor (Leo)",
    aiTutorIntro: "Leo is Learntopia's built-in AI tutor available inside course lessons. Leo helps explain concepts and give hints without giving away exercise answers directly.",
    aiTutorList: [
      "Course-aware context: every question sends the current course and module context so Leo stays focused on what you are studying.",
      "Private proxy: requests run through a Cloudflare Worker proxy to Google Gemini so API keys are never exposed in the browser.",
      "Safe use: never enter personal details (full name, email, phone number, address, or passwords) into AI tutor messages.",
    ],

    secDashboard: "Dashboard",
    dashboardHeading: "Dashboard",
    dashboardIntro: "Signed-in learners have a personal Dashboard with four tabs and summary metrics (Total XP, Day Streak, Enrolled Courses, and Completed Courses).",
    dashboardList: [
      "Learning tab: shows active enrolled courses, progress bars, a Continue Learning shortcut, and an option to unenroll.",
      "Finished tab: lists 100%-completed courses with quick access to certificates and the Start Again reset button.",
      "Quizzes tab: displays your best score per quiz and recent quiz attempts.",
      "Account tab: lets you edit your display name and avatar, manage Google photo visibility (private dashboard only), switch language, toggle sound, or permanently delete your account.",
    ],

    secAccount: "Profile & Account",
    accountHeading: "Profile & Account",
    accountIntro: "You control your profile appearance, language, audio preferences, and account lifecycle from the Dashboard Account tab or header controls.",
    accountCards: [
      { title: "Display Name & Avatars", text: "Update your display name and pick from 26 built-in avatars (10 Pets and 16 Characters) anytime. If you signed in with Google, you can optionally show your Google photo on your own private dashboard, while leaderboards always display your chosen avatar." },
      { title: "Language & Sound Effects", text: "Switch between English and Spanish across the entire app (UI, courses, quizzes, docs, and legal pages). Browser-synthesized Web Audio sound effects can be muted or unmuted anytime from the navigation bar." },
      { title: "Works Offline & Recovers Cleanly", text: "Temporary connection drops keep local progress safe and sync when you reconnect, and route error boundaries offer a clean reload option." },
      { title: "Self-Serve Account Deletion", text: "Deleting your account requires recent re-authentication (password or Google) and permanently removes your private profile, public leaderboard entry, enrolled courses, quiz attempts, gamification state, per-quiz scores, Firebase Auth account, and local browser cache." },
    ],

    secPrivacy: "Privacy & Safety",
    privacyHeading: "Privacy & Safety for Parents",
    privacyIntro: "Learntopia is built for young learners with strict data isolation and zero third-party advertising.",
    privacyList: [
      { title: "What is kept", text: "Only essential account data (email for login, chosen display name, avatar ID, XP, badges, streak, course progress, and quiz scores) is stored." },
      { title: "What is never public", text: "Emails, real names, Google profile photos, course progress, and detailed quiz histories are strictly private and enforced by server-side Firestore rules." },
      { title: "Bot & abuse protection", text: "Firebase App Check (reCAPTCHA v3) verifies real browser traffic, and server rules enforce monotonic XP and valid score bounds." },
      { title: "Parent contact", text: "Parents or guardians with privacy questions or data requests can reach out anytime via the Contact page." },
    ],

    secFaq: "FAQ",
    faqHeading: "FAQ & Troubleshooting",
    faq: [
      { q: "Do I need an account to use Learntopia?", a: "No. Guests can browse courses and take quizzes. Creating a free account saves your course progress, XP, badges, streaks, and certificates." },
      { q: "Why did replaying a module or quiz not give me more XP?", a: "Each module (+50 XP) and course (+100 XP) pays once. Quizzes pay +10 XP only for each point above your previous best score on that quiz." },
      { q: "Why is my quiz score missing from the leaderboard?", a: "Only completed quizzes that reach the results screen are saved. Leaving a quiz early logs nothing." },
      { q: "How does the daily streak work?", a: "Your streak increases by 1 on each new calendar day (local timezone) that you sign in. Missing a calendar day resets the streak to 1." },
      { q: "Can I unenroll or reset a completed course?", a: "Yes. You can unenroll from the Dashboard Learning tab (your progress stays saved if you rejoin) or reset a 100%-complete course with Start Again." },
      { q: "Is Learntopia free and ad-free?", a: "Yes. Every course, quiz, certificate, and AI tutor feature is 100% free with no ads or subscriptions." },
      { q: "What happens when I delete my account?", a: "Your Firebase Auth account, private profile, enrolled courses, quiz history, gamification state, leaderboard entries, and local cache are permanently deleted." },
    ],

    footerTitle: "Something missing or unclear?",
    footerPre: "Reach out via the",
    footerContact: "Contact page",
    footerMid: "or review our",
    footerTerms: "Terms",
    footerAnd: "and",
    footerPrivacy: "Privacy Policy",
  },
};

export default content;

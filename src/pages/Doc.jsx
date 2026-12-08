import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../Components/ui/Icon";
import { useLanguage } from "../context/LanguageContext";

const NAVBAR_OFFSET = 128;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const SectionHeading = ({ id, title, as = "h2", copiedId, onCopy, copyLabel, copiedLabel }) => {
  const Tag = as;
  const isSub = as === "h3";
  const isCopied = copiedId === id;

  return (
    <div
      className={
        isSub
          ? "group flex items-center justify-between gap-3 pt-2 pb-2 mb-3 border-b border-white/[0.05]"
          : "group flex items-center justify-between gap-3 pb-3 mb-5 border-b border-white/[0.07]"
      }
    >
      <Tag
        id={id}
        className={
          isSub
            ? "scroll-mt-32 text-lg font-bold font-display text-ink-hi"
            : "scroll-mt-32 text-2xl font-bold font-display text-ink-hi"
        }
      >
        {title}
      </Tag>
      <button
        type="button"
        onClick={() => onCopy(id)}
        aria-label={`${copyLabel}: ${title}`}
        title={isCopied ? copiedLabel : copyLabel}
        className="inline-flex min-h-[28px] min-w-[28px] flex-none items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-surface-2 px-2 py-1 text-xs font-medium text-ink-low transition-colors hover:border-violet-400/50 hover:text-ink-hi focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
      >
        <Icon name={isCopied ? "check" : "link"} size="xs" className={isCopied ? "text-state-success" : ""} />
        <span className="hidden sm:inline">{isCopied ? copiedLabel : ""}</span>
      </button>
    </div>
  );
};

const Doc = () => {
  const { t, tRaw } = useLanguage();

  const navItems = useMemo(
    () => [
      { id: "overview", label: t("doc.secOverview") },
      { id: "getting-started", label: t("doc.secGettingStarted") },
      {
        id: "courses",
        label: t("doc.secCourses"),
        children: [
          { id: "courses-loop", label: t("doc.coursesSubLoop") },
          { id: "courses-rules", label: t("doc.coursesSubRules") },
        ],
      },
      { id: "quizzes", label: t("doc.secQuizzes") },
      {
        id: "xp-badges",
        label: t("doc.secXpBadges"),
        children: [
          { id: "xp-levels", label: t("doc.xpSubLevels") },
          { id: "xp-streaks", label: t("doc.xpSubStreaks") },
        ],
      },
      { id: "leaderboards", label: t("doc.secLeaderboards") },
      { id: "ai-tutor", label: t("doc.secAiTutor") },
      { id: "dashboard", label: t("doc.secDashboard") },
      { id: "account", label: t("doc.secAccount") },
      { id: "privacy", label: t("doc.secPrivacy") },
      { id: "faq", label: t("doc.secFaq") },
    ],
    [t]
  );

  const flatIds = useMemo(() => {
    const ids = [];
    for (const item of navItems) {
      ids.push(item.id);
      if (item.children) {
        for (const child of item.children) ids.push(child.id);
      }
    }
    return ids;
  }, [navItems]);

  const parentOf = useMemo(() => {
    const map = {};
    for (const item of navItems) {
      map[item.id] = item.id;
      if (item.children) {
        for (const child of item.children) map[child.id] = item.id;
      }
    }
    return map;
  }, [navItems]);

  const [activeId, setActiveId] = useState("overview");
  const [copiedId, setCopiedId] = useState(null);
  const [showTop, setShowTop] = useState(false);
  const mobilePillRefs = useRef({});
  const copyTimerRef = useRef(null);

  const scrollToId = useCallback((id, updateHash = true) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
    setActiveId(id);
    if (updateHash && window.location.hash !== `#${id}`) {
      window.history.replaceState(null, "", `#${id}`);
    }
  }, []);

  const handleCopyLink = useCallback(async (id) => {
    const url = `${window.location.origin}/doc#${id}`;
    window.history.replaceState(null, "", `#${id}`);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      // Clipboard may be unavailable in restricted contexts; hash is still updated.
    }
    setCopiedId(id);
    clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedId(null), 1600);
  }, []);

  useEffect(() => () => clearTimeout(copyTimerRef.current), []);

  // Scroll to hash on initial load or hashchange
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && flatIds.includes(hash)) {
        requestAnimationFrame(() => scrollToId(hash, false));
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [flatIds, scrollToId]);

  // Scroll-spy + back-to-top visibility
  useEffect(() => {
    const updateActive = () => {
      setShowTop(window.scrollY > 360);
      const scrollMarker = window.scrollY + NAVBAR_OFFSET + 32;
      let current = flatIds[0];
      for (const id of flatIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const absTop = el.getBoundingClientRect().top + window.scrollY;
        if (absTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [flatIds]);

  // Keep the active section pill visible in the mobile horizontal bar
  const activeTopId = parentOf[activeId] || activeId;
  useEffect(() => {
    const pill = mobilePillRefs.current[activeTopId];
    if (pill?.scrollIntoView) {
      pill.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeTopId]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const loopSteps = tRaw("doc.overviewLoop") || [];
  const overviewCards = [
    { icon: "book", title: t("doc.cardCourses"), text: t("doc.cardCoursesDesc") },
    { icon: "clock", title: t("doc.cardQuizzes"), text: t("doc.cardQuizzesDesc") },
    { icon: "bar-chart", title: t("doc.cardTracking"), text: t("doc.cardTrackingDesc") },
  ];

  const copyLabel = t("doc.copyLink");
  const copiedLabel = t("doc.copied");

  return (
    <div className="container-page py-10 md:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Page header */}
        <header className="border-b border-white/[0.08] pb-8 mb-8 xl:mb-10">
          <span className="inline-block rounded-md border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-widest text-violet-300 mb-3">
            {t("doc.badge")}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-ink-hi">
            {t("doc.title")}
          </h1>
          <p className="mt-3 max-w-2xl text-ink-low leading-relaxed">{t("doc.subtitle")}</p>
          <p className="mt-2 text-xs text-ink-low/70">{t("doc.lastUpdated")}</p>
        </header>

        {/* Mobile / Tablet sticky horizontal section bar */}
        <div
          data-clips-intentionally
          className="xl:hidden sticky top-16 z-20 -mx-4 px-4 py-2.5 mb-8 border-y border-white/10 bg-ground"
        >
          <nav
            aria-label={t("doc.quickJump")}
            className="scroll-x flex items-center gap-2"
          >
            {navItems.map((item) => {
              const isActive = activeTopId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  ref={(el) => {
                    mobilePillRefs.current[item.id] = el;
                  }}
                  onClick={() => scrollToId(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={
                    isActive
                      ? "min-h-[36px] flex-none whitespace-nowrap rounded-full border border-violet-400/60 bg-violet-500/20 px-3.5 py-1.5 text-xs font-semibold text-ink-hi shadow-clay-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                      : "min-h-[36px] flex-none whitespace-nowrap rounded-full border border-white/10 bg-surface-2 px-3.5 py-1.5 text-xs font-semibold text-ink-low shadow-clay-sm transition-colors hover:border-violet-400/40 hover:text-ink-hi focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="xl:flex xl:gap-12">
          {/* Desktop sticky sidebar TOC */}
          <aside className="hidden w-60 flex-none xl:block">
            <div className="sticky top-24">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-ink-low/60">
                {t("doc.onThisPage")}
              </p>
              <nav aria-label={t("doc.onThisPage")} className="space-y-0.5">
                {navItems.map((item) => {
                  const isActive = activeId === item.id || activeTopId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() => scrollToId(item.id)}
                        aria-current={activeId === item.id ? "location" : undefined}
                        className={
                          isActive
                            ? "block w-full rounded-md border-l-2 border-violet-400 bg-violet-500/15 px-3 py-2 text-left text-sm font-semibold text-ink-hi transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                            : "block w-full rounded-md border-l-2 border-transparent px-3 py-2 text-left text-sm text-ink-low transition-colors hover:bg-white/[0.04] hover:text-ink-hi focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                        }
                      >
                        {item.label}
                      </button>
                      {item.children && (
                        <div className="mt-0.5 ml-3 space-y-0.5 border-l border-white/[0.06] pl-2">
                          {item.children.map((child) => {
                            const childActive = activeId === child.id;
                            return (
                              <button
                                key={child.id}
                                type="button"
                                onClick={() => scrollToId(child.id)}
                                aria-current={childActive ? "location" : undefined}
                                className={
                                  childActive
                                    ? "block w-full rounded-md px-2.5 py-1.5 text-left text-xs font-semibold text-violet-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                                    : "block w-full rounded-md px-2.5 py-1.5 text-left text-xs text-ink-low transition-colors hover:text-ink-hi focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                                }
                              >
                                {child.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={scrollToTop}
                className="mt-6 inline-flex min-h-[36px] items-center gap-2 rounded-lg border border-white/10 bg-surface-2 px-3 py-1.5 text-xs font-semibold text-ink-low shadow-clay-sm transition-colors hover:border-violet-400/40 hover:text-ink-hi focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Icon name="arrow-up" size="xs" />
                {t("doc.backToTop")}
              </button>
            </div>
          </aside>

          {/* Main documentation content */}
          <div className="min-w-0 flex-1 space-y-14">
            {/* 1. Overview */}
            <section data-doc-section aria-labelledby="overview">
              <SectionHeading
                id="overview"
                title={t("doc.secOverview")}
                copiedId={copiedId}
                onCopy={handleCopyLink}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
              />
              <p className="text-ink-low leading-relaxed">{t("doc.secOverviewBody1")}</p>
              <p className="mt-4 text-ink-low leading-relaxed">{t("doc.secOverviewBody2")}</p>

              {/* Learning loop */}
              <div className="mt-6 rounded-xl border border-white/10 bg-surface shadow-clay p-5">
                <h3 className="text-sm font-bold font-display uppercase tracking-wider text-violet-300 mb-3">
                  {t("doc.overviewLoopTitle")}
                </h3>
                <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {loopSteps.map((step, i) => (
                    <li key={step.title} className="rounded-lg border border-white/[0.07] bg-surface-2 p-3.5">
                      <span className="font-mono text-xs font-bold text-violet-400">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="mt-1 font-semibold text-sm text-ink-hi">{step.title}</p>
                      <p className="mt-1 text-xs text-ink-low leading-relaxed">{step.text}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {overviewCards.map((item) => (
                  <div key={item.title} className="rounded-xl border border-white/10 bg-surface shadow-clay p-5">
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/15 text-violet-300 shadow-clay-sm">
                      <Icon name={item.icon} size={18} />
                    </div>
                    <p className="font-semibold text-ink-hi text-sm">{item.title}</p>
                    <p className="mt-1 text-xs text-ink-low leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 2. Getting Started */}
            <section data-doc-section aria-labelledby="getting-started">
              <SectionHeading
                id="getting-started"
                title={t("doc.gettingStartedHeading")}
                copiedId={copiedId}
                onCopy={handleCopyLink}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
              />
              <ol className="space-y-5">
                {(tRaw("doc.steps") || []).map((item) => (
                  <li key={item.step} className="flex gap-5">
                    <span className="flex-none font-mono text-sm font-bold text-violet-400/80 pt-0.5">
                      {item.step}
                    </span>
                    <div className="border-l border-white/[0.06] pl-5">
                      <p className="font-semibold text-ink-hi">{item.title}</p>
                      <p className="mt-1.5 text-sm text-ink-low leading-relaxed">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* 3. Courses */}
            <section data-doc-section aria-labelledby="courses">
              <SectionHeading
                id="courses"
                title={t("doc.coursesHeading")}
                copiedId={copiedId}
                onCopy={handleCopyLink}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
              />
              <p className="text-ink-low leading-relaxed">{t("doc.coursesIntro")}</p>

              <div className="mt-6">
                <SectionHeading
                  id="courses-loop"
                  as="h3"
                  title={t("doc.coursesSubLoop")}
                  copiedId={copiedId}
                  onCopy={handleCopyLink}
                  copyLabel={copyLabel}
                  copiedLabel={copiedLabel}
                />
                <div className="rounded-xl border border-white/10 overflow-hidden bg-surface shadow-clay">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm min-w-[500px]">
                      <thead>
                        <tr className="border-b border-white/[0.07] bg-surface-2">
                          <th className="px-5 py-3.5 text-left font-semibold text-ink-hi w-2/5 sm:w-1/3">
                            {t("doc.tableColFeature")}
                          </th>
                          <th className="px-5 py-3.5 text-left font-semibold text-ink-hi w-3/5 sm:w-2/3">
                            {t("doc.tableColDesc")}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.04]">
                        {(tRaw("doc.coursesTable") || []).map((row) => (
                          <tr key={row.concept}>
                            <td className="px-5 py-3.5 font-medium text-ink-hi align-top">{row.concept}</td>
                            <td className="px-5 py-3.5 text-ink-low align-top leading-relaxed">{row.behaviour}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <SectionHeading
                  id="courses-rules"
                  as="h3"
                  title={t("doc.coursesSubRules")}
                  copiedId={copiedId}
                  onCopy={handleCopyLink}
                  copyLabel={copyLabel}
                  copiedLabel={copiedLabel}
                />
                <ul className="space-y-2.5">
                  {(tRaw("doc.coursesRulesList") || []).map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-ink-low">
                      <Icon name="arrow-right" size={14} className="mt-1 flex-none text-violet-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 4. Quizzes */}
            <section data-doc-section aria-labelledby="quizzes">
              <SectionHeading
                id="quizzes"
                title={t("doc.quizzesHeading")}
                copiedId={copiedId}
                onCopy={handleCopyLink}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
              />
              <p className="text-ink-low leading-relaxed">{t("doc.quizzesIntro")}</p>
              <div className="mt-6 space-y-3">
                {(tRaw("doc.quizMeta") || []).map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col sm:flex-row gap-1.5 sm:gap-4 rounded-lg border border-white/10 bg-surface-2 shadow-clay-sm px-4 sm:px-5 py-3.5"
                  >
                    <span className="sm:w-36 flex-none text-xs font-semibold uppercase tracking-wider text-violet-300 pt-0.5">
                      {item.label}
                    </span>
                    <span className="text-sm text-ink-low leading-relaxed">{item.value}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. XP, Levels, Badges & Streaks */}
            <section data-doc-section aria-labelledby="xp-badges">
              <SectionHeading
                id="xp-badges"
                title={t("doc.xpHeading")}
                copiedId={copiedId}
                onCopy={handleCopyLink}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
              />
              <p className="text-ink-low leading-relaxed">{t("doc.xpIntro")}</p>

              <div className="mt-6">
                <SectionHeading
                  id="xp-levels"
                  as="h3"
                  title={t("doc.xpSubLevels")}
                  copiedId={copiedId}
                  onCopy={handleCopyLink}
                  copyLabel={copyLabel}
                  copiedLabel={copiedLabel}
                />
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {(tRaw("doc.xpLevels") || []).map((lvl) => (
                    <div key={lvl.name} className="rounded-xl border border-white/10 bg-surface shadow-clay p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">{lvl.range}</p>
                      <p className="mt-1 font-semibold text-ink-hi">{lvl.name}</p>
                      <p className="mt-1 text-xs text-ink-low leading-relaxed">{lvl.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <SectionHeading
                  id="xp-streaks"
                  as="h3"
                  title={t("doc.xpSubStreaks")}
                  copiedId={copiedId}
                  onCopy={handleCopyLink}
                  copyLabel={copyLabel}
                  copiedLabel={copiedLabel}
                />
                <ul className="space-y-2.5">
                  {(tRaw("doc.xpRulesList") || []).map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-ink-low">
                      <Icon name="sparkles" size={14} className="mt-1 flex-none text-gold-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 6. Leaderboards */}
            <section data-doc-section aria-labelledby="leaderboards">
              <SectionHeading
                id="leaderboards"
                title={t("doc.leaderboardsHeading")}
                copiedId={copiedId}
                onCopy={handleCopyLink}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
              />
              <p className="text-ink-low leading-relaxed">{t("doc.leaderboardsIntro")}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {(tRaw("doc.leaderboardsCards") || []).map((card) => (
                  <div key={card.title} className="rounded-xl border border-white/10 bg-surface shadow-clay p-5">
                    <p className="text-sm font-semibold text-ink-hi mb-1.5">{card.title}</p>
                    <p className="text-sm text-ink-low leading-relaxed">{card.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. AI Tutor */}
            <section data-doc-section aria-labelledby="ai-tutor">
              <SectionHeading
                id="ai-tutor"
                title={t("doc.aiTutorHeading")}
                copiedId={copiedId}
                onCopy={handleCopyLink}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
              />
              <p className="text-ink-low leading-relaxed">{t("doc.aiTutorIntro")}</p>
              <ul className="mt-5 space-y-2.5">
                {(tRaw("doc.aiTutorList") || []).map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink-low">
                    <Icon name="robot" size={14} className="mt-1 flex-none text-sky" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 8. Dashboard */}
            <section data-doc-section aria-labelledby="dashboard">
              <SectionHeading
                id="dashboard"
                title={t("doc.dashboardHeading")}
                copiedId={copiedId}
                onCopy={handleCopyLink}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
              />
              <p className="text-ink-low leading-relaxed">{t("doc.dashboardIntro")}</p>
              <ul className="mt-5 space-y-2.5">
                {(tRaw("doc.dashboardList") || []).map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink-low">
                    <Icon name="arrow-right" size={14} className="mt-1 flex-none text-violet-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 9. Profile & Account */}
            <section data-doc-section aria-labelledby="account">
              <SectionHeading
                id="account"
                title={t("doc.accountHeading")}
                copiedId={copiedId}
                onCopy={handleCopyLink}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
              />
              <p className="text-ink-low leading-relaxed">{t("doc.accountIntro")}</p>
              <div className="mt-6 space-y-4">
                {(tRaw("doc.accountCards") || []).map((card, i) => {
                  const isSky = i % 2 === 1;
                  return (
                    <div
                      key={card.title}
                      className={`rounded-xl border bg-surface shadow-clay p-5 ${
                        isSky ? "border-sky/25" : "border-violet-500/25"
                      }`}
                    >
                      <p className={`text-sm font-semibold mb-1.5 ${isSky ? "text-sky" : "text-violet-300"}`}>
                        {card.title}
                      </p>
                      <p className="text-sm text-ink-low leading-relaxed">{card.text}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 10. Privacy & Safety for Parents */}
            <section data-doc-section aria-labelledby="privacy">
              <SectionHeading
                id="privacy"
                title={t("doc.privacyHeading")}
                copiedId={copiedId}
                onCopy={handleCopyLink}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
              />
              <p className="text-ink-low leading-relaxed">{t("doc.privacyIntro")}</p>
              <div className="mt-6 space-y-3">
                {(tRaw("doc.privacyList") || []).map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/10 bg-surface-2 shadow-clay-sm p-4"
                  >
                    <p className="text-sm font-semibold text-ink-hi">{item.title}</p>
                    <p className="mt-1 text-sm text-ink-low leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 11. FAQ & Troubleshooting */}
            <section data-doc-section aria-labelledby="faq">
              <SectionHeading
                id="faq"
                title={t("doc.faqHeading")}
                copiedId={copiedId}
                onCopy={handleCopyLink}
                copyLabel={copyLabel}
                copiedLabel={copiedLabel}
              />
              <dl className="space-y-6">
                {(tRaw("doc.faq") || []).map((item) => (
                  <div key={item.q} className="border-b border-white/[0.05] pb-6 last:border-0 last:pb-0">
                    <dt className="font-semibold text-ink-hi">{item.q}</dt>
                    <dd className="mt-2 text-sm text-ink-low leading-relaxed">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Footer note */}
            <div className="rounded-xl border border-white/10 bg-surface shadow-clay p-6">
              <p className="font-semibold text-ink-hi text-sm">{t("doc.footerTitle")}</p>
              <p className="text-xs text-ink-low mt-1">
                {t("doc.footerPre")}{" "}
                <Link to="/contact" className="text-violet-300 hover:underline">
                  {t("doc.footerContact")}
                </Link>{" "}
                {t("doc.footerMid")}{" "}
                <Link to="/terms" className="text-violet-300 hover:underline">
                  {t("doc.footerTerms")}
                </Link>{" "}
                {t("doc.footerAnd")}{" "}
                <Link to="/privacy" className="text-violet-300 hover:underline">
                  {t("doc.footerPrivacy")}
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Back-to-top button */}
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={t("doc.backToTop")}
          title={t("doc.backToTop")}
          className="fixed bottom-20 right-4 md:bottom-8 md:right-8 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-surface-2 text-ink-hi shadow-clay transition-colors hover:border-violet-400/60 hover:bg-violet-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <Icon name="arrow-up" size="sm" />
        </button>
      )}
    </div>
  );
};

export default Doc;

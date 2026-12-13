import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { toast } from "../context/ToastContext";
import Icon from "./ui/Icon";
import Logo from "./ui/Logo";
import AccountMenu from "./AccountMenu";
import StatusHud from "./gamification/StatusHud";
import { XpBar } from "./gamification/StatusPieces";
import LanguageSelector from "./LanguageSelector";
import { useAuth } from "../context/AuthContext";
import { useGamification } from "../context/GamificationContext";
import { useSound } from "../context/SoundContext";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import useMediaQuery from "../hooks/useMediaQuery";
import useHideOnScroll from "../hooks/useHideOnScroll";

import { parseProfileName } from "../utils/profileUtils";

const Navbar = () => {
  const navigate = useNavigate();
  const { currentUser, logOut } = useAuth();
  const { profile, photoURL, usePhoto, levelInfo } = useGamification();
  const { isMuted, toggleMute, playClick } = useSound();
  const { isLight, toggleTheme } = useTheme();
  const { t } = useLanguage();

  // The desktop header holds the nav, so it stays put. On a phone the bottom bar
  // is doing that job and the header is 58px the reader could have (LT-115).
  const { pathname } = useLocation();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const hidden = useHideOnScroll({ enabled: !isDesktop, resetKey: pathname });

  const { displayName: navDisplayName, avatarId: navAvatarId } = parseProfileName(
    profile,
    currentUser?.displayName || t("nav.dashboard")
  );
  const currentDisplayName = navDisplayName || t("nav.dashboard");
  const currentAvatarId = navAvatarId;

  const NAV_ITEMS = [
    { to: "/", label: t("nav.home"), end: true },
    { to: "/courses", label: t("nav.courses") },
    { to: "/quiz", label: t("nav.quiz") },
    { to: "/leaderboard", label: t("nav.leaderboard") },
    { to: "/contact", label: t("nav.contact") },
  ];

  const navItems = NAV_ITEMS.filter((item) => item.to !== "/leaderboard" || currentUser);

  const handleLogout = async () => {
    try {
      await logOut();
      toast.logout(t("toasts.loggedOut"));
      navigate("/");
    } catch (err) {
      console.error(err);
      toast.error(t("toasts.logoutFailedRetry"));
    }
  };

  return (
    <header
      data-testid="app-header"
      data-hidden={hidden ? "true" : "false"}
      className={`sticky top-0 z-50 select-none border-b border-white/[0.08] bg-ground-900/95 shadow-[0_4px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 will-change-transform motion-reduce:transition-none lg:translate-y-0 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav className="container-page relative flex items-center justify-between py-3.5">
        {/* Zone 1 (Left): Brand Logo */}
        {/* Signed in, the header carries only the brand and the account menu,
            so the wordmark fits at every width. Signed out it still shares the
            row with the language, sound and sign-in controls, which is what
            `tightNav` holds it back for. */}
        <NavLink to="/" className="flex items-center">
          <Logo tightNav={!currentUser} />
        </NavLink>

        {/* Zone 2 (Center): Flex-Centered Desktop Links */}
        <ul className="hidden flex-1 items-center justify-center gap-5 px-2 lg:flex lg:gap-3.5 xl:gap-6 2xl:gap-8 xl:px-4">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `nav-li text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
                    isActive ? "text-sky drop-shadow-[0_0_12px_rgba(78,197,232,0.4)]" : "text-ink-low hover:text-ink-hi"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Zone 3 (Right): Balanced Controls & Auth Capsule */}
        <div className="hidden items-center gap-2.5 shrink-0 lg:flex">
          {/* Rank, XP and streak (LT-68). Renders nothing signed out. */}
          <StatusHud />
          {/* Language and sound are set once and then left alone, and a signed-in
              learner has both on their own Account tab. Repeating them in the
              header gave the same two controls two homes. Signed out there is no
              account to keep them in, so they stay. */}
          {!currentUser && (
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-surface-2 p-1 shadow-clay-sm">
            {/* Language Selector Dropdown */}
            <LanguageSelector />

            {/* Global Sound Toggle Button */}
            <button
              onClick={toggleMute}
              className={`h-[34px] flex items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-all duration-200 ${
                isMuted
                  ? "border-state-danger/30 bg-state-danger/10 text-state-danger hover:bg-state-danger/20"
                  : "border-sky/25 bg-sky/10 text-sky hover:border-sky/50 hover:bg-sky/20 hover:shadow-glow"
              }`}
              title={isMuted ? "Sound Effects: Muted (Click to Enable)" : "Sound Effects: Active (Click to Mute)"}
              aria-label={isMuted ? "Unmute sound effects" : "Mute sound effects"}
            >
              <Icon name={isMuted ? "volume-x" : "volume-2"} size={14} />
              <span className="text-[11px] font-bold uppercase tracking-wider">{isMuted ? t("common.off") : t("common.sfx")}</span>
            </button>

            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={() => {
                playClick();
                toggleTheme();
              }}
              data-testid="theme-toggle"
              aria-pressed={isLight}
              aria-label={isLight ? t("profile.switchToDark") : t("profile.switchToLight")}
              title={isLight ? t("profile.switchToDark") : t("profile.switchToLight")}
              className="grid h-[34px] w-[34px] place-items-center rounded-full border border-line/15 bg-surface-3/60 text-ink-hi transition-colors hover:border-violet-400/50 hover:text-violet-500"
            >
              <Icon name={isLight ? "moon" : "sun"} size={15} />
            </button>
          </div>
          )}

          {/* User Auth or Student Dashboard Profile Pill */}
          {/* One control for both account actions. Two side by side is what made
              this row too wide between 1024 and 1280. */}
          {currentUser ? (
            <AccountMenu
              displayName={currentDisplayName}
              avatarId={currentAvatarId}
              photoURL={usePhoto ? photoURL : null}
              onSignOut={handleLogout}
            />
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="h-[34px] flex items-center justify-center rounded-full border border-white/10 bg-surface-2 shadow-clay-sm px-4 text-xs font-bold text-ink-hi whitespace-nowrap transition-all duration-200 hover:border-white/20 hover:bg-surface-3"
              >
                {t("nav.login")}
              </button>
              <button
                type="button"
                onClick={() => navigate("/signUp")}
                className="h-[34px] flex items-center justify-center rounded-full bg-violet-600 px-5 text-xs font-extrabold text-white whitespace-nowrap shadow-clay-btn transition-all duration-200 hover:bg-violet-500"
              >
                {t("nav.signUp")}
              </button>
            </div>
          )}
        </div>

        {/* Mobile controls & hamburger button */}
        <div className="flex items-center gap-2 lg:hidden">
          <StatusHud variant="compact" />
          {!currentUser && <LanguageSelector />}

          {!currentUser && (
          <button
            type="button"
            onClick={() => {
              playClick();
              toggleTheme();
            }}
            data-testid="theme-toggle-mobile"
            aria-pressed={isLight}
            aria-label={isLight ? t("profile.switchToDark") : t("profile.switchToLight")}
            title={isLight ? t("profile.switchToDark") : t("profile.switchToLight")}
            className="grid h-9 w-9 place-items-center rounded-full border border-line/15 bg-surface-2 text-ink-hi shadow-clay-sm transition-colors hover:border-violet-400/50"
          >
            <Icon name={isLight ? "moon" : "sun"} size={17} />
          </button>
          )}

          {!currentUser && (
          <button
            onClick={toggleMute}
            className={`grid h-9 w-9 place-items-center rounded-full border transition-colors ${
              isMuted
                ? "border-state-danger/30 bg-state-danger/10 text-state-danger"
                : "border-sky/30 bg-sky/10 text-sky"
            }`}
            title={isMuted ? "Sound: Muted" : "Sound: Enabled"}
            aria-label={isMuted ? "Unmute sound effects" : "Mute sound effects"}
          >
            <Icon name={isMuted ? "volume-x" : "volume-2"} size={17} />
          </button>
          )}

          {/* Below 600px the profile tab goes straight to My Profile rather
              than raising a sheet, so Sign Out lives here instead — it is the
              only account action with nowhere else to be at that width. From
              600px up the sheet holds it, and this is not drawn. It returns
              with the header on any upward scroll. */}
          {currentUser && (
            <button
              type="button"
              onClick={handleLogout}
              aria-label={t("nav.logout")}
              title={t("nav.logout")}
              data-testid="header-sign-out"
              className="hidden h-9 w-9 place-items-center rounded-full border border-state-danger/25 bg-state-danger/[0.08] text-state-danger transition-colors hover:bg-state-danger/15 max-[599px]:grid"
            >
              <Icon name="logout" size={17} />
            </button>
          )}

          {!currentUser && (
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="h-9 rounded-full border border-white/10 bg-surface-2 px-3.5 text-xs font-bold text-ink-hi shadow-clay-sm transition-colors hover:bg-surface-3"
            >
              {t("nav.login")}
            </button>
          )}
        </div>
      </nav>

      {/* Progress through the current rank, as a hairline along the foot of the
          header. On a phone the row has no width to spare for a bar, and this
          costs it none: full width, two pixels, and it only exists when there
          is a next rank to move towards. */}
      {currentUser && levelInfo?.nextLevel && (
        <XpBar
          progressPct={levelInfo.progressPct ?? 0}
          trackClassName="h-0.5 w-full rounded-none lg:hidden"
        />
      )}
    </header>
  );
};

export default Navbar;

n.d(t, { x4: () => d, Lq: () => h, _n: () => g, mB: () => p, U0: () => f });
var r = n(775602),
    i = n(413599),
    l = n(253932),
    a = n(351906),
    o = n(157146);
let s = Object.freeze({
        baseTheme: "dark",
        customTheme: null,
        uiDensity: "default",
        messageDisplayCompact: !1,
        fontScale: 100,
        reducedMotion: !1,
        highContrast: !1,
        forcedColors: !1,
        underlineLinks: !1,
        formFactor: "desktop",
        hidePersonalInformation: !1,
    }),
    u = 221552 == n.j ? ["custom-theme-background", "custom-client-theme"] : null,
    c = [
        "--background-gradient-chat",
        "--background-accent",
        "--background-base-low",
        "--background-base-lower",
        "--background-base-lowest",
        "--background-scrim",
        "--background-scrim-lightbox",
        "--background-secondary-alt",
        "--background-surface-high",
        "--background-surface-higher",
        "--background-surface-highest",
        "--border-muted",
        "--border-normal",
        "--border-strong",
        "--border-subtle",
        "--card-background-default",
        "--card-border-default",
        "--card-primary-pressed-bg",
        "--card-secondary-bg",
        "--card-secondary-pressed-bg",
        "--channel-background-default",
        "--channel-icon",
        "--channel-text-area-placeholder",
        "--chart-mono-text-1",
        "--chart-mono-text-2",
        "--chart-mono-text-3",
        "--chart-mono-text-4",
        "--chart-mono-text-5",
        "--chart-mono-text-6",
        "--chart-mono-text-7",
        "--chart-neutral",
        "--chat-background",
        "--chat-background-default",
        "--chat-border",
        "--chat-text-muted",
        "--control-secondary-border-active",
        "--control-secondary-border-default",
        "--embed-background",
        "--embed-background-alternate",
        "--icon-default",
        "--icon-invert",
        "--icon-muted",
        "--icon-overlay-dark",
        "--icon-overlay-light",
        "--icon-status-offline",
        "--icon-strong",
        "--icon-subtle",
        "--input-background-default",
        "--input-border-default",
        "--input-border-hover",
        "--input-border-readonly",
        "--input-icon-default",
        "--input-placeholder-text-default",
        "--input-text-default",
        "--input-text-error-default",
        "--interactive-accent-background-default",
        "--interactive-background-active",
        "--interactive-background-default",
        "--interactive-background-hover",
        "--interactive-background-selected",
        "--interactive-icon-active",
        "--interactive-icon-default",
        "--interactive-icon-hover",
        "--interactive-muted",
        "--interactive-text-active",
        "--interactive-text-default",
        "--interactive-text-hover",
        "--message-background-hover",
        "--modal-background",
        "--modal-footer-background",
        "--progressbar-track-background",
        "--reaction-background-active",
        "--reaction-background-default",
        "--reaction-background-hover",
        "--reaction-border-active",
        "--reaction-border-default",
        "--reaction-border-hover",
        "--reaction-text-active",
        "--reaction-text-default",
        "--reaction-text-hover",
        "--scrollbar-auto-scrollbar-color-thumb",
        "--scrollbar-auto-scrollbar-color-track",
        "--scrollbar-auto-thumb",
        "--scrollbar-thin-thumb",
        "--scrollbar-thin-track",
        "--spoiler-hidden-background",
        "--spoiler-hidden-background-hover",
        "--spoiler-revealed-background",
        "--text-code",
        "--text-code-comment",
        "--text-code-variable",
        "--text-default",
        "--text-invert",
        "--text-muted",
        "--text-status-offline",
        "--text-strong",
        "--text-subtle",
    ];
function d(e) {
    switch (e) {
        case "light":
        case "midnight":
        case "darker":
            return e;
        default:
            return "dark";
    }
}
function h() {
    if ("u" < typeof document || "u" < typeof window) return null;
    let e = document.documentElement,
        t = u.filter((t) => e.classList.contains(t));
    if (0 === t.length) return null;
    let n = window.getComputedStyle(e),
        r = {};
    for (let e = 0; e < n.length; e++) {
        let t = n.item(e);
        t.startsWith("--custom-") && (r[t] = n.getPropertyValue(t).trim());
    }
    for (let e of c) {
        let t = n.getPropertyValue(e).trim();
        "" !== t && (r[e] = t);
    }
    return { classNames: t, variables: r };
}
function m() {
    let e =
        "u" > typeof window && "function" == typeof window.matchMedia
            ? window.matchMedia(o.U).matches
                ? "cozy"
                : "compact"
            : "cozy";
    return (0, o.d)(l.Xi.getSetting(), e);
}
function f() {
    let e = r.Ay.fontScale;
    return Number.isFinite(e) ? Math.round(100 * e) / 100 : s.fontScale;
}
function p(e) {
    return {
        baseTheme: d(i.A.theme),
        customTheme: h(),
        uiDensity: m(),
        messageDisplayCompact: l.hH.getSetting(),
        fontScale: f(),
        reducedMotion: e,
        highContrast: r.Ay.isHighContrastModeEnabled,
        forcedColors: r.Ay.useForcedColors,
        underlineLinks: r.Ay.alwaysShowLinkDecorations,
        formFactor: "desktop",
        hidePersonalInformation: a.A.hidePersonalInformation,
    };
}
function g() {
    return {
        theme: d(i.A.theme),
        ui_density: m(),
        message_display_compact: String(l.hH.getSetting()),
        font_scale: String(f()),
        reduced_motion: String(r.Ay.useReducedMotion),
        high_contrast: String(r.Ay.isHighContrastModeEnabled),
        forced_colors: String(r.Ay.useForcedColors),
        underline_links: String(r.Ay.alwaysShowLinkDecorations),
        hide_personal_information: String(a.A.hidePersonalInformation),
    };
}

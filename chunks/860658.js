r.d(t, { x4: () => s, Lq: () => h, _n: () => f, mB: () => m, U0: () => g });
var o = r(775602),
    a = r(413599),
    n = r(253932),
    c = r(351906),
    i = r(157146);
let d = Object.freeze({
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
    u = ["custom-theme-background", "custom-client-theme"],
    l = [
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
function s(e) {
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
    let r = window.getComputedStyle(e),
        o = {};
    for (let e = 0; e < r.length; e++) {
        let t = r.item(e);
        t.startsWith("--custom-") && (o[t] = r.getPropertyValue(t).trim());
    }
    for (let e of l) {
        let t = r.getPropertyValue(e).trim();
        "" !== t && (o[e] = t);
    }
    return { classNames: t, variables: o };
}
function b() {
    let e =
        "u" > typeof window && "function" == typeof window.matchMedia
            ? window.matchMedia(i.U).matches
                ? "cozy"
                : "compact"
            : "cozy";
    return (0, i.d)(n.Xi.getSetting(), e);
}
function g() {
    let e = o.Ay.fontScale;
    return Number.isFinite(e) ? Math.round(100 * e) / 100 : d.fontScale;
}
function m(e) {
    return {
        baseTheme: s(a.A.theme),
        customTheme: h(),
        uiDensity: b(),
        messageDisplayCompact: n.hH.getSetting(),
        fontScale: g(),
        reducedMotion: e,
        highContrast: o.Ay.isHighContrastModeEnabled,
        forcedColors: o.Ay.useForcedColors,
        underlineLinks: o.Ay.alwaysShowLinkDecorations,
        formFactor: "desktop",
        hidePersonalInformation: c.A.hidePersonalInformation,
    };
}
function f() {
    return {
        theme: s(a.A.theme),
        ui_density: b(),
        message_display_compact: String(n.hH.getSetting()),
        font_scale: String(g()),
        reduced_motion: String(o.Ay.useReducedMotion),
        high_contrast: String(o.Ay.isHighContrastModeEnabled),
        forced_colors: String(o.Ay.useForcedColors),
        underline_links: String(o.Ay.alwaysShowLinkDecorations),
        hide_personal_information: String(c.A.hidePersonalInformation),
    };
}

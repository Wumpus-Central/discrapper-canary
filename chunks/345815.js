var o,
    r = s(310784),
    l = s.n(r),
    c =
        (((o = {}).THEME_BASE_MIX_AMOUNT = "--custom-theme-base-color-amount"),
        (o.THEME_TEXT_MIX_AMOUNT = "--custom-theme-text-color-amount"),
        (o.THEME_BASE_COLOR = "--custom-theme-base-color"),
        (o.THEME_TEXT_COLOR = "--custom-theme-text-color"),
        (o.THEME_BASE_COLOR_HSL = "--custom-theme-base-color-hsl"),
        (o.LIGHT_THEME_BASE_COLOR = "--custom-theme-base-color-light"),
        (o.LIGHT_THEME_TEXT_COLOR = "--custom-theme-text-color-light"),
        (o.LIGHT_THEME_BASE_COLOR_HSL = "--custom-theme-base-color-light-hsl"),
        (o.DARK_THEME_BASE_COLOR = "--custom-theme-base-color-dark"),
        (o.DARK_THEME_TEXT_COLOR = "--custom-theme-text-color-dark"),
        (o.DARK_THEME_BASE_COLOR_HSL = "--custom-theme-base-color-dark-hsl"),
        o);
function a(t) {
    let { primaryColor: e, secondaryColor: s, isDarkTheme: o } = t,
        r = l()(e),
        c = l()(s),
        [a, h] = r.luminance() > c.luminance() ? [r, c] : [c, r],
        m = h.get("hsl.h");
    (0 === m || Number.isNaN(m)) && (h = a);
    let u = o ? a.set("hsl.s", 1) : h.set("hsl.s", 1),
        n = u.get("hsl.h");
    return (
        (u = u.set("hsl.l", n >= 200 && n <= 300 ? (o ? 0.8 : 0.25) : o ? 0.95 : 0.15)),
        { base: o ? h.set("hsl.s", 1).set("hsl.l", 0.05) : a.set("hsl.s", 1).set("hsl.l", 0.9), text: u }
    );
}
function h(t) {
    let [e, s, o] = t.hsl();
    return `${Number.isNaN(e) ? 0 : e} ${100 * s}% ${100 * o}%`;
}
s.d(
    e,
    {},
    {
        FT: h,
        RB: c,
        Zk: function (t) {
            let { enabled: e, primaryColor: s, secondaryColor: o, baseMixAmount: r = 50, textMixAmount: l = 38 } = t,
                { base: c, text: m } = a({ primaryColor: s, secondaryColor: o, isDarkTheme: !0 }),
                { base: u, text: n } = a({ primaryColor: s, secondaryColor: o, isDarkTheme: !1 });
            return {
                "--custom-theme-base-color-amount": `${e ? r : 0}%`,
                "--custom-theme-text-color-amount": `${e ? l : 0}%`,
                "--custom-theme-base-color-light-hsl": h(u),
                "--custom-theme-base-color-light": u.css(),
                "--custom-theme-text-color-light": n.css(),
                "--custom-theme-base-color-dark-hsl": h(c),
                "--custom-theme-base-color-dark": c.css(),
                "--custom-theme-text-color-dark": m.css(),
            };
        },
    },
);

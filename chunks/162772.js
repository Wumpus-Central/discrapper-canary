(s.d(e, { hK: () => m, Gc: () => h, hm: () => n, dY: () => u, V9: () => i }), s(321073));
var o = s(310784),
    r = s.n(o),
    l = s(646514),
    c = s(462887),
    a = s(345815);
let h = "custom-theme-background",
    m = "custom-client-theme";
function u(t, e, s, o) {
    var l, m, u, n, i;
    let _,
        E,
        T,
        d,
        $,
        M,
        O,
        g,
        b = t.slice();
    1 === t.length && b.push(t[0]);
    let { darkestColor: H, lightestColor: R } =
            ((_ = (l = t).map((t) => r()(t).luminance())),
            { darkestColor: r()(l[_.indexOf(Math.min(..._))]), lightestColor: r()(l[_.indexOf(Math.max(..._))]) }),
        k = `linear-gradient(${e}deg, ${b.join(", ")})`,
        A =
            ((m = H),
            (u = R),
            (n = s),
            (i = o),
            (E = (0, c.M)(i)),
            (T = { light: r()(u).set("hsl.s", 1).set("hsl.l", 0.9), dark: r()(m).set("hsl.s", 1).set("hsl.l", 0.05) }),
            (d = 100 - n),
            ($ = `
      --custom-background-gradient-chat-opacity-base-light: 0.95;
      --custom-background-gradient-highest-opacity-base-light: 1.0;
      --custom-background-gradient-opacity-mix-amount: ${((30 + 0.7 * d) / 100).toFixed(2)};
      --custom-theme-border-color-amount: 5%;
      `),
            (M = E
                ? `
      ${a.RB.THEME_BASE_MIX_AMOUNT}: ${60 + 0.4 * d}%;
      ${a.RB.THEME_TEXT_MIX_AMOUNT}: 30%;
    `
                : `
      ${a.RB.THEME_BASE_MIX_AMOUNT}: ${30 + -0.2 * n}%;
      ${a.RB.THEME_TEXT_MIX_AMOUNT}: 40%;
    `),
            (O = `
      ${a.RB.DARK_THEME_BASE_COLOR}: ${T.dark.css()};
      ${a.RB.DARK_THEME_BASE_COLOR_HSL}: ${(0, a.FT)(T.dark)};
      ${a.RB.DARK_THEME_TEXT_COLOR}: ${r()(m)
          .set("hsl.l", ((100 - 0.1 * d) / 100).toFixed(2))
          .css()};
    `),
            (g = `
      ${a.RB.LIGHT_THEME_BASE_COLOR}: ${T.light.css()};
      ${a.RB.LIGHT_THEME_BASE_COLOR_HSL}: ${(0, a.FT)(T.light)};
      ${a.RB.LIGHT_THEME_TEXT_COLOR}: ${r()(u)
          .set("hsl.l", ((0.05 * d) / 100).toFixed(2))
          .css()};
    `),
            `${$}${M}${O}${g}`);
    return `.${h} {
      --custom-theme-background: ${k};
      --custom-background-gradient-opacity-multiplier: 1;
      ${A}
      }`;
}
function n(t, e) {
    let s,
        o = Number.isFinite((s = t.unsupported_overlayOpacityMultiplier ?? 1)) ? Math.min(1, Math.max(0, s)) : 1,
        r = l.A.unsafe_rawColors[t.colors[0].token].resolve({ saturation: 1 }).hex(),
        m = l.A.unsafe_rawColors[t.colors[t.colors.length - 1].token].resolve({ saturation: 1 }).hex(),
        u = (0, a.Zk)({ enabled: !0, primaryColor: r, secondaryColor: m, isDarkTheme: (0, c.M)(t.theme) }),
        n = `
      ${Object.entries(u)
          .map((t) => {
              let [e, s] = t;
              return `${e}: ${s};`;
          })
          .join("\n")}
    `;
    return `.${h} {
      --custom-theme-background: ${e};
      --custom-theme-primary-color: ${r};
      --custom-theme-secondary-color: ${m};
      --custom-background-gradient-opacity-multiplier: ${o};
      ${n}
    }`;
}
function i(t) {
    let e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        s = t.slice();
    return (1 === t.length && s.push(t[0]), `linear-gradient(${e}deg, ${s.join(", ")})`);
}

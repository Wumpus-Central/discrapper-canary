n.d(t, { A: () => x });
var r = n(582128),
    o = n(855986),
    a = n(736653),
    i = n(775602),
    l = n(253932),
    s = n(441195),
    _ = n(538544),
    c = n(230771),
    d = n(646514);
function u(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : d.A.colors.TEXT_OVERLAY_LIGHT.css;
    return { background: e, text: t, style: { backgroundColor: e }, textStyle: { color: t } };
}
let p = u(d.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css),
    m = {
        light: u(d.A.colors.BORDER_STRONG.css, d.A.colors.TEXT_OVERLAY_DARK.css),
        dark: u(d.A.colors.BORDER_STRONG.css),
    },
    g = {
        [c.eN.DIRECT]: p,
        [c.eN.ROLE]: u(d.A.unsafe_rawColors.TEAL_NEW_60.css),
        [c.eN.UNKNOWN]: p,
        [c.eN.EVERYONE]: u(d.A.colors.BACKGROUND_BRAND.css),
        [c.eN.LOW_IMPORTANCE]: m.dark,
    };
var h = n(652215);
function x(e, t) {
    var n, d;
    let u = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        p = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        x = (0, a.Ay)(),
        f = l.GC.useSetting(),
        [C, v] = (0, o.yK)([i.Ay], () => [i.Ay.useForcedColors, i.Ay.isHighContrastModeEnabled]),
        b = (0, _.V)("mention_badge_colors", !1),
        A = !C && b.enabled && f && t > 0 && (!p || b.colorUnreadBar),
        I = "channelId" in e ? e.channelId : void 0,
        y = "guildIds" in e ? e.guildIds.join(",") : "",
        k = r.useMemo(() => ("" === y ? void 0 : y.split(",")), [y]),
        w = (0, o.bG)(
            [s.A],
            () => {
                if (!A) return null;
                let e = null != k ? s.A.getGuildsKind(k) : null != I ? s.A.getChannelKind(I) : c.eN.UNKNOWN;
                return u ? (0, c.U0)([e, c.eN.LOW_IMPORTANCE]) : e;
            },
            [A, u, I, k],
        );
    return null == w
        ? void 0
        : ((n = v ? c.eN.DIRECT : w),
          (d = { lightTheme: x === h.NJ8.LIGHT }),
          n === c.eN.LOW_IMPORTANCE ? (d?.lightTheme ? m.light : m.dark) : g[n]);
}

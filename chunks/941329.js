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
function p(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : d.A.colors.TEXT_OVERLAY_LIGHT.css;
    return { background: e, text: t, style: { backgroundColor: e }, textStyle: { color: t } };
}
let u = p(d.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css),
    m = {
        light: p(d.A.colors.BORDER_STRONG.css, d.A.colors.TEXT_OVERLAY_DARK.css),
        dark: p(d.A.colors.BORDER_STRONG.css),
    },
    g = {
        [c.eN.DIRECT]: u,
        [c.eN.ROLE]: p(d.A.unsafe_rawColors.TEAL_NEW_60.css),
        [c.eN.UNKNOWN]: u,
        [c.eN.EVERYONE]: p(d.A.colors.BACKGROUND_BRAND.css),
        [c.eN.LOW_IMPORTANCE]: m.dark,
    };
var h = n(652215);
function x(e, t) {
    var n, d;
    let p = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        u = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        x = (0, a.Ay)(),
        C = l.GC.useSetting(),
        [f, b] = (0, o.yK)([i.Ay], () => [i.Ay.useForcedColors, i.Ay.isHighContrastModeEnabled]),
        v = (0, _.V)("mention_badge_colors", !1),
        A = !f && v.enabled && C && t > 0 && (!u || v.colorUnreadBar),
        I = "channelId" in e ? e.channelId : void 0,
        y = "guildIds" in e ? e.guildIds.join(",") : "",
        k = r.useMemo(() => ("" === y ? void 0 : y.split(",")), [y]),
        w = (0, o.bG)(
            [s.A],
            () => {
                if (!A) return null;
                let e = null != k ? s.A.getGuildsKind(k) : null != I ? s.A.getChannelKind(I) : c.eN.UNKNOWN;
                return p ? (0, c.U0)([e, c.eN.LOW_IMPORTANCE]) : e;
            },
            [A, p, I, k],
        );
    return null == w
        ? void 0
        : ((n = b ? c.eN.DIRECT : w),
          (d = { lightTheme: x === h.NJ8.LIGHT }),
          n === c.eN.LOW_IMPORTANCE ? (d?.lightTheme ? m.light : m.dark) : g[n]);
}

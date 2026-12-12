n.d(t, { A: () => I });
var i = n(582128),
    r = n(855986),
    a = n(736653),
    s = n(775602),
    l = n(253932),
    o = n(974873),
    d = n(538544),
    c = n(230771),
    u = n(646514);
function _(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : u.A.colors.TEXT_OVERLAY_LIGHT.css;
    return { background: e, text: t, style: { backgroundColor: e }, textStyle: { color: t } };
}
let E = _(u.A.colors.BACKGROUND_FEEDBACK_NOTIFICATION.css),
    A = {
        light: _(u.A.colors.BORDER_STRONG.css, u.A.colors.TEXT_OVERLAY_DARK.css),
        dark: _(u.A.colors.BORDER_STRONG.css),
    },
    f = {
        [c.eN.DIRECT]: E,
        [c.eN.ROLE]: _(u.A.unsafe_rawColors.TEAL_NEW_60.css),
        [c.eN.UNKNOWN]: E,
        [c.eN.EVERYONE]: _(u.A.colors.BACKGROUND_BRAND.css),
        [c.eN.LOW_IMPORTANCE]: A.dark,
    };
var h = n(652215);
function I(e, t) {
    var n, u;
    let _ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        E = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        I = (0, a.Ay)(),
        p = l.GC.useSetting(),
        [m, g] = (0, r.yK)([s.Ay], () => [s.Ay.useForcedColors, s.Ay.isHighContrastModeEnabled]),
        T = (0, d.V)("mention_badge_colors", !1),
        S = !m && T.enabled && p && t > 0 && (!E || T.colorUnreadBar),
        N = "channelId" in e ? e.channelId : void 0,
        C = "guildIds" in e ? e.guildIds.join(",") : "",
        O = i.useMemo(() => ("" === C ? void 0 : C.split(",")), [C]),
        R = (0, r.bG)(
            [o.A],
            () => {
                if (!S) return null;
                let e = null != O ? o.A.getGuildsKind(O) : null != N ? o.A.getChannelKind(N) : c.eN.UNKNOWN;
                return _ ? (0, c.U0)([e, c.eN.LOW_IMPORTANCE]) : e;
            },
            [S, _, N, O],
        );
    return null == R
        ? void 0
        : ((n = g ? c.eN.DIRECT : R),
          (u = { lightTheme: I === h.NJ8.LIGHT }),
          n === c.eN.LOW_IMPORTANCE ? (u?.lightTheme ? A.light : A.dark) : f[n]);
}

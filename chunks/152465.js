var l = n(582128),
    s = n(855986),
    a = n(267102),
    i = n(309010),
    r = n(652215);
let o = l.createContext(void 0);
n.d(
    t,
    {},
    {
        I: function (e) {
            let { guildId: t, context: n } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                c = l.useContext(o),
                u = void 0 !== e ? e : c,
                d = (0, a.Us)(),
                m = (0, s.bG)([i.Ay], () => i.Ay.getChannelId(t), [t]);
            return void 0 !== u ? u : (n ?? d) === r.BRT.POPOUT ? null : (m ?? null);
        },
        j: o,
    },
);

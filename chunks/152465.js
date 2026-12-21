var i = n(582128),
    r = n(855986),
    a = n(267102),
    s = n(309010),
    l = n(652215);
let o = i.createContext(void 0);
n.d(
    t,
    {},
    {
        I: function (e) {
            let { guildId: t, context: n } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                d = i.useContext(o),
                c = void 0 !== e ? e : d,
                u = (0, a.Us)(),
                _ = (0, r.bG)([s.Ay], () => s.Ay.getChannelId(t), [t]);
            return void 0 !== c ? c : (n ?? u) === l.BRT.POPOUT ? null : (_ ?? null);
        },
        j: o,
    },
);

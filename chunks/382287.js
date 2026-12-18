i(321073);
var r = i(409481),
    n = i(274652),
    a = i(820465),
    l = i(453771),
    o = i(927578),
    s = i(682901),
    d = i(146587);
i.d(
    t,
    {},
    {
        LJ: function (e) {
            return e.reduce((e, t) => (t.item.platform === n.x.WEB && e.push(t.item.file), e), []);
        },
        WQ: function (e, t, i) {
            let r = l.Hb(i ?? l.o2(t));
            return o.Ay.isPremium(e, s.PremiumTypes.TIER_2)
                ? d.intl.formatToPlainString(d.t.fxEKdS, { maxSize: r })
                : o.Ay.isPremium(e, s.PremiumTypes.TIER_1)
                  ? d.intl.formatToPlainString(d.t["Nr+LsZ"], { maxSize: r })
                  : d.intl.formatToPlainString(d.t.fxEKdS, { maxSize: r });
        },
        fJ: function (e) {
            let { files: t, guildId: i, canDeferSizeChecks: n = !0 } = e;
            if (n && (0, a.M)()) return !1;
            let o = (0, r.C)(l.o2(i));
            return Array.from(t).some((e) => e.size > o) || l.Aw(t);
        },
    },
);

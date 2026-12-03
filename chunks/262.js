var l = t(164636),
    a = t(253932),
    r = t(351906),
    i = t(287809),
    s = t(792996);
let o = "legacy_username";
t.d(
    n,
    {},
    {
        A: function (e, n) {
            let t = a.m$.useSetting(),
                d = (0, l.bG)([i.default], () => i.default.getCurrentUser()),
                u = (0, l.bG)([r.A], () => r.A.hidePersonalInformation);
            if (null == e) return [];
            let c = e?.getBadges() ?? [];
            return (
                null != d && d.id === e.userId && (void 0 !== n ? n : t) && (c = c.filter((e) => e.id !== o)),
                u &&
                    (c = c.map((e) => ({ ...e, description: e.id === o ? s.intl.string(s.t.Br1ls3) : e.description }))),
                c
            );
        },
        h: "quest_completed",
    },
);

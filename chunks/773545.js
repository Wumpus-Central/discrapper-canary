var r = n(582128),
    s = n(323889),
    i = n(855986),
    l = n(157695),
    u = n(907191),
    a = n(107195),
    o = n(153229),
    c = n(122760),
    d = n(194280),
    f = n(977416);
function E(e, t) {
    let n = (0, d.t)("quest-placement-refresh");
    (n || (0, o.N1)(), (0, o.r8)(e, t, n));
}
function C(e) {
    return (0, i.bG)([l.A], () => l.A.getAdDecisionsForPlacement(e)[0] ?? null, [e]);
}
n.d(
    t,
    {},
    {
        Dp: C,
        kW: function (e) {
            (0, u.k)(e, { fetch: E, callerSource: "questBar" });
        },
        r8: function (e, t) {
            let n = (0, i.bG)([c.A], () => c.A.getQuestPreviewOverride(t), [t]),
                l = C(e),
                u = (0, a.Yz)(l?.creative),
                o = (0, i.bG)([c.A], () => (null != u ? (c.A.quests.get(u) ?? null) : null), [u]),
                d = null == o || (0, f.Ic)(o) ? null : o,
                E = n ?? d,
                A = (0, a.I4)(l?.creative),
                _ = (0, a.Hc)(l?.creative);
            return (0, r.useMemo)(
                () =>
                    null != E
                        ? { type: s.p.QUEST, quest: E }
                        : null != A
                          ? { type: s.p.BOUNTY, bounty: A }
                          : null != _
                            ? { type: s.p.PLAYABLE, playable: _ }
                            : { type: s.p.NO_FILL },
                [E, A, _],
            );
        },
    },
);

var r = n(582128),
    i = n(323889),
    s = n(855986),
    l = n(157695),
    a = n(907191),
    u = n(107195),
    o = n(797553),
    c = n(122760),
    d = n(194280),
    f = n(977416);
function E(e, t) {
    let n = (0, d.t)("quest-placement-refresh");
    (n || (0, o.N1)(), (0, o.r8)(e, t, n));
}
function A(e) {
    return (0, s.bG)([l.A], () => l.A.getAdDecisionsForPlacement(e)[0] ?? null, [e]);
}
n.d(
    t,
    {},
    {
        Dp: A,
        kW: function (e) {
            (0, a.k)(e, { fetch: E, callerSource: "questBar" });
        },
        r8: function (e, t) {
            let n = (0, s.bG)([c.A], () => c.A.getQuestPreviewOverride(t), [t]),
                l = A(e),
                a = (0, u.Yz)(l?.creative),
                o = (0, s.bG)([c.A], () => (null != a ? (c.A.quests.get(a) ?? null) : null), [a]),
                d = null == o || (0, f.Ic)(o) ? null : o,
                E = n ?? d,
                C = (0, u.I4)(l?.creative),
                _ = (0, u.Hc)(l?.creative);
            return (0, r.useMemo)(
                () =>
                    null != E
                        ? { type: i.p.QUEST, quest: E }
                        : null != C
                          ? { type: i.p.BOUNTY, bounty: C }
                          : null != _
                            ? { type: i.p.PLAYABLE, playable: _ }
                            : { type: i.p.NO_FILL },
                [E, C, _],
            );
        },
    },
);

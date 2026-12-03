s.d(t, { A: () => j });
var n = s(477900),
    i = s(582128),
    a = s(289873),
    l = s(506988),
    r = s(859799),
    o = s(710969),
    c = s(814793),
    d = s(508380),
    u = s(221596),
    m = s(792996);
function x(e) {
    let { questId: t } = e;
    return (0, n.jsx)(d.i, {
        questId: t,
        fallbackReason: u.eA.EXCLUDED_QUEST,
        bodyText: m.intl.string(m.t.NIliWX),
        questContent: l.uF.EXCLUDED_QUEST_EMBED,
    });
}
var h = s(127219);
function f(e) {
    let { questId: t } = e;
    return (0, n.jsx)(d.i, {
        questId: t,
        fallbackReason: u.eA.NOT_SHAREABLE_QUEST,
        bodyText: m.intl.string(m.t.Rw9rwW),
        questContent: l.uF.NOT_SHAREABLE_QUEST_EMBED,
    });
}
var E = s(107543),
    g = s(980322);
function j(e) {
    let { questId: t } = e,
        {
            quests: s,
            excludedQuests: d,
            isFetchingCurrentQuests: u,
        } = (0, r.mL)({ fetchPolicy: "cache-or-network", callerSource: "embed" }),
        m = i.useMemo(() => (0, o.vc)(t, s, d), [t, s, d]),
        j = i.useMemo(() => d.find((e) => e.id === t), [t, d]);
    return u
        ? (0, n.jsx)(a.y, { className: g.u })
        : null == m
          ? null != j
              ? (0, n.jsx)(x, { questId: t })
              : (0, n.jsx)(h.l, { questId: t, reason: h.o.NOT_FOUND })
          : (0, c.E0)(m.config)
            ? (0, n.jsx)(E.M, { quest: m, location: l.uF.QUESTS_EMBED, sourceQuestContent: l.uF.QUESTS_EMBED }, m.id)
            : (0, n.jsx)(f, { questId: t });
}

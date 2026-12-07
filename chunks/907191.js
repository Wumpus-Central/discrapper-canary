n.d(t, { k: () => E });
var r = n(582128),
    u = n(855986),
    l = n(183636),
    i = n(506988),
    o = n(971276),
    a = n(887947),
    s = n(157695);
let d = (0, n(945810).mj)({
    name: "2026-11-ad-refresh-immediate-on-focus",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: {
        0: { enabled: !1 },
        1: { enabled: !1 },
        2: { enabled: !0 },
        3: { enabled: !0 },
        4: { enabled: !0 },
        5: { enabled: !0 },
        6: { enabled: !0 },
        7: { enabled: !0 },
        8: { enabled: !0 },
        9: { enabled: !0 },
    },
});
var c = n(107195),
    f = n(577090);
function A(e, t, n, r, u) {
    if (!(!(0, o.s)() || (e.length > 0 && e.every((e) => (0, c.sv)(e))))) {
        if ("focused" !== l.A.getState()) {
            e.length > 0 && (0, a.F)(t, Math.min(...e.map((e) => e.ttlMillis)), u);
            return;
        }
        !s.A.isFetchingAdToDeliverByPlacement(t) && s.A.canRefreshAd(t) && n(t, r);
    }
}
function E(e, t) {
    let { fetch: n, callerSource: o, refetchOnFocus: a } = t,
        { enabled: c } = d.useConfig(
            { location: e === i.p9.QUEST_HOME_BANNER_DESKTOP ? f.rE.QUEST_HOME_HERO : f.rE.QUESTS_BAR },
            { autoTrackExposure: null != e && null == a },
        ),
        E = a ?? c,
        _ = l.A.useState(),
        T = E ? _ : null,
        C = (0, u.bG)([s.A], () => (null == e ? null : s.A.getAdDecisionsForPlacement(e)), [e]);
    (0, r.useEffect)(() => {
        if (null == e || null == C) return;
        A(C, e, n, `${o}-open`, E);
        let t = setInterval(() => {
            A(s.A.getAdDecisionsForPlacement(e), e, n, `${o}-interval`, E);
        }, 3e4);
        return () => clearInterval(t);
    }, [C, e, n, o, T, E]);
}

n.d(t, { k: () => A });
var i = n(582128),
    r = n(855986),
    a = n(183636),
    s = n(506988),
    l = n(971276),
    o = n(887947),
    d = n(157695);
let c = (0, n(945810).mj)({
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
var u = n(107195),
    _ = n(577090);
function E(e, t, n, i, r) {
    if (!(!(0, l.s)() || (e.length > 0 && e.every((e) => (0, u.sv)(e))))) {
        if ("focused" !== a.A.getState()) {
            e.length > 0 && (0, o.F)(t, Math.min(...e.map((e) => e.ttlMillis)), r);
            return;
        }
        !d.A.isFetchingAdToDeliverByPlacement(t) && d.A.canRefreshAd(t) && n(t, i);
    }
}
function A(e, t) {
    let { fetch: n, callerSource: l, refetchOnFocus: o } = t,
        { enabled: u } = c.useConfig(
            { location: e === s.p9.QUEST_HOME_BANNER_DESKTOP ? _.rE.QUEST_HOME_HERO : _.rE.QUESTS_BAR },
            { autoTrackExposure: null != e && null == o },
        ),
        A = o ?? u,
        f = a.A.useState(),
        h = A ? f : null,
        I = (0, r.bG)([d.A], () => (null == e ? null : d.A.getAdDecisionsForPlacement(e)), [e]);
    (0, i.useEffect)(() => {
        if (null == e || null == I) return;
        E(I, e, n, `${l}-open`, A);
        let t = setInterval(() => {
            E(d.A.getAdDecisionsForPlacement(e), e, n, `${l}-interval`, A);
        }, 3e4);
        return () => clearInterval(t);
    }, [I, e, n, l, h, A]);
}

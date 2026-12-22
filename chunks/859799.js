(n.d(t, {
    F3: () => eB,
    L1: () => ep,
    NC: () => eI,
    mn: () => eA,
    FA: () => eq,
    Iq: () => eg,
    Du: () => eG,
    a5: () => eX,
    Qh: () => em,
    oH: () => eM,
    Cv: () => eJ,
    Hv: () => eC,
    Yl: () => eO,
    LS: () => eN,
    Vn: () => eD,
    zW: () => eQ,
    Wj: () => ex,
    do: () => ey,
    In: () => eV,
    C5: () => eK,
    UH: () => e9,
    H6: () => ez,
    O9: () => eH,
    YW: () => eU,
    S5: () => eR,
    Nb: () => e2,
    t9: () => e8,
    XD: () => e3,
    $P: () => e6,
    UX: () => eF,
    ZP: () => eS,
    j$: () => ew,
    L0: () => e7,
    fc: () => ev,
    aC: () => eY,
    mL: () => es,
    pT: () => e1,
    Kf: () => e$,
    tZ: () => ej,
    SD: () => eT,
    p5: () => eZ,
    Ns: () => e4,
    sb: () => e0,
    Qo: () => eW,
    I3: () => eP,
    RR: () => ek,
}),
    n(321073),
    n(801541));
var i,
    r,
    a,
    s = n(582128),
    l = n(435558),
    o = n(181370),
    d = n.n(o),
    u = n(889137),
    c = n(323889),
    _ = n(412703),
    E = n(114046),
    f = n(334951);
n(731355);
var A = n(517846),
    h = n(118751),
    I = n(462887),
    p = n(855986),
    m = n(736653),
    g = n(787389),
    T = n(157695);
(n(907191), n(107195));
var S = n(429913),
    N = n(669700),
    C = n(773669),
    O = n(253932),
    R = n(734057),
    y = n(417869),
    L = n(287809),
    b = n(129230),
    D = n(927813),
    v = n(403362),
    P = n(975571),
    M = n(723702),
    U = n(927578);
(n(845890), n(265704));
var w = n(178540),
    G = n(449010),
    x = n(122760),
    k = n(506988),
    F = n(914313),
    B = n(945810);
((0, B.mj)({
    name: "2026-09-quest-home-bounties-feature-gate",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
}),
    (0, B.mj)({
        name: "2026-11-quest-home-bounties-shared-ad-refresh",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: {
            0: { enabled: !1 },
            1: { enabled: !1 },
            2: { enabled: !1 },
            3: { enabled: !1 },
            4: { enabled: !1 },
            5: { enabled: !1 },
            6: { enabled: !1 },
            7: { enabled: !1 },
            8: { enabled: !1 },
            9: { enabled: !1 },
        },
    }));
let V = (0, B.mj)({
    name: "2026-07-renewable-end-date-sort",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var H = n(760914),
    j = n(971276),
    W = n(561844);
n(590202);
var Y = n(971649),
    K = n(651892),
    $ = n(710969),
    z = n(977416),
    X = n(639214),
    q = n(576761),
    Q = n(574112),
    J = n(417404),
    Z = n(792620),
    ee = n(814793),
    et = n(753386),
    en = n(577090),
    ei = n(652215),
    er = n(682901),
    ea = n(146587);
function es() {
    let e =
            arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : { fetchPolicy: "cache-only", callerSource: "unknown" },
        [t, n] = s.useState(!1),
        i = (0, p.yK)([x.A], () => [...x.A.quests.values()]),
        r = (0, p.yK)([x.A], () => [...x.A.excludedQuests.values()]),
        { isFetchingCurrentQuests: a, lastFetchedCurrentQuests: l } = (0, p.cf)([x.A], () => ({
            isFetchingCurrentQuests: x.A.isFetchingCurrentQuests,
            lastFetchedCurrentQuests: x.A.lastFetchedCurrentQuests,
        })),
        o = (0, j.s)();
    return (
        s.useEffect(() => {
            let i;
            switch (e.fetchPolicy) {
                case "cache-only":
                    return;
                case "cache-or-network":
                    i = 0 === l;
                    break;
                case "cache-and-network":
                    i = !0;
                    break;
                default:
                    e.fetchPolicy;
                    return;
            }
            i && o && !t && !a && (n(!0), (0, G.N1)());
        }, [e.fetchPolicy, o, t, a, l, e.callerSource]),
        { quests: i, excludedQuests: r, isFetchingCurrentQuests: a, hasFetched: t }
    );
}
function el(e, t, n, i) {
    let r = e.id === en.aJ,
        a = t.id === en.aJ,
        s = r && e.userStatus?.completedAt == null;
    if (s !== (a && t.userStatus?.completedAt == null)) return s ? -1 : 1;
    let l = !(0, z.Ic)(e),
        o = e.userStatus?.claimedAt != null,
        d = t.userStatus?.claimedAt != null,
        u = e.userStatus?.enrolledAt != null,
        c = t.userStatus?.enrolledAt != null,
        _ = 20 * D.A.Millis.MINUTE,
        E = e5(e, _),
        f = e5(t, _);
    if (l) {
        var A, h, I;
        let r,
            a,
            { questHomeHero: s, isQuestHomeHeroShelfEnabled: l } = n;
        if (null != s && !l) {
            let n = (0, ee.I0)(s, e.id),
                i = (0, ee.I0)(s, t.id);
            if (n || i) return n ? -1 : 1;
        }
        return E !== f && (E || f)
            ? E
                ? 1
                : -1
            : o !== d
              ? o
                  ? 1
                  : -1
              : u !== c
                ? u
                    ? -1
                    : 1
                : ((A = e),
                  (h = t),
                  (r = (I = i).get(A.id)),
                  (a = I.get(h.id)),
                  null != r && null != a
                      ? r !== a
                          ? r - a
                          : A.id !== h.id
                            ? A.id < h.id
                                ? -1
                                : 1
                            : 0
                      : null != r
                        ? -1
                        : null != a
                          ? 1
                          : eh(A.config.expiresAt, h.config.expiresAt, 1));
    }
    return o !== d ? (o ? -1 : 1) : u !== c ? (u ? -1 : 1) : eh(e.config.expiresAt, t.config.expiresAt, 0);
}
function eo(e, t, n) {
    return eh(e.config.startsAt, t.config.startsAt, 0);
}
function ed(e, t, n) {
    let i = e.userStatus?.enrolledAt,
        r = t.userStatus?.enrolledAt;
    return null == i && null == r
        ? eh(e.config.expiresAt, t.config.expiresAt, 0)
        : null != i && null == r
          ? -1
          : null == i && null != r
            ? 1
            : eh(i, r, 0);
}
function eu(e, t, n) {
    return eh(e.config.expiresAt, t.config.expiresAt, 1);
}
function ec(e, t) {
    switch (t) {
        case en.Pc.VIDEO:
            return (0, Z.vv)(e);
        case en.Pc.PLAY:
            return (0, Z.t)({ quest: e }) || (0, Z.fE)({ quest: e }) || (0, Z.vl)(e) || (0, Z.g5)(e) || (0, Z.Cr)(e);
        default:
            return !1;
    }
}
function e_(e, t) {
    switch (t) {
        case en.BQ.VIRTUAL_CURRENCY:
            return (0, J.ks)(e.config);
        case en.BQ.COLLECTIBLE:
            return (0, J.tU)(e.config);
        case en.BQ.IN_GAME:
            return (0, J.HG)(e.config) || (0, J.r7)(e.config);
        default:
            return !1;
    }
}
let eE = {},
    ef = {
        questHomeHero: null,
        isQuestHomeHeroShelfEnabled: !1,
        currentUserId: null,
        isRenewableEndDateSortEnabled: !1,
        isMobileQuestHomeSortPriorityEnabled: !1,
    };
function eA(e) {
    var t;
    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eE,
        i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ef,
        { sortMethod: r, filters: a } = n,
        s =
            null == a || 0 === a.length
                ? e
                : (function (e, t) {
                      if (0 === t.length) return e;
                      let n = (0, l.groupBy)(t, "group");
                      return e.filter((e) =>
                          Object.entries(n).every((t) => {
                              let n,
                                  [i, r] = t;
                              return (
                                  (n = (function (e) {
                                      switch (e) {
                                          case "task":
                                              return ec;
                                          case "reward":
                                              return e_;
                                      }
                                  })(i)),
                                  0 === r.length || r.some((t) => n(e, t.filter))
                              );
                          }),
                      );
                  })(e, a),
        o = (function (e, t, n) {
            let i = new Map();
            if (!n || null == t) return i;
            for (let n of e) {
                var r;
                (0, ee.iM)(n, en.Li.RENEWABLE_END_DATE) && i.set(n.id, ((r = n.id), d().v3(`${t}:${r}`) >>> 0));
            }
            return i;
        })(s, i.currentUserId, i.isRenewableEndDateSortEnabled),
        u =
            ((t = (function (e) {
                switch (e) {
                    case en.kL.MOST_RECENT:
                        return eo;
                    case en.kL.RECENTLY_ENROLLED:
                        return ed;
                    case en.kL.EXPIRING_SOON:
                        return eu;
                    case en.kL.SUGGESTED:
                    default:
                        return el;
                }
            })(r)),
            function (e, n) {
                let r = !(0, z.Ic)(e);
                return r !== !(0, z.Ic)(n) ? (r ? -1 : 1) : t(e, n, i, o);
            });
    return s.sort(u);
}
function eh(e, t, n) {
    return e.localeCompare(t) * (0 === n ? -1 : 1);
}
var eI = (((i = {}).ALL = "all"), (i.CLAIMED = "claimed"), (i.PREVIEW_TOOL = "preview_tool"), i),
    ep =
        (((r = {}).TAB = "tab"),
        (r.QUEST_ID = "quest_id"),
        (r.SORT = "sort"),
        (r.FILTER = "filter"),
        (r.AD_CREATIVE_IDS = "ad_creative_ids"),
        r);
function em(e) {
    let t,
        n,
        i,
        r,
        a,
        l,
        o,
        d,
        u = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eE,
        {
            quests: c,
            excludedQuests: _,
            isFetchingCurrentQuests: E,
            hasFetched: f,
        } = es({ fetchPolicy: "cache-and-network", callerSource: "use_filtered_quests" }),
        A = new Map(c.map((e) => [e.id, e])),
        h =
            ((t = (function () {
                let e = (0, p.bG)([T.A], () => T.A.getQuestHomeHero()),
                    { isShelfEnabled: t } = e8(e),
                    n = (0, p.bG)([L.default], () => L.default.getCurrentUser()?.id ?? null),
                    { enabled: i } = V.useConfig({ location: en.rE.QUEST_HOME_MOBILE }),
                    { enabled: r } = F.NN.useConfig({ location: en.rE.QUEST_HOME_MOBILE });
                return s.useMemo(
                    () => ({
                        questHomeHero: e,
                        isQuestHomeHeroShelfEnabled: t,
                        currentUserId: n,
                        isRenewableEndDateSortEnabled: !1,
                        isMobileQuestHomeSortPriorityEnabled: !1,
                    }),
                    [e, t, n, !1, !1],
                );
            })()),
            (n = s.useRef([])),
            (i = s.useRef(u.sortMethod)),
            (r = s.useRef(u.filters)),
            (a = s.useRef(0)),
            (l = s.useRef(t)),
            s.useMemo(() => {
                if (0 === c.length) return [];
                if (
                    n.current.length > 0 &&
                    a.current === c.length &&
                    i.current === u.sortMethod &&
                    r.current === u.filters &&
                    l.current === t
                )
                    return n.current;
                let e = eA(c, u, t).map((e) => e.id);
                return (
                    (n.current = e),
                    (i.current = u.sortMethod),
                    (r.current = u.filters),
                    (a.current = c.length),
                    (l.current = t),
                    e
                );
            }, [c, u, t])),
        I =
            ((o = s.useMemo(
                () =>
                    c.filter((e) => {
                        let t = e.userStatus?.completedAt != null,
                            n = e.userStatus?.claimedAt != null;
                        return t && n;
                    }),
                [c],
            )),
            (d = s.useRef([])),
            s.useMemo(() => {
                if (0 === o.length) return [];
                if (d.current.length > 0 && d.current.length === o.length) return d.current;
                let e = o
                    .sort((e, t) =>
                        eh(e.config.rewardsConfig.rewardsExpireAt, t.config.rewardsConfig.rewardsExpireAt, 0),
                    )
                    .map((e) => e.id);
                return ((d.current = e), e);
            }, [o])),
        m = [];
    for (let t of "all" === e ? h : I) {
        let n = A.get(t),
            i = null != n && "all" === e && u.removeExpiredQuests && (0, z.Ic)(n) && !(0, $.GR)(n.userStatus);
        null == n || i || m.push(n);
    }
    return { quests: m, excludedQuests: _, isFetchingCurrentQuests: E, hasFetched: f };
}
function eg() {
    let e = s.useRef(!1),
        t = (0, p.yK)([x.A], () => Array.from(x.A.claimedQuests.values())),
        n = (0, p.bG)([x.A], () => x.A.isFetchingClaimedQuests);
    return (
        s.useEffect(() => {
            n || e.current || ((e.current = !0), (0, G.HA)());
        }, [n]),
        { claimedQuests: t, isFetchingClaimedQuests: n }
    );
}
function eT(e, t) {
    let n = eN(e),
        i = (0, J.ks)(e.config),
        r = (0, J.KK)(e.config),
        a = t !== q.MA.INELIGIBLE;
    return !n && i && r && a;
}
function eS(e, t) {
    return (0, p.bG)(
        [x.A],
        () => {
            let n = t ?? x.A.getQuest(e)?.config;
            return null != n ? (0, J.b)(n) : null;
        },
        [e, t],
    );
}
function eN(e) {
    return (0, p.bG)([x.A], () => null != e && x.A.isQuestExpired(e.id), [e]);
}
function eC() {
    return (0, p.bG)([x.A], () => x.A.isQuestAccessSuspended, []);
}
function eO(e, t, n) {
    let i = (0, p.bG)([R.A], () => R.A.getChannel(t?.channelId) ?? null),
        r = (0, p.bG)([x.A], () => null != x.A.questEnrollmentBlockedUntil, []),
        a = (0, p.bG)([L.default], () => L.default.getCurrentUser()?.id),
        s = (0, p.bG)([x.A], () => null != e && x.A.isQuestExpired(e.id), [e]);
    if (null == e || r || s || a === n) return !1;
    let l = e.userStatus?.claimedAt != null,
        o = (0, ee.Ll)(t, i);
    return !l || !!o;
}
function eR(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { dateStyle: "short" },
        n = (0, p.bG)([C.default], () => C.default.locale);
    return s.useMemo(() => (null == e ? "" : new Date(e).toLocaleDateString(n, t)), [e, t, n]);
}
function ey(e) {
    let { quest: t, content: n, position: i, ctaContent: r, sourceQuestContent: a } = e,
        l = (0, Y.wW)();
    return s.useCallback(() => {
        t.id === en.Fw
            ? window.open(P.A.getArticleURL(ei.MVz.VIRTUAL_CURRENCY_LEARN_MORE))
            : (0, Q.pu)(t, { content: n, position: i, ctaContent: r, impressionId: l(), sourceQuestContent: a });
    }, [t, n, i, r, l, a]);
}
function eL(e) {
    return (0, p.bG)([x.A], () => x.A.isProgressingOnDesktop(e.id));
}
function eb(e) {
    return s.useMemo(() => (0, Z.YL)(e), [e]);
}
function eD(e) {
    let t,
        n = eL(e),
        i = eb(e),
        r =
            ((t = (0, p.bG)([x.A], () => x.A.getOptimisticProgress(e.id, _.n.WATCH_VIDEO))),
            s.useMemo(() => (0, et.J$)(e), [e, t]));
    return n || i || r;
}
let ev = (e) => {
    let t = s.useCallback(() => (0, Z.Yh)(e), [e]),
        [n, i] = s.useState(t()),
        r = s.useCallback(() => i(t()), [t]),
        a = eD(e);
    return (
        s.useEffect(() => {
            if (
                e.userStatus?.enrolledAt == null ||
                e.userStatus?.completedAt != null ||
                e.userStatus?.claimedAt != null ||
                !a
            )
                return void r();
            let t = window.setInterval(() => {
                r();
            }, +D.A.Millis.SECOND);
            return () => {
                (clearInterval(t), r());
            };
        }, [e, a, r]),
        n
    );
};
function eP(e) {
    return s.useMemo(() => (0, Z.JC)(e), [e]);
}
function eM(e) {
    let t = s.useMemo(() => {
        let t = new Set();
        for (let n of e) {
            let e = (0, Z.F9)(n);
            null != e && t.add(e);
        }
        return Array.from(t);
    }, [e]);
    return (0, S.A)(t);
}
function eU(e) {
    let t = (0, p.bG)([x.A], () => x.A.quests),
        n = eM(Array.from(t.values())),
        i = s.useMemo(() => {
            let n = (0, ee.$e)(t, en.zO);
            return (0, X.BM)(n, e);
        }, [e, t, n]);
    return eN(i) ? null : i;
}
function ew(e) {
    return s.useMemo(
        () => ({
            handleComplete: () => (0, G.Yb)(e),
            handleProgress: (t) => (0, G.Yb)(e, t),
            handleResetStatusClick: () => (0, G.UZ)(e),
            handleResetDismissibilityClick: () => (0, G.Gt)(e),
            handleOverridePreviewClick: (t) => (0, G.L4)(t, e),
            handleResetHasBeenSeenClick: () => (0, G.qV)(c.p.QUEST, [e]),
        }),
        [e],
    );
}
function eG() {
    let { fetching: e, accounts: t } = (0, p.cf)([y.A], () => ({
            fetching: y.A.isFetching(),
            accounts: y.A.getAccounts(),
        })),
        {
            xboxAccounts: n,
            playstationAccounts: i,
            xboxAndPlaystationAccounts: r,
        } = s.useMemo(() => {
            let e = t.filter((e) => !1 === e.revoked),
                n = e.filter((e) => e.type === ei.fg2.XBOX),
                i = e.filter((e) => e.type === ei.fg2.PLAYSTATION),
                r = n.concat(i);
            return { xboxAccounts: n, playstationAccounts: i, xboxAndPlaystationAccounts: r };
        }, [t]);
    return { fetching: e, xboxAccounts: n, playstationAccounts: i, xboxAndPlaystationAccounts: r };
}
function ex(e) {
    let { questId: t, preview: n, beforeRequest: i, afterRequest: r } = e,
        [a, l] = s.useState(!1),
        o = (0, p.bG)([y.A], () => y.A.getAccounts()),
        d = (0, w.O)((e) => e.clearErrorHintsByType),
        u = s.useCallback((e) => w.O.getState().setErrorHints(t, e), [t]);
    return (
        s.useEffect(() => {
            d(t, E._.EXPIRED_CREDENTIAL);
        }, [o, d, t]),
        {
            startConsoleQuest: s.useCallback(async () => {
                if (a) return;
                (i?.(), l(!0));
                let e = null;
                try {
                    ((e = await (0, G.vD)(t, n)), u(e.errorHints));
                } finally {
                    (l(!1), r?.());
                }
            }, [a, i, r, n, t, u]),
            startingConsoleQuest: a,
        }
    );
}
function ek(e) {
    let { quest: t } = e,
        { xboxAndPlaystationAccounts: n } = eG(),
        i = eD(t),
        r = 0 === n.length;
    return (0, Z.g5)(t) && r && !i;
}
function eF() {
    let { xboxAccounts: e, playstationAccounts: t } = eG(),
        n = e.length > 0,
        i = t.length > 0,
        r = P.A.getArticleURL(ei.MVz.QUEST_HOW_TO_PLAYSTATION),
        a = P.A.getArticleURL(ei.MVz.QUEST_HOW_TO_XBOX),
        s = ea.intl.format(ea.t.beN4DG, { psHelpdeskArticle: r, xboxHelpdeskArticle: a }),
        l = ea.intl.format(ea.t.HVS7nh, { helpdeskArticle: i ? r : a });
    return { message: (n && !i) || (!n && i) ? l : s, xboxURL: a, playstationURL: r };
}
var eB =
    (((a = {})[(a.UNACCEPTED = 0)] = "UNACCEPTED"),
    (a[(a.ACCEPTED = 1)] = "ACCEPTED"),
    (a[(a.IN_PROGRESS = 2)] = "IN_PROGRESS"),
    (a[(a.COMPLETED = 3)] = "COMPLETED"),
    (a[(a.CLAIMED = 4)] = "CLAIMED"),
    a);
function eV(e) {
    let t = e.userStatus?.enrolledAt != null,
        n = e.userStatus?.completedAt != null,
        i = e.userStatus?.claimedAt != null,
        r = ev(e).percentComplete > 0;
    return i ? 4 : n ? 3 : r && t ? 2 : 1 * !!t;
}
function eH(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = (0, p.bG)([C.default], () => C.default.locale),
        { percentComplete: i } = ev(e),
        r = eP(e),
        a = null != r ? r.percentComplete : i,
        s = 100 * a,
        l = null == r || t ? (0, h.l9)(n, a, { roundingMode: "floor" }) : `${r?.progress}/${r?.target}`;
    return { completedRatio: a, percentComplete: s, completedRatioDisplay: l };
}
function ej(e) {
    return [(0, p.bG)([x.A], () => x.A.selectedTaskPlatform(e)), s.useCallback((t) => (0, G.lx)(e, t), [e])];
}
function eW(e, t) {
    let [n, i] = ej(e.id),
        r = s.useMemo(() => (0, Q.UR)(e), [e]),
        a = r.includes(en.fO.DESKTOP),
        l = r.includes(en.fO.CONSOLE),
        o = eL(e),
        d = eb(e),
        c = s.useMemo(
            () =>
                (0, u.YW)(t)
                    .with({ percentComplete: 0 }, () => null)
                    .with({ taskType: _.n.PLAY_ON_DESKTOP }, () => en.fO.DESKTOP)
                    .with({ taskType: _.n.PLAY_ACTIVITY }, () => en.fO.DESKTOP)
                    .with({ taskType: _.n.WATCH_VIDEO }, () => en.fO.DESKTOP)
                    .with({ taskType: _.n.WATCH_VIDEO_ON_MOBILE }, () => en.fO.DESKTOP)
                    .with({ taskType: _.n.STREAM_ON_DESKTOP }, () => en.fO.DESKTOP)
                    .with({ taskType: _.n.PLAY_ON_XBOX }, () => en.fO.CONSOLE)
                    .with({ taskType: _.n.PLAY_ON_PLAYSTATION }, () => en.fO.CONSOLE)
                    .with({ taskType: _.n.ACHIEVEMENT_IN_GAME }, () => en.fO.DESKTOP)
                    .with({ taskType: _.n.ACHIEVEMENT_IN_ACTIVITY }, () => en.fO.DESKTOP)
                    .with({ taskType: _.n.ACHIEVEMENT_IN_PLATFORM }, () => en.fO.DESKTOP)
                    .exhaustive(),
            [t],
        ),
        E = o ? en.fO.DESKTOP : d ? en.fO.CONSOLE : null;
    return [
        s.useMemo(
            () =>
                (0, u.YW)({ lastPlatformProgress: c, currentProgressingPlatform: E, selectedPlatform: n })
                    .with({ currentProgressingPlatform: en.fO.CONSOLE }, () => k.X0.CONSOLE)
                    .with({ currentProgressingPlatform: en.fO.DESKTOP }, () => k.X0.DESKTOP)
                    .with({ currentProgressingPlatform: null, lastPlatformProgress: en.fO.CONSOLE }, () => k.X0.CONSOLE)
                    .with({ currentProgressingPlatform: null, lastPlatformProgress: en.fO.DESKTOP }, () => k.X0.DESKTOP)
                    .with(
                        {
                            currentProgressingPlatform: null,
                            lastPlatformProgress: null,
                            selectedPlatform: en.fO.CONSOLE,
                        },
                        () => k.X0.CONSOLE,
                    )
                    .with(
                        {
                            currentProgressingPlatform: null,
                            lastPlatformProgress: null,
                            selectedPlatform: en.fO.DESKTOP,
                        },
                        () => k.X0.DESKTOP,
                    )
                    .with(
                        { currentProgressingPlatform: null, lastPlatformProgress: null, selectedPlatform: null },
                        () => (l && a ? k.X0.SELECT : l ? k.X0.CONSOLE : k.X0.DESKTOP),
                    )
                    .exhaustive(),
            [l, a, c, E, n],
        ),
        r,
        i,
    ];
}
function eY(e) {
    let t = eP(e),
        n = ev(e),
        [i] = eW(e, n),
        r = eN(e),
        a = e.userStatus?.enrolledAt != null,
        s = e.userStatus?.completedAt != null,
        l = _.o.DESKTOP.has(n.taskType) && n.percentComplete > 0,
        o = 0 === n.percentComplete,
        d = a && !s && !r && null == t && (l || (o && i === k.X0.DESKTOP)),
        u = (0, M.HZ)() && d && !(0, Q.W1)(e),
        c = (0, M.cX)() && n.taskType === _.n.STREAM_ON_DESKTOP && d,
        E = [];
    return (c && E.push(ea.intl.string(ea.t.MFGxFM)), u && E.push(ea.intl.string(ea.t.BV6xDm)), E);
}
function eK(e) {
    return (0, p.bG)([x.A], () => x.A.quests).get(e) ?? null;
}
function e$(e, t) {
    let n = eK(e.id),
        i = t?.id;
    return (
        (0, p.bG)([T.A], () => {
            let e = T.A.getQuestHomeHero();
            return null != i && e?.id === i ? e.questSeries?.rewardQuest : void 0;
        }) ??
        n ??
        e
    );
}
function ez(e) {
    let t,
        n,
        i,
        { mode: r, questContent: a, sourceQuestContent: l } = e;
    "questId" in e ? (t = e.questId) : ((n = e.adContentId), (i = e.adCreativeType));
    let o = s.useCallback(
            (e, r) => {
                null != t
                    ? (0, W.Zu)({ mode: e, prevMode: r, questContent: a, questId: t, sourceQuestContent: l })
                    : null != n &&
                      null != i &&
                      (0, W.Wc)({
                          adContentId: n,
                          adCreativeType: i,
                          mode: e,
                          prevMode: r,
                          questContent: a,
                          sourceQuestContent: l,
                      });
            },
            [a, l, t, n, i],
        ),
        d = t ?? n,
        u = s.useRef(null);
    (s.useEffect(() => {
        null != d && u.current !== r && (o(r, u.current), (u.current = r));
    }, [r, d, o]),
        s.useEffect(() => {
            if (null != d)
                return () => {
                    o(null, u.current);
                };
        }, [d, o]));
}
function eX(e, t) {
    let n = (0, p.bG)([x.A], () => x.A.getQuest(e), [e]),
        i = (0, m.Ay)();
    return s.useMemo(() => {
        if (null == n) return null;
        let e = t ?? ((0, I.M)(i) ? ei.NJ8.DARK : ei.NJ8.LIGHT);
        return (0, H.tW)(n, H.fY.COSPONSOR_LOGO_TYPE, e);
    }, [i, t, n]);
}
function eq(e) {
    let t = (0, p.bG)([L.default], () => L.default.getCurrentUser()),
        n = (0, J.mq)(e, t),
        i = (0, J.k5)(e),
        r = (0, J.$5)(e),
        a = (0, J.Y7)(e),
        s = (0, J.JX)(e),
        l = (0, U.TW)(t, er.PremiumTypes.TIER_2);
    if (null == i) return ea.intl.formatToPlainString(ea.t.l9uXL8, { decorationName: n });
    let o = ea.intl.formatToPlainString(ea.t.o97tNn, { rewardName: n }),
        d = ea.intl.formatToPlainString(ea.t.PkyRZo, { rewardName: n, expirationDate: r }),
        u = ea.intl.formatToPlainString(ea.t.ie4YK0, { rewardName: n, duration: i }),
        c = ea.intl.formatToPlainString(ea.t.yCpc0U, { duration: i, rewardName: n });
    return s
        ? a
            ? l
                ? o
                : u
            : l
              ? d
              : c
        : ea.intl.formatToPlainString(ea.t.tTlItm, { duration: i, decorationName: n });
}
function eQ(e) {
    let t = (0, Z.TP)(e);
    return { launchInGameActivity: (0, g.A)({ applicationId: t }) };
}
function eJ() {
    return (0, p.yK)([x.A], () => [...x.A.quests.values()]).some((e) => e.preview);
}
function eZ() {
    return eJ();
}
function e0(e) {
    let t = e?.userStatus != null && (0, $.gO)(e.userStatus, k.uF.ACTIVITY_PANEL),
        n = eN(e ?? null),
        i = e?.userStatus?.claimedAt != null,
        r = (0, p.bG)([x.A], () => null != x.A.questEnrollmentBlockedUntil, []);
    return !t && !n && !i && !r;
}
function e1() {
    let e = (0, p.yK)([x.A], () => [...x.A.quests.values()]);
    return s.useMemo(() => e.filter((e) => e.preview), [e]);
}
function e2() {
    let e = en.pc;
    return s.useMemo(
        () =>
            e.map((e) => {
                let [t, n] = e;
                return { heading: (0, K.fx)(t), options: n };
            }),
        [e],
    );
}
function e3() {
    return s.useMemo(() => Object.keys(en.kL).map((e) => ({ label: (0, K.Js)(en.kL[e]), value: en.kL[e] })), []);
}
function e6(e) {
    let { selectedSortMethod: t, selectedFilters: n, numQuestsVisible: i } = e,
        r = s.useRef(null),
        a = s.useRef(null);
    (s.useEffect(() => {
        (b.default.track(ei.HAw.QUEST_HOME_SORT_METHOD_CHANGED, { sort_method: t, previous_sort_method: r.current }),
            (r.current = t));
    }, [t]),
        s.useEffect(() => {
            let e = n.map((e) => e.filter);
            (b.default.track(ei.HAw.QUEST_HOME_FILTERS_CHANGED, {
                filters: e,
                previous_filters: a.current ?? [],
                num_quests_visible: i,
            }),
                (a.current = e));
        }, [n, i]));
}
function e4(e) {
    return s.useMemo(() => L.default.getCurrentUser()?.isStaff() === !0, []) || e.preview;
}
function e5(e, t) {
    let n = e.userStatus?.completedAt != null;
    return e.userStatus?.enrolledAt != null && !n && Date.now() - new Date(e.userStatus?.enrolledAt).getTime() > t;
}
function e8(e) {
    let t = (0, p.bG)([x.A], () => x.A.quests),
        n = e?.questIds;
    return s.useMemo(() => {
        if (null == n) return { shelfQuests: [], isShelfEnabled: !1 };
        let e = n
            .map((e) => t.get(e))
            .filter(v.Vq)
            .filter((e) => !(0, z.Ic)(e));
        return e.length <= 1 ? { shelfQuests: [], isShelfEnabled: !1 } : { shelfQuests: e, isShelfEnabled: !0 };
    }, [t, n]);
}
function e7(e) {
    let t = (0, p.bG)([x.A], () => x.A.quests),
        n = e?.id,
        i = (0, p.bG)([T.A], () => null != n && T.A.isClaimingQuestSeriesReward(n)),
        r = e?.questIds,
        a = e?.questSeries,
        l = e?.features.includes(f.v.REWARDED_QUEST_SERIES) ?? !1;
    return s.useMemo(() => {
        if (!l || null == a || null == r || 0 === r.length) return null;
        let e = r.map((e) => t.get(e));
        if (!e.every(v.Vq)) return null;
        let { rewardQuest: n } = a,
            s = n.userStatus,
            o = new Set(e.filter((e) => e.userStatus?.completedAt != null).map((e) => e.id));
        return {
            quests: e,
            completedQuestIds: o,
            completedCount: o.size,
            totalCount: e.length,
            isAllCompleted: o.size === e.length,
            isClaimed: s?.claimedAt != null,
            isClaiming: i,
            rewardsConfig: n.config.rewardsConfig,
            rewardQuest: n,
            rewardUserStatus: s,
        };
    }, [l, a, r, t, i]);
}
function e9(e) {
    let t = O.H1.useSetting(),
        n = e.userStatus?.enrolledAt != null;
    return s.useCallback(() => {
        if (n) return;
        let i = t ? A.w.AD_IMPRESSION_QUEST_BAR_OPT_OUT : A.w.AD_IMPRESSION_QUEST_BAR_OPT_IN;
        (0, N.hs)(i, { quest_id: e.id });
    }, [t, n, e.id]);
}
(D.A.Millis.HOUR, D.A.Millis.MINUTE);

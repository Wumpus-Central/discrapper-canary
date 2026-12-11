(n.d(t, {
    F3: () => eV,
    L1: () => em,
    NC: () => ep,
    mn: () => eh,
    FA: () => eQ,
    Iq: () => eT,
    Du: () => ex,
    a5: () => eq,
    Qh: () => eg,
    oH: () => eU,
    Cv: () => eJ,
    Hv: () => eO,
    Yl: () => eR,
    LS: () => eC,
    Vn: () => ev,
    zW: () => eZ,
    Wj: () => ek,
    do: () => eL,
    In: () => eH,
    C5: () => e$,
    UH: () => te,
    H6: () => eX,
    O9: () => ej,
    YW: () => ew,
    S5: () => ey,
    Nb: () => e3,
    t9: () => e7,
    XD: () => e6,
    $P: () => e5,
    UX: () => eB,
    ZP: () => eN,
    j$: () => eG,
    L0: () => e9,
    fc: () => eP,
    aC: () => eK,
    mL: () => el,
    pT: () => e2,
    Kf: () => ez,
    tZ: () => eW,
    SD: () => eS,
    p5: () => e0,
    Ns: () => e4,
    sb: () => e1,
    Qo: () => eY,
    I3: () => eM,
    RR: () => eF,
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
    c = n(889137),
    u = n(323889),
    _ = n(412703),
    E = n(114046),
    A = n(334951);
n(731355);
var f = n(517846),
    h = n(118751),
    I = n(462887),
    p = n(855986),
    m = n(736653),
    g = n(787389),
    T = n(157695);
(n(907191), n(107195));
var S = n(183636),
    N = n(429913),
    C = n(669700),
    O = n(773669),
    R = n(253932),
    y = n(734057),
    L = n(417869),
    b = n(287809),
    D = n(129230),
    v = n(927813),
    P = n(403362),
    M = n(975571),
    U = n(723702),
    w = n(927578);
(n(845890), n(265704));
var G = n(178540),
    x = n(449010),
    k = n(122760),
    F = n(506988),
    B = n(914313),
    V = n(945810);
((0, V.mj)({
    name: "2026-09-quest-home-bounties-feature-gate",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
}),
    (0, V.mj)({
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
let H = (0, V.mj)({
    name: "2026-07-renewable-end-date-sort",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var j = n(760914),
    W = n(971276),
    Y = n(561844);
n(590202);
var K = n(971649),
    $ = n(651892),
    z = n(710969),
    X = n(977416),
    q = n(639214),
    Q = n(576761),
    Z = n(574112),
    J = n(417404),
    ee = n(792620),
    et = n(814793),
    en = n(753386),
    ei = n(577090),
    er = n(652215),
    ea = n(682901),
    es = n(146587);
function el() {
    let e =
            arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : { fetchPolicy: "cache-only", callerSource: "unknown" },
        [t, n] = s.useState(!1),
        i = (0, p.yK)([k.A], () => [...k.A.quests.values()]),
        r = (0, p.yK)([k.A], () => [...k.A.excludedQuests.values()]),
        { isFetchingCurrentQuests: a, lastFetchedCurrentQuests: l } = (0, p.cf)([k.A], () => ({
            isFetchingCurrentQuests: k.A.isFetchingCurrentQuests,
            lastFetchedCurrentQuests: k.A.lastFetchedCurrentQuests,
        })),
        o = (0, W.s)();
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
            if (i && o && !t && !a && (n(!0), (0, x.N1)(), (0, U.cX)() && "focused" !== S.A.getState())) return;
        }, [e.fetchPolicy, o, t, a, l, e.callerSource]),
        { quests: i, excludedQuests: r, isFetchingCurrentQuests: a, hasFetched: t }
    );
}
function eo(e, t, n, i) {
    let r = e.id === ei.aJ,
        a = t.id === ei.aJ,
        s = r && e.userStatus?.completedAt == null;
    if (s !== (a && t.userStatus?.completedAt == null)) return s ? -1 : 1;
    let l = !(0, X.Ic)(e),
        o = e.userStatus?.claimedAt != null,
        d = t.userStatus?.claimedAt != null,
        c = e.userStatus?.enrolledAt != null,
        u = t.userStatus?.enrolledAt != null,
        _ = 20 * v.A.Millis.MINUTE,
        E = e8(e, _),
        A = e8(t, _);
    if (l) {
        var f, h, I;
        let r,
            a,
            { questHomeHero: s, isQuestHomeHeroShelfEnabled: l } = n;
        if (null != s && !l) {
            let n = (0, et.I0)(s, e.id),
                i = (0, et.I0)(s, t.id);
            if (n || i) return n ? -1 : 1;
        }
        return E !== A && (E || A)
            ? E
                ? 1
                : -1
            : o !== d
              ? o
                  ? 1
                  : -1
              : c !== u
                ? c
                    ? -1
                    : 1
                : ((f = e),
                  (h = t),
                  (r = (I = i).get(f.id)),
                  (a = I.get(h.id)),
                  null != r && null != a
                      ? r !== a
                          ? r - a
                          : f.id !== h.id
                            ? f.id < h.id
                                ? -1
                                : 1
                            : 0
                      : null != r
                        ? -1
                        : null != a
                          ? 1
                          : eI(f.config.expiresAt, h.config.expiresAt, 1));
    }
    return o !== d ? (o ? -1 : 1) : c !== u ? (c ? -1 : 1) : eI(e.config.expiresAt, t.config.expiresAt, 0);
}
function ed(e, t, n) {
    return eI(e.config.startsAt, t.config.startsAt, 0);
}
function ec(e, t, n) {
    let i = e.userStatus?.enrolledAt,
        r = t.userStatus?.enrolledAt;
    return null == i && null == r
        ? eI(e.config.expiresAt, t.config.expiresAt, 0)
        : null != i && null == r
          ? -1
          : null == i && null != r
            ? 1
            : eI(i, r, 0);
}
function eu(e, t, n) {
    return eI(e.config.expiresAt, t.config.expiresAt, 1);
}
function e_(e, t) {
    switch (t) {
        case ei.Pc.VIDEO:
            return (0, ee.vv)(e);
        case ei.Pc.PLAY:
            return (
                (0, ee.t)({ quest: e }) || (0, ee.fE)({ quest: e }) || (0, ee.vl)(e) || (0, ee.g5)(e) || (0, ee.Cr)(e)
            );
        default:
            return !1;
    }
}
function eE(e, t) {
    switch (t) {
        case ei.BQ.VIRTUAL_CURRENCY:
            return (0, J.ks)(e.config);
        case ei.BQ.COLLECTIBLE:
            return (0, J.tU)(e.config);
        case ei.BQ.IN_GAME:
            return (0, J.HG)(e.config) || (0, J.r7)(e.config);
        default:
            return !1;
    }
}
let eA = {},
    ef = {
        questHomeHero: null,
        isQuestHomeHeroShelfEnabled: !1,
        currentUserId: null,
        isRenewableEndDateSortEnabled: !1,
        isMobileQuestHomeSortPriorityEnabled: !1,
    };
function eh(e) {
    var t;
    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eA,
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
                                              return e_;
                                          case "reward":
                                              return eE;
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
                (0, et.iM)(n, ei.Li.RENEWABLE_END_DATE) && i.set(n.id, ((r = n.id), d().v3(`${t}:${r}`) >>> 0));
            }
            return i;
        })(s, i.currentUserId, i.isRenewableEndDateSortEnabled),
        c =
            ((t = (function (e) {
                switch (e) {
                    case ei.kL.MOST_RECENT:
                        return ed;
                    case ei.kL.RECENTLY_ENROLLED:
                        return ec;
                    case ei.kL.EXPIRING_SOON:
                        return eu;
                    case ei.kL.SUGGESTED:
                    default:
                        return eo;
                }
            })(r)),
            function (e, n) {
                let r = !(0, X.Ic)(e);
                return r !== !(0, X.Ic)(n) ? (r ? -1 : 1) : t(e, n, i, o);
            });
    return s.sort(c);
}
function eI(e, t, n) {
    return e.localeCompare(t) * (0 === n ? -1 : 1);
}
var ep = (((i = {}).ALL = "all"), (i.CLAIMED = "claimed"), (i.PREVIEW_TOOL = "preview_tool"), i),
    em =
        (((r = {}).TAB = "tab"),
        (r.QUEST_ID = "quest_id"),
        (r.SORT = "sort"),
        (r.FILTER = "filter"),
        (r.AD_CREATIVE_IDS = "ad_creative_ids"),
        r);
function eg(e) {
    let t,
        n,
        i,
        r,
        a,
        l,
        o,
        d,
        c = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eA,
        {
            quests: u,
            excludedQuests: _,
            isFetchingCurrentQuests: E,
            hasFetched: A,
        } = el({ fetchPolicy: "cache-and-network", callerSource: "use_filtered_quests" }),
        f = new Map(u.map((e) => [e.id, e])),
        h =
            ((t = (function () {
                let e = (0, p.bG)([T.A], () => T.A.getQuestHomeHero()),
                    { isShelfEnabled: t } = e7(e),
                    n = (0, p.bG)([b.default], () => b.default.getCurrentUser()?.id ?? null),
                    { enabled: i } = H.useConfig({ location: ei.rE.QUEST_HOME_MOBILE }),
                    { enabled: r } = B.NN.useConfig({ location: ei.rE.QUEST_HOME_MOBILE });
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
            (i = s.useRef(c.sortMethod)),
            (r = s.useRef(c.filters)),
            (a = s.useRef(0)),
            (l = s.useRef(t)),
            s.useMemo(() => {
                if (0 === u.length) return [];
                if (
                    n.current.length > 0 &&
                    a.current === u.length &&
                    i.current === c.sortMethod &&
                    r.current === c.filters &&
                    l.current === t
                )
                    return n.current;
                let e = eh(u, c, t).map((e) => e.id);
                return (
                    (n.current = e),
                    (i.current = c.sortMethod),
                    (r.current = c.filters),
                    (a.current = u.length),
                    (l.current = t),
                    e
                );
            }, [u, c, t])),
        I =
            ((o = s.useMemo(
                () =>
                    u.filter((e) => {
                        let t = e.userStatus?.completedAt != null,
                            n = e.userStatus?.claimedAt != null;
                        return t && n;
                    }),
                [u],
            )),
            (d = s.useRef([])),
            s.useMemo(() => {
                if (0 === o.length) return [];
                if (d.current.length > 0 && d.current.length === o.length) return d.current;
                let e = o
                    .sort((e, t) => {
                        let n = e.userStatus?.claimedAt == null;
                        return n !== (t.userStatus?.claimedAt == null)
                            ? n
                                ? -1
                                : 1
                            : eI(e.config.rewardsConfig.rewardsExpireAt, t.config.rewardsConfig.rewardsExpireAt, 0);
                    })
                    .map((e) => e.id);
                return ((d.current = e), e);
            }, [o])),
        m = [];
    for (let t of "all" === e ? h : I) {
        let n = f.get(t),
            i = null != n && "all" === e && c.removeExpiredQuests && (0, X.Ic)(n) && !(0, z.GR)(n.userStatus);
        null == n || i || m.push(n);
    }
    return { quests: m, excludedQuests: _, isFetchingCurrentQuests: E, hasFetched: A };
}
function eT() {
    let e = s.useRef(!1),
        t = (0, p.yK)([k.A], () => Array.from(k.A.claimedQuests.values())),
        n = (0, p.bG)([k.A], () => k.A.isFetchingClaimedQuests);
    return (
        s.useEffect(() => {
            n || e.current || ((e.current = !0), (0, x.HA)());
        }, [n]),
        { claimedQuests: t, isFetchingClaimedQuests: n }
    );
}
function eS(e, t) {
    let n = eC(e),
        i = (0, J.ks)(e.config),
        r = (0, J.KK)(e.config),
        a = t !== Q.MA.INELIGIBLE;
    return !n && i && r && a;
}
function eN(e, t) {
    return (0, p.bG)(
        [k.A],
        () => {
            let n = t ?? k.A.getQuest(e)?.config;
            return null != n ? (0, J.b)(n) : null;
        },
        [e, t],
    );
}
function eC(e) {
    return (0, p.bG)([k.A], () => null != e && k.A.isQuestExpired(e.id), [e]);
}
function eO() {
    return (0, p.bG)([k.A], () => k.A.isQuestAccessSuspended, []);
}
function eR(e, t, n) {
    let i = (0, p.bG)([y.A], () => y.A.getChannel(t?.channelId) ?? null),
        r = (0, p.bG)([k.A], () => null != k.A.questEnrollmentBlockedUntil, []),
        a = (0, p.bG)([b.default], () => b.default.getCurrentUser()?.id),
        s = (0, p.bG)([k.A], () => null != e && k.A.isQuestExpired(e.id), [e]);
    if (null == e || r || s || a === n) return !1;
    let l = e.userStatus?.claimedAt != null,
        o = (0, et.Ll)(t, i);
    return !l || !!o;
}
function ey(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { dateStyle: "short" },
        n = (0, p.bG)([O.default], () => O.default.locale);
    return s.useMemo(() => (null == e ? "" : new Date(e).toLocaleDateString(n, t)), [e, t, n]);
}
function eL(e) {
    let { quest: t, content: n, position: i, ctaContent: r, sourceQuestContent: a } = e,
        l = (0, K.wW)();
    return s.useCallback(() => {
        t.id === ei.Fw
            ? window.open(M.A.getArticleURL(er.MVz.VIRTUAL_CURRENCY_LEARN_MORE))
            : (0, Z.pu)(t, { content: n, position: i, ctaContent: r, impressionId: l(), sourceQuestContent: a });
    }, [t, n, i, r, l, a]);
}
function eb(e) {
    return (0, p.bG)([k.A], () => k.A.isProgressingOnDesktop(e.id));
}
function eD(e) {
    return s.useMemo(() => (0, ee.YL)(e), [e]);
}
function ev(e) {
    let t,
        n = eb(e),
        i = eD(e),
        r =
            ((t = (0, p.bG)([k.A], () => k.A.getOptimisticProgress(e.id, _.n.WATCH_VIDEO))),
            s.useMemo(() => (0, en.J$)(e), [e, t]));
    return n || i || r;
}
let eP = (e) => {
    let t = s.useCallback(() => (0, ee.Yh)(e), [e]),
        [n, i] = s.useState(t()),
        r = s.useCallback(() => i(t()), [t]),
        a = ev(e);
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
            }, +v.A.Millis.SECOND);
            return () => {
                (clearInterval(t), r());
            };
        }, [e, a, r]),
        n
    );
};
function eM(e) {
    return s.useMemo(() => (0, ee.JC)(e), [e]);
}
function eU(e) {
    let t = s.useMemo(() => {
        let t = new Set();
        for (let n of e) {
            let e = (0, ee.F9)(n);
            null != e && t.add(e);
        }
        return Array.from(t);
    }, [e]);
    return (0, N.A)(t);
}
function ew(e) {
    let t = (0, p.bG)([k.A], () => k.A.quests),
        n = eU(Array.from(t.values())),
        i = s.useMemo(() => {
            let n = (0, et.$e)(t, ei.zO);
            return (0, q.BM)(n, e);
        }, [e, t, n]);
    return eC(i) ? null : i;
}
function eG(e) {
    return s.useMemo(
        () => ({
            handleComplete: () => (0, x.Yb)(e),
            handleProgress: (t) => (0, x.Yb)(e, t),
            handleResetStatusClick: () => (0, x.UZ)(e),
            handleResetDismissibilityClick: () => (0, x.Gt)(e),
            handleOverridePreviewClick: (t) => (0, x.L4)(t, e),
            handleResetHasBeenSeenClick: () => (0, x.qV)(u.p.QUEST, [e]),
        }),
        [e],
    );
}
function ex() {
    let { fetching: e, accounts: t } = (0, p.cf)([L.A], () => ({
            fetching: L.A.isFetching(),
            accounts: L.A.getAccounts(),
        })),
        {
            xboxAccounts: n,
            playstationAccounts: i,
            xboxAndPlaystationAccounts: r,
        } = s.useMemo(() => {
            let e = t.filter((e) => !1 === e.revoked),
                n = e.filter((e) => e.type === er.fg2.XBOX),
                i = e.filter((e) => e.type === er.fg2.PLAYSTATION),
                r = n.concat(i);
            return { xboxAccounts: n, playstationAccounts: i, xboxAndPlaystationAccounts: r };
        }, [t]);
    return { fetching: e, xboxAccounts: n, playstationAccounts: i, xboxAndPlaystationAccounts: r };
}
function ek(e) {
    let { questId: t, preview: n, beforeRequest: i, afterRequest: r } = e,
        [a, l] = s.useState(!1),
        o = (0, p.bG)([L.A], () => L.A.getAccounts()),
        d = (0, G.O)((e) => e.clearErrorHintsByType),
        c = s.useCallback((e) => G.O.getState().setErrorHints(t, e), [t]);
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
                    ((e = await (0, x.vD)(t, n)), c(e.errorHints));
                } finally {
                    (l(!1), r?.());
                }
            }, [a, i, r, n, t, c]),
            startingConsoleQuest: a,
        }
    );
}
function eF(e) {
    let { quest: t } = e,
        { xboxAndPlaystationAccounts: n } = ex(),
        i = ev(t),
        r = 0 === n.length;
    return (0, ee.g5)(t) && r && !i;
}
function eB() {
    let { xboxAccounts: e, playstationAccounts: t } = ex(),
        n = e.length > 0,
        i = t.length > 0,
        r = M.A.getArticleURL(er.MVz.QUEST_HOW_TO_PLAYSTATION),
        a = M.A.getArticleURL(er.MVz.QUEST_HOW_TO_XBOX),
        s = es.intl.format(es.t.beN4DG, { psHelpdeskArticle: r, xboxHelpdeskArticle: a }),
        l = es.intl.format(es.t.HVS7nh, { helpdeskArticle: i ? r : a });
    return { message: (n && !i) || (!n && i) ? l : s, xboxURL: a, playstationURL: r };
}
var eV =
    (((a = {})[(a.UNACCEPTED = 0)] = "UNACCEPTED"),
    (a[(a.ACCEPTED = 1)] = "ACCEPTED"),
    (a[(a.IN_PROGRESS = 2)] = "IN_PROGRESS"),
    (a[(a.COMPLETED = 3)] = "COMPLETED"),
    (a[(a.CLAIMED = 4)] = "CLAIMED"),
    a);
function eH(e) {
    let t = e.userStatus?.enrolledAt != null,
        n = e.userStatus?.completedAt != null,
        i = e.userStatus?.claimedAt != null,
        r = eP(e).percentComplete > 0;
    return i ? 4 : n ? 3 : r && t ? 2 : 1 * !!t;
}
function ej(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = (0, p.bG)([O.default], () => O.default.locale),
        { percentComplete: i } = eP(e),
        r = eM(e),
        a = null != r ? r.percentComplete : i,
        s = 100 * a,
        l = null == r || t ? (0, h.l9)(n, a, { roundingMode: "floor" }) : `${r?.progress}/${r?.target}`;
    return { completedRatio: a, percentComplete: s, completedRatioDisplay: l };
}
function eW(e) {
    return [(0, p.bG)([k.A], () => k.A.selectedTaskPlatform(e)), s.useCallback((t) => (0, x.lx)(e, t), [e])];
}
function eY(e, t) {
    let [n, i] = eW(e.id),
        r = s.useMemo(() => (0, Z.UR)(e), [e]),
        a = r.includes(ei.fO.DESKTOP),
        l = r.includes(ei.fO.CONSOLE),
        o = eb(e),
        d = eD(e),
        u = s.useMemo(
            () =>
                (0, c.YW)(t)
                    .with({ percentComplete: 0 }, () => null)
                    .with({ taskType: _.n.PLAY_ON_DESKTOP }, () => ei.fO.DESKTOP)
                    .with({ taskType: _.n.PLAY_ACTIVITY }, () => ei.fO.DESKTOP)
                    .with({ taskType: _.n.WATCH_VIDEO }, () => ei.fO.DESKTOP)
                    .with({ taskType: _.n.WATCH_VIDEO_ON_MOBILE }, () => ei.fO.DESKTOP)
                    .with({ taskType: _.n.STREAM_ON_DESKTOP }, () => ei.fO.DESKTOP)
                    .with({ taskType: _.n.PLAY_ON_XBOX }, () => ei.fO.CONSOLE)
                    .with({ taskType: _.n.PLAY_ON_PLAYSTATION }, () => ei.fO.CONSOLE)
                    .with({ taskType: _.n.ACHIEVEMENT_IN_GAME }, () => ei.fO.DESKTOP)
                    .with({ taskType: _.n.ACHIEVEMENT_IN_ACTIVITY }, () => ei.fO.DESKTOP)
                    .with({ taskType: _.n.ACHIEVEMENT_IN_PLATFORM }, () => ei.fO.DESKTOP)
                    .exhaustive(),
            [t],
        ),
        E = o ? ei.fO.DESKTOP : d ? ei.fO.CONSOLE : null;
    return [
        s.useMemo(
            () =>
                (0, c.YW)({ lastPlatformProgress: u, currentProgressingPlatform: E, selectedPlatform: n })
                    .with({ currentProgressingPlatform: ei.fO.CONSOLE }, () => F.X0.CONSOLE)
                    .with({ currentProgressingPlatform: ei.fO.DESKTOP }, () => F.X0.DESKTOP)
                    .with({ currentProgressingPlatform: null, lastPlatformProgress: ei.fO.CONSOLE }, () => F.X0.CONSOLE)
                    .with({ currentProgressingPlatform: null, lastPlatformProgress: ei.fO.DESKTOP }, () => F.X0.DESKTOP)
                    .with(
                        {
                            currentProgressingPlatform: null,
                            lastPlatformProgress: null,
                            selectedPlatform: ei.fO.CONSOLE,
                        },
                        () => F.X0.CONSOLE,
                    )
                    .with(
                        {
                            currentProgressingPlatform: null,
                            lastPlatformProgress: null,
                            selectedPlatform: ei.fO.DESKTOP,
                        },
                        () => F.X0.DESKTOP,
                    )
                    .with(
                        { currentProgressingPlatform: null, lastPlatformProgress: null, selectedPlatform: null },
                        () => (l && a ? F.X0.SELECT : l ? F.X0.CONSOLE : F.X0.DESKTOP),
                    )
                    .exhaustive(),
            [l, a, u, E, n],
        ),
        r,
        i,
    ];
}
function eK(e) {
    let t = eM(e),
        n = eP(e),
        [i] = eY(e, n),
        r = eC(e),
        a = e.userStatus?.enrolledAt != null,
        s = e.userStatus?.completedAt != null,
        l = _.o.DESKTOP.has(n.taskType) && n.percentComplete > 0,
        o = 0 === n.percentComplete,
        d = a && !s && !r && null == t && (l || (o && i === F.X0.DESKTOP)),
        c = (0, U.HZ)() && d && !(0, Z.W1)(e),
        u = (0, U.cX)() && n.taskType === _.n.STREAM_ON_DESKTOP && d,
        E = [];
    return (u && E.push(es.intl.string(es.t.MFGxFM)), c && E.push(es.intl.string(es.t.BV6xDm)), E);
}
function e$(e) {
    return (0, p.bG)([k.A], () => k.A.quests).get(e) ?? null;
}
function ez(e, t) {
    let n = e$(e.id),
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
function eX(e) {
    let t,
        n,
        i,
        { mode: r, questContent: a, sourceQuestContent: l } = e;
    "questId" in e ? (t = e.questId) : ((n = e.adContentId), (i = e.adCreativeType));
    let o = s.useCallback(
            (e, r) => {
                null != t
                    ? (0, Y.Zu)({ mode: e, prevMode: r, questContent: a, questId: t, sourceQuestContent: l })
                    : null != n &&
                      null != i &&
                      (0, Y.Wc)({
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
        c = s.useRef(null);
    (s.useEffect(() => {
        null != d && c.current !== r && (o(r, c.current), (c.current = r));
    }, [r, d, o]),
        s.useEffect(() => {
            if (null != d)
                return () => {
                    o(null, c.current);
                };
        }, [d, o]));
}
function eq(e, t) {
    let n = (0, p.bG)([k.A], () => k.A.getQuest(e), [e]),
        i = (0, m.Ay)();
    return s.useMemo(() => {
        if (null == n) return null;
        let e = t ?? ((0, I.M)(i) ? er.NJ8.DARK : er.NJ8.LIGHT);
        return (0, j.tW)(n, j.fY.COSPONSOR_LOGO_TYPE, e);
    }, [i, t, n]);
}
function eQ(e) {
    let t = (0, p.bG)([b.default], () => b.default.getCurrentUser()),
        n = (0, J.mq)(e, t),
        i = (0, J.k5)(e),
        r = (0, J.$5)(e),
        a = (0, J.Y7)(e),
        s = (0, J.JX)(e),
        l = (0, w.TW)(t, ea.PremiumTypes.TIER_2);
    if (null == i) return es.intl.formatToPlainString(es.t.l9uXL8, { decorationName: n });
    let o = es.intl.formatToPlainString(es.t.o97tNn, { rewardName: n }),
        d = es.intl.formatToPlainString(es.t.PkyRZo, { rewardName: n, expirationDate: r }),
        c = es.intl.formatToPlainString(es.t.ie4YK0, { rewardName: n, duration: i }),
        u = es.intl.formatToPlainString(es.t.yCpc0U, { duration: i, rewardName: n });
    return s
        ? a
            ? l
                ? o
                : c
            : l
              ? d
              : u
        : es.intl.formatToPlainString(es.t.tTlItm, { duration: i, decorationName: n });
}
function eZ(e) {
    let t = (0, ee.TP)(e);
    return { launchInGameActivity: (0, g.A)({ applicationId: t }) };
}
function eJ() {
    return (0, p.yK)([k.A], () => [...k.A.quests.values()]).some((e) => e.preview);
}
function e0() {
    return eJ();
}
function e1(e) {
    let t = e?.userStatus != null && (0, z.gO)(e.userStatus, F.uF.ACTIVITY_PANEL),
        n = eC(e ?? null),
        i = e?.userStatus?.claimedAt != null,
        r = (0, p.bG)([k.A], () => null != k.A.questEnrollmentBlockedUntil, []);
    return !t && !n && !i && !r;
}
function e2() {
    let e = (0, p.yK)([k.A], () => [...k.A.quests.values()]);
    return s.useMemo(() => e.filter((e) => e.preview), [e]);
}
function e3() {
    let e = ei.pc;
    return s.useMemo(
        () =>
            e.map((e) => {
                let [t, n] = e;
                return { heading: (0, $.fx)(t), options: n };
            }),
        [e],
    );
}
function e6() {
    return s.useMemo(() => Object.keys(ei.kL).map((e) => ({ label: (0, $.Js)(ei.kL[e]), value: ei.kL[e] })), []);
}
function e5(e) {
    let { selectedSortMethod: t, selectedFilters: n, numQuestsVisible: i } = e,
        r = s.useRef(null),
        a = s.useRef(null);
    (s.useEffect(() => {
        (D.default.track(er.HAw.QUEST_HOME_SORT_METHOD_CHANGED, { sort_method: t, previous_sort_method: r.current }),
            (r.current = t));
    }, [t]),
        s.useEffect(() => {
            let e = n.map((e) => e.filter);
            (D.default.track(er.HAw.QUEST_HOME_FILTERS_CHANGED, {
                filters: e,
                previous_filters: a.current ?? [],
                num_quests_visible: i,
            }),
                (a.current = e));
        }, [n, i]));
}
function e4(e) {
    return s.useMemo(() => b.default.getCurrentUser()?.isStaff() === !0, []) || e.preview;
}
function e8(e, t) {
    let n = e.userStatus?.completedAt != null;
    return e.userStatus?.enrolledAt != null && !n && Date.now() - new Date(e.userStatus?.enrolledAt).getTime() > t;
}
function e7(e) {
    let t = (0, p.bG)([k.A], () => k.A.quests),
        n = e?.questIds;
    return s.useMemo(() => {
        if (null == n) return { shelfQuests: [], isShelfEnabled: !1 };
        let e = n
            .map((e) => t.get(e))
            .filter(P.Vq)
            .filter((e) => !(0, X.Ic)(e));
        return e.length <= 1 ? { shelfQuests: [], isShelfEnabled: !1 } : { shelfQuests: e, isShelfEnabled: !0 };
    }, [t, n]);
}
function e9(e) {
    let t = (0, p.bG)([k.A], () => k.A.quests),
        n = e?.id,
        i = (0, p.bG)([T.A], () => null != n && T.A.isClaimingQuestSeriesReward(n)),
        r = e?.questIds,
        a = e?.questSeries,
        l = e?.features.includes(A.v.REWARDED_QUEST_SERIES) ?? !1;
    return s.useMemo(() => {
        if (!l || null == a || null == r || 0 === r.length) return null;
        let e = r.map((e) => t.get(e));
        if (!e.every(P.Vq)) return null;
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
function te(e) {
    let t = R.H1.useSetting(),
        n = e.userStatus?.enrolledAt != null;
    return s.useCallback(() => {
        if (n) return;
        let i = t ? f.w.AD_IMPRESSION_QUEST_BAR_OPT_OUT : f.w.AD_IMPRESSION_QUEST_BAR_OPT_IN;
        (0, C.hs)(i, { quest_id: e.id });
    }, [t, n, e.id]);
}
(v.A.Millis.HOUR, v.A.Millis.MINUTE);

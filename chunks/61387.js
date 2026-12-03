(n.d(t, {
    F3: () => eV,
    L1: () => eO,
    NC: () => em,
    mn: () => ep,
    FA: () => e0,
    Iq: () => eh,
    Du: () => eH,
    a5: () => eZ,
    Qh: () => eg,
    oH: () => eQ,
    Cv: () => e2,
    Hv: () => eR,
    Yl: () => eP,
    LS: () => eL,
    Vn: () => ek,
    zW: () => e1,
    Wj: () => eK,
    do: () => ew,
    In: () => eB,
    C5: () => e$,
    UH: () => tr,
    H6: () => ez,
    O9: () => eX,
    YW: () => eG,
    S5: () => eb,
    Nb: () => e7,
    t9: () => tt,
    XD: () => e8,
    $P: () => e3,
    UX: () => eF,
    ZP: () => ev,
    j$: () => eq,
    L0: () => tn,
    fc: () => eU,
    aC: () => ej,
    mL: () => ec,
    pT: () => e6,
    Kf: () => eJ,
    tZ: () => ex,
    SD: () => eN,
    p5: () => e5,
    Ns: () => e4,
    sb: () => e9,
    Qo: () => eY,
    I3: () => eD,
    RR: () => eW,
}),
    n(321073),
    n(801541));
var r,
    u,
    i,
    l = n(582128),
    o = n(435558),
    a = n(181370),
    s = n.n(a),
    c = n(889137),
    d = n(323889),
    f = n(412703),
    A = n(114046),
    E = n(334951);
n(731355);
var T = n(517846),
    _ = n(118751),
    C = n(462887),
    I = n(855986),
    p = n(736653),
    S = n(787389),
    m = n(157695),
    O = n(183636),
    g = n(429913),
    h = n(855531),
    N = n(669700),
    v = n(773669),
    L = n(253932),
    R = n(734057),
    P = n(417869),
    b = n(287809),
    w = n(129230),
    y = n(927813),
    M = n(403362),
    k = n(975571),
    U = n(723702),
    D = n(463057);
(n(845890), n(265704));
var Q = n(178540),
    G = n(153229),
    q = n(122760),
    H = n(506988),
    K = n(914313),
    W = n(945810);
(0, W.mj)({
    name: "2026-09-quest-home-bounties-feature-gate",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
let F = (0, W.mj)({
        name: "2026-07-renewable-end-date-sort",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    V = 221552 == n.j ? F : null;
var B = n(760914),
    X = n(971276),
    x = n(561844);
n(590202);
var Y = n(971649),
    j = n(651892),
    $ = n(710969),
    J = n(977416),
    z = n(639214),
    Z = n(576761),
    ee = n(574112),
    et = n(417404),
    en = n(792620),
    er = n(814793),
    eu = n(753386),
    ei = n(221596),
    el = n(652215),
    eo = n(682901),
    ea = n(792996);
let es = 221552 == n.j ? -1 : null;
function ec() {
    let e =
            arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : { fetchPolicy: "cache-only", callerSource: "unknown" },
        [t, n] = l.useState(!1),
        r = (0, I.yK)([q.A], () => [...q.A.quests.values()]),
        u = (0, I.yK)([q.A], () => [...q.A.excludedQuests.values()]),
        { isFetchingCurrentQuests: i, lastFetchedCurrentQuests: o } = (0, I.cf)([q.A], () => ({
            isFetchingCurrentQuests: q.A.isFetchingCurrentQuests,
            lastFetchedCurrentQuests: q.A.lastFetchedCurrentQuests,
        })),
        a = (0, X.s)();
    return (
        l.useEffect(() => {
            let r;
            switch (e.fetchPolicy) {
                case "cache-only":
                    return;
                case "cache-or-network":
                    r = 0 === o;
                    break;
                case "cache-and-network":
                    r = !0;
                    break;
                default:
                    e.fetchPolicy;
                    return;
            }
            if (r && a && !t && !i && (n(!0), (0, G.N1)(), (0, U.cX)() && "focused" !== O.A.getState())) return;
        }, [e.fetchPolicy, a, t, i, o, e.callerSource]),
        { quests: r, excludedQuests: u, isFetchingCurrentQuests: i, hasFetched: t }
    );
}
function ed(e, t, n, r) {
    let u = e.id === ei.aJ,
        i = t.id === ei.aJ,
        l = u && e.userStatus?.completedAt == null;
    if (l !== (i && t.userStatus?.completedAt == null)) return l ? es : 1;
    let o = !(0, J.Ic)(e),
        a = e.userStatus?.claimedAt != null,
        s = t.userStatus?.claimedAt != null,
        c = e.userStatus?.enrolledAt != null,
        d = t.userStatus?.enrolledAt != null,
        f = 20 * y.A.Millis.MINUTE,
        A = te(e, f),
        E = te(t, f);
    if (o) {
        var T, _, C;
        let u,
            i,
            { questHomeHero: l, isQuestHomeHeroShelfEnabled: o } = n;
        if (null != l && !o) {
            let n = (0, er.I0)(l, e.id),
                r = (0, er.I0)(l, t.id);
            if (n || r) return n ? es : 1;
        }
        return A !== E && (A || E)
            ? A
                ? 1
                : es
            : a !== s
              ? a
                  ? 1
                  : es
              : c !== d
                ? c
                    ? es
                    : 1
                : ((T = e),
                  (_ = t),
                  (u = (C = r).get(T.id)),
                  (i = C.get(_.id)),
                  null != u && null != i
                      ? u !== i
                          ? u - i
                          : T.id !== _.id
                            ? T.id < _.id
                                ? es
                                : 1
                            : 0
                      : null != u
                        ? es
                        : null != i
                          ? 1
                          : eS(T.config.expiresAt, _.config.expiresAt, 1));
    }
    return a !== s ? (a ? es : 1) : c !== d ? (c ? es : 1) : eS(e.config.expiresAt, t.config.expiresAt, 0);
}
function ef(e, t, n) {
    return eS(e.config.startsAt, t.config.startsAt, 0);
}
function eA(e, t, n) {
    let r = e.userStatus?.enrolledAt,
        u = t.userStatus?.enrolledAt;
    return null == r && null == u
        ? eS(e.config.expiresAt, t.config.expiresAt, 0)
        : null != r && null == u
          ? es
          : null == r && null != u
            ? 1
            : eS(r, u, 0);
}
function eE(e, t, n) {
    return eS(e.config.expiresAt, t.config.expiresAt, 1);
}
function eT(e, t) {
    switch (t) {
        case ei.Pc.VIDEO:
            return (0, en.vv)(e);
        case ei.Pc.PLAY:
            return (
                (0, en.t)({ quest: e }) || (0, en.fE)({ quest: e }) || (0, en.vl)(e) || (0, en.g5)(e) || (0, en.Cr)(e)
            );
        default:
            return !1;
    }
}
function e_(e, t) {
    switch (t) {
        case ei.BQ.VIRTUAL_CURRENCY:
            return (0, et.ks)(e.config);
        case ei.BQ.COLLECTIBLE:
            return (0, et.tU)(e.config);
        case ei.BQ.IN_GAME:
            return (0, et.HG)(e.config) || (0, et.r7)(e.config);
        default:
            return !1;
    }
}
let eC = 221552 == n.j ? {} : null,
    eI =
        221552 == n.j
            ? {
                  questHomeHero: null,
                  isQuestHomeHeroShelfEnabled: !1,
                  currentUserId: null,
                  isRenewableEndDateSortEnabled: !1,
                  isMobileQuestHomeSortPriorityEnabled: !1,
              }
            : null;
function ep(e) {
    var t;
    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eC,
        r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eI,
        { sortMethod: u, filters: i } = n,
        l =
            null == i || 0 === i.length
                ? e
                : (function (e, t) {
                      if (0 === t.length) return e;
                      let n = (0, o.groupBy)(t, "group");
                      return e.filter((e) =>
                          Object.entries(n).every((t) => {
                              let n,
                                  [r, u] = t;
                              return (
                                  (n = (function (e) {
                                      switch (e) {
                                          case "task":
                                              return eT;
                                          case "reward":
                                              return e_;
                                      }
                                  })(r)),
                                  0 === u.length || u.some((t) => n(e, t.filter))
                              );
                          }),
                      );
                  })(e, i),
        a = (function (e, t, n) {
            let r = new Map();
            if (!n || null == t) return r;
            for (let n of e) {
                var u;
                (0, er.iM)(n, ei.Li.RENEWABLE_END_DATE) && r.set(n.id, ((u = n.id), s().v3(`${t}:${u}`) >>> 0));
            }
            return r;
        })(l, r.currentUserId, r.isRenewableEndDateSortEnabled),
        c =
            ((t = (function (e) {
                switch (e) {
                    case ei.kL.MOST_RECENT:
                        return ef;
                    case ei.kL.RECENTLY_ENROLLED:
                        return eA;
                    case ei.kL.EXPIRING_SOON:
                        return eE;
                    case ei.kL.SUGGESTED:
                    default:
                        return ed;
                }
            })(u)),
            function (e, n) {
                let u = !(0, J.Ic)(e);
                return u !== !(0, J.Ic)(n) ? (u ? es : 1) : t(e, n, r, a);
            });
    return l.sort(c);
}
function eS(e, t, n) {
    return e.localeCompare(t) * (0 === n ? es : 1);
}
var em = 221552 == n.j ? (((r = {}).ALL = "all"), (r.CLAIMED = "claimed"), (r.PREVIEW_TOOL = "preview_tool"), r) : null,
    eO =
        221552 == n.j
            ? (((u = {}).TAB = "tab"),
              (u.QUEST_ID = "quest_id"),
              (u.SORT = "sort"),
              (u.FILTER = "filter"),
              (u.AD_CREATIVE_IDS = "ad_creative_ids"),
              u)
            : null;
function eg(e) {
    let t,
        n,
        r,
        u,
        i,
        o,
        a,
        s,
        c = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eC,
        {
            quests: d,
            excludedQuests: f,
            isFetchingCurrentQuests: A,
            hasFetched: E,
        } = ec({ fetchPolicy: "cache-and-network", callerSource: "use_filtered_quests" }),
        T = new Map(d.map((e) => [e.id, e])),
        _ =
            ((t = (function () {
                let e = (0, I.bG)([m.A], () => m.A.getQuestHomeHero()),
                    { isShelfEnabled: t } = tt(e),
                    n = (0, I.bG)([b.default], () => b.default.getCurrentUser()?.id ?? null),
                    { enabled: r } = V.useConfig({ location: ei.rE.QUEST_HOME_MOBILE }),
                    { enabled: u } = K.NN.useConfig({ location: ei.rE.QUEST_HOME_MOBILE });
                return l.useMemo(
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
            (n = l.useRef([])),
            (r = l.useRef(c.sortMethod)),
            (u = l.useRef(c.filters)),
            (i = l.useRef(0)),
            (o = l.useRef(t)),
            l.useMemo(() => {
                if (0 === d.length) return [];
                if (
                    n.current.length > 0 &&
                    i.current === d.length &&
                    r.current === c.sortMethod &&
                    u.current === c.filters &&
                    o.current === t
                )
                    return n.current;
                let e = ep(d, c, t).map((e) => e.id);
                return (
                    (n.current = e),
                    (r.current = c.sortMethod),
                    (u.current = c.filters),
                    (i.current = d.length),
                    (o.current = t),
                    e
                );
            }, [d, c, t])),
        C =
            ((a = l.useMemo(
                () =>
                    d.filter((e) => {
                        let t = e.userStatus?.completedAt != null,
                            n = e.userStatus?.claimedAt != null;
                        return t && n;
                    }),
                [d],
            )),
            (s = l.useRef([])),
            l.useMemo(() => {
                if (0 === a.length) return [];
                if (s.current.length > 0 && s.current.length === a.length) return s.current;
                let e = a
                    .sort((e, t) => {
                        let n = e.userStatus?.claimedAt == null;
                        return n !== (t.userStatus?.claimedAt == null)
                            ? n
                                ? es
                                : 1
                            : eS(e.config.rewardsConfig.rewardsExpireAt, t.config.rewardsConfig.rewardsExpireAt, 0);
                    })
                    .map((e) => e.id);
                return ((s.current = e), e);
            }, [a])),
        p = [];
    for (let t of "all" === e ? _ : C) {
        let n = T.get(t),
            r = null != n && "all" === e && c.removeExpiredQuests && (0, J.Ic)(n) && !(0, $.GR)(n.userStatus);
        null == n || r || p.push(n);
    }
    return { quests: p, excludedQuests: f, isFetchingCurrentQuests: A, hasFetched: E };
}
function eh() {
    let e = l.useRef(!1),
        t = (0, I.yK)([q.A], () => Array.from(q.A.claimedQuests.values())),
        n = (0, I.bG)([q.A], () => q.A.isFetchingClaimedQuests);
    return (
        l.useEffect(() => {
            n || e.current || ((e.current = !0), (0, G.HA)());
        }, [n]),
        { claimedQuests: t, isFetchingClaimedQuests: n }
    );
}
function eN(e, t) {
    let n = eL(e),
        r = (0, et.ks)(e.config),
        u = (0, et.KK)(e.config),
        i = t !== Z.MA.INELIGIBLE;
    return !n && r && u && i;
}
function ev(e) {
    return (0, I.bG)(
        [q.A],
        () => {
            let t = q.A.getQuest(e);
            return null == t ? null : (0, et.b)(t.config);
        },
        [e],
    );
}
function eL(e) {
    return (0, I.bG)([q.A], () => null != e && q.A.isQuestExpired(e.id), [e]);
}
function eR() {
    return (0, I.bG)([q.A], () => q.A.isQuestAccessSuspended, []);
}
function eP(e, t, n) {
    let r = (0, I.bG)([R.A], () => R.A.getChannel(t?.channelId) ?? null),
        u = (0, I.bG)([q.A], () => null != q.A.questEnrollmentBlockedUntil, []),
        i = (0, I.bG)([b.default], () => b.default.getCurrentUser()?.id),
        l = (0, I.bG)([q.A], () => null != e && q.A.isQuestExpired(e.id), [e]);
    if (null == e || u || l || i === n) return !1;
    let o = e.userStatus?.claimedAt != null,
        a = (0, er.Ll)(t, r);
    return !o || !!a;
}
function eb(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { dateStyle: "short" },
        n = (0, I.bG)([v.default], () => v.default.locale);
    return l.useMemo(() => (null == e ? "" : new Date(e).toLocaleDateString(n, t)), [e, t, n]);
}
function ew(e) {
    let { quest: t, content: n, ctaContent: r, sourceQuestContent: u } = e,
        i = (0, Y.wW)();
    return l.useCallback(() => {
        t.id === ei.Fw
            ? window.open(k.A.getArticleURL(el.MVz.VIRTUAL_CURRENCY_LEARN_MORE))
            : (0, ee.pu)(t, { content: n, ctaContent: r, impressionId: i(), sourceQuestContent: u });
    }, [t, n, r, i, u]);
}
function ey(e) {
    return (0, I.bG)([q.A], () => q.A.isProgressingOnDesktop(e.id));
}
function eM(e) {
    return l.useMemo(() => (0, en.YL)(e), [e]);
}
function ek(e) {
    let t,
        n = ey(e),
        r = eM(e),
        u =
            ((t = (0, I.bG)([q.A], () => q.A.getOptimisticProgress(e.id, f.n.WATCH_VIDEO))),
            l.useMemo(() => (0, eu.J$)(e), [e, t]));
    return n || r || u;
}
let eU = (e) => {
    let t = l.useCallback(() => (0, en.Yh)(e), [e]),
        [n, r] = l.useState(t()),
        u = l.useCallback(() => r(t()), [t]),
        i = ek(e);
    return (
        l.useEffect(() => {
            if (
                e.userStatus?.enrolledAt == null ||
                e.userStatus?.completedAt != null ||
                e.userStatus?.claimedAt != null ||
                !i
            )
                return void u();
            let t = window.setInterval(() => {
                u();
            }, +y.A.Millis.SECOND);
            return () => {
                (clearInterval(t), u());
            };
        }, [e, i, u]),
        n
    );
};
function eD(e) {
    return l.useMemo(() => (0, en.JC)(e), [e]);
}
function eQ(e) {
    let t = l.useMemo(() => {
        let t = new Set();
        for (let n of e) {
            let e = (0, en.F9)(n);
            null != e && t.add(e);
        }
        return Array.from(t);
    }, [e]);
    return (0, g.A)(t);
}
function eG(e) {
    let t = (0, I.bG)([q.A], () => q.A.quests),
        n = eQ(Array.from(t.values())),
        r = l.useMemo(() => {
            let n = (0, er.$e)(t, ei.zO);
            return (0, z.BM)(n, e);
        }, [e, t, n]);
    return eL(r) ? null : r;
}
function eq(e) {
    return l.useMemo(
        () => ({
            handleComplete: () => (0, G.Yb)(e),
            handleProgress: (t) => (0, G.Yb)(e, t),
            handleResetStatusClick: () => (0, G.UZ)(e),
            handleResetDismissibilityClick: () => (0, G.Gt)(e),
            handleOverridePreviewClick: (t) => (0, G.L4)(t, e),
            handleResetHasBeenSeenClick: () => (0, G.qV)(d.p.QUEST, [e]),
        }),
        [e],
    );
}
function eH() {
    let { fetching: e, accounts: t } = (0, I.cf)([P.A], () => ({
            fetching: P.A.isFetching(),
            accounts: P.A.getAccounts(),
        })),
        {
            xboxAccounts: n,
            playstationAccounts: r,
            xboxAndPlaystationAccounts: u,
        } = l.useMemo(() => {
            let e = t.filter((e) => !1 === e.revoked),
                n = e.filter((e) => e.type === el.fg2.XBOX),
                r = e.filter((e) => e.type === el.fg2.PLAYSTATION),
                u = n.concat(r);
            return { xboxAccounts: n, playstationAccounts: r, xboxAndPlaystationAccounts: u };
        }, [t]);
    return { fetching: e, xboxAccounts: n, playstationAccounts: r, xboxAndPlaystationAccounts: u };
}
function eK(e) {
    let { questId: t, preview: n, beforeRequest: r, afterRequest: u } = e,
        [i, o] = l.useState(!1),
        a = (0, I.bG)([P.A], () => P.A.getAccounts()),
        s = (0, Q.O)((e) => e.clearErrorHintsByType),
        c = l.useCallback((e) => Q.O.getState().setErrorHints(t, e), [t]);
    return (
        l.useEffect(() => {
            s(t, A._.EXPIRED_CREDENTIAL);
        }, [a, s, t]),
        {
            startConsoleQuest: l.useCallback(async () => {
                if (i) return;
                (r?.(), o(!0));
                let e = null;
                try {
                    ((e = await (0, G.vD)(t, n)), c(e.errorHints));
                } finally {
                    (o(!1), u?.());
                }
            }, [i, r, u, n, t, c]),
            startingConsoleQuest: i,
        }
    );
}
function eW(e) {
    let { quest: t } = e,
        { xboxAndPlaystationAccounts: n } = eH(),
        r = ek(t),
        u = 0 === n.length;
    return (0, en.g5)(t) && u && !r;
}
function eF() {
    let { xboxAccounts: e, playstationAccounts: t } = eH(),
        n = e.length > 0,
        r = t.length > 0,
        u = k.A.getArticleURL(el.MVz.QUEST_HOW_TO_PLAYSTATION),
        i = k.A.getArticleURL(el.MVz.QUEST_HOW_TO_XBOX),
        l = ea.intl.format(ea.t.beN4DG, { psHelpdeskArticle: u, xboxHelpdeskArticle: i }),
        o = ea.intl.format(ea.t.HVS7nh, { helpdeskArticle: r ? u : i });
    return { message: (n && !r) || (!n && r) ? o : l, xboxURL: i, playstationURL: u };
}
var eV =
    (((i = {})[(i.UNACCEPTED = 0)] = "UNACCEPTED"),
    (i[(i.ACCEPTED = 1)] = "ACCEPTED"),
    (i[(i.IN_PROGRESS = 2)] = "IN_PROGRESS"),
    (i[(i.COMPLETED = 3)] = "COMPLETED"),
    (i[(i.CLAIMED = 4)] = "CLAIMED"),
    i);
function eB(e) {
    let t = e.userStatus?.enrolledAt != null,
        n = e.userStatus?.completedAt != null,
        r = e.userStatus?.claimedAt != null,
        u = eU(e).percentComplete > 0;
    return r ? 4 : n ? 3 : u && t ? 2 : 1 * !!t;
}
function eX(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = (0, I.bG)([v.default], () => v.default.locale),
        { percentComplete: r } = eU(e),
        u = eD(e),
        i = null != u ? u.percentComplete : r,
        l = 100 * i,
        o = null == u || t ? (0, _.l9)(n, i, { roundingMode: "floor" }) : `${u?.progress}/${u?.target}`;
    return { completedRatio: i, percentComplete: l, completedRatioDisplay: o };
}
function ex(e) {
    return [(0, I.bG)([q.A], () => q.A.selectedTaskPlatform(e)), l.useCallback((t) => (0, G.lx)(e, t), [e])];
}
function eY(e, t) {
    let [n, r] = ex(e.id),
        u = l.useMemo(() => (0, ee.UR)(e), [e]),
        i = u.includes(ei.fO.DESKTOP),
        o = u.includes(ei.fO.CONSOLE),
        a = ey(e),
        s = eM(e),
        d = l.useMemo(
            () =>
                (0, c.YW)(t)
                    .with({ percentComplete: 0 }, () => null)
                    .with({ taskType: f.n.PLAY_ON_DESKTOP }, () => ei.fO.DESKTOP)
                    .with({ taskType: f.n.PLAY_ACTIVITY }, () => ei.fO.DESKTOP)
                    .with({ taskType: f.n.WATCH_VIDEO }, () => ei.fO.DESKTOP)
                    .with({ taskType: f.n.WATCH_VIDEO_ON_MOBILE }, () => ei.fO.DESKTOP)
                    .with({ taskType: f.n.STREAM_ON_DESKTOP }, () => ei.fO.DESKTOP)
                    .with({ taskType: f.n.PLAY_ON_XBOX }, () => ei.fO.CONSOLE)
                    .with({ taskType: f.n.PLAY_ON_PLAYSTATION }, () => ei.fO.CONSOLE)
                    .with({ taskType: f.n.ACHIEVEMENT_IN_GAME }, () => ei.fO.DESKTOP)
                    .with({ taskType: f.n.ACHIEVEMENT_IN_ACTIVITY }, () => ei.fO.DESKTOP)
                    .with({ taskType: f.n.ACHIEVEMENT_IN_PLATFORM }, () => ei.fO.DESKTOP)
                    .exhaustive(),
            [t],
        ),
        A = a ? ei.fO.DESKTOP : s ? ei.fO.CONSOLE : null;
    return [
        l.useMemo(
            () =>
                (0, c.YW)({ lastPlatformProgress: d, currentProgressingPlatform: A, selectedPlatform: n })
                    .with({ currentProgressingPlatform: ei.fO.CONSOLE }, () => H.X0.CONSOLE)
                    .with({ currentProgressingPlatform: ei.fO.DESKTOP }, () => H.X0.DESKTOP)
                    .with({ currentProgressingPlatform: null, lastPlatformProgress: ei.fO.CONSOLE }, () => H.X0.CONSOLE)
                    .with({ currentProgressingPlatform: null, lastPlatformProgress: ei.fO.DESKTOP }, () => H.X0.DESKTOP)
                    .with(
                        {
                            currentProgressingPlatform: null,
                            lastPlatformProgress: null,
                            selectedPlatform: ei.fO.CONSOLE,
                        },
                        () => H.X0.CONSOLE,
                    )
                    .with(
                        {
                            currentProgressingPlatform: null,
                            lastPlatformProgress: null,
                            selectedPlatform: ei.fO.DESKTOP,
                        },
                        () => H.X0.DESKTOP,
                    )
                    .with(
                        { currentProgressingPlatform: null, lastPlatformProgress: null, selectedPlatform: null },
                        () => (o && i ? H.X0.SELECT : o ? H.X0.CONSOLE : H.X0.DESKTOP),
                    )
                    .exhaustive(),
            [o, i, d, A, n],
        ),
        u,
        r,
    ];
}
function ej(e) {
    let t = eD(e),
        n = eU(e),
        [r] = eY(e, n),
        u = eL(e),
        i = e.userStatus?.enrolledAt != null,
        l = e.userStatus?.completedAt != null,
        o = f.o.DESKTOP.has(n.taskType) && n.percentComplete > 0,
        a = 0 === n.percentComplete,
        s = i && !l && !u && null == t && (o || (a && r === H.X0.DESKTOP)),
        c = (0, U.HZ)() && s && !(0, ee.W1)(e),
        d = (0, U.cX)() && n.taskType === f.n.STREAM_ON_DESKTOP && s,
        A = [];
    return (d && A.push(ea.intl.string(ea.t.MFGxFM)), c && A.push(ea.intl.string(ea.t.BV6xDm)), A);
}
function e$(e) {
    return (0, I.bG)([q.A], () => q.A.quests).get(e) ?? null;
}
function eJ(e, t) {
    let n = e$(e.id),
        r = t?.id;
    return (
        (0, I.bG)([m.A], () => {
            let e = m.A.getQuestHomeHero();
            return null != r && e?.id === r ? e.questSeries?.rewardQuest : void 0;
        }) ??
        n ??
        e
    );
}
function ez(e) {
    let t,
        n,
        r,
        { mode: u, questContent: i, sourceQuestContent: o } = e;
    "questId" in e ? (t = e.questId) : ((n = e.adContentId), (r = e.adCreativeType));
    let a = l.useCallback(
            (e, u) => {
                null != t
                    ? (0, x.Zu)({ mode: e, prevMode: u, questContent: i, questId: t, sourceQuestContent: o })
                    : null != n &&
                      null != r &&
                      (0, x.Wc)({
                          adContentId: n,
                          adCreativeType: r,
                          mode: e,
                          prevMode: u,
                          questContent: i,
                          sourceQuestContent: o,
                      });
            },
            [i, o, t, n, r],
        ),
        s = t ?? n,
        c = l.useRef(null);
    (l.useEffect(() => {
        null != s && c.current !== u && (a(u, c.current), (c.current = u));
    }, [u, s, a]),
        l.useEffect(() => {
            if (null != s)
                return () => {
                    a(null, c.current);
                };
        }, [s, a]));
}
function eZ(e, t) {
    let n = (0, I.bG)([q.A], () => q.A.getQuest(e), [e]),
        r = (0, p.Ay)();
    return l.useMemo(() => {
        if (null == n) return null;
        let e = t ?? ((0, C.M)(r) ? el.NJ8.DARK : el.NJ8.LIGHT);
        return (0, B.tW)(n, B.fY.COSPONSOR_LOGO_TYPE, e);
    }, [r, t, n]);
}
function e0(e) {
    let t = (0, I.bG)([b.default], () => b.default.getCurrentUser()),
        n = (0, et.mq)(e, t),
        r = (0, et.k5)(e),
        u = (0, et.$5)(e),
        i = (0, et.Y7)(e),
        l = (0, et.JX)(e),
        o = (0, D.TW)(t, eo.PremiumTypes.TIER_2);
    if (null == r) return ea.intl.formatToPlainString(ea.t.l9uXL8, { decorationName: n });
    let a = ea.intl.formatToPlainString(ea.t.o97tNn, { rewardName: n }),
        s = ea.intl.formatToPlainString(ea.t.PkyRZo, { rewardName: n, expirationDate: u }),
        c = ea.intl.formatToPlainString(ea.t.ie4YK0, { rewardName: n, duration: r }),
        d = ea.intl.formatToPlainString(ea.t.yCpc0U, { duration: r, rewardName: n });
    return l
        ? i
            ? o
                ? a
                : c
            : o
              ? s
              : d
        : ea.intl.formatToPlainString(ea.t.tTlItm, { duration: r, decorationName: n });
}
function e1(e) {
    let t = (0, en.TP)(e);
    return { launchInGameActivity: (0, S.A)({ applicationId: t }) };
}
function e2() {
    return (0, I.yK)([q.A], () => [...q.A.quests.values()]).some((e) => e.preview);
}
function e5() {
    return e2();
}
function e9(e) {
    let t = e?.userStatus != null && (0, $.gO)(e.userStatus, H.uF.ACTIVITY_PANEL),
        n = eL(e ?? null),
        r = e?.userStatus?.claimedAt != null,
        u = (0, I.bG)([q.A], () => null != q.A.questEnrollmentBlockedUntil, []);
    return !t && !n && !r && !u;
}
function e6() {
    let e = (0, I.yK)([q.A], () => [...q.A.quests.values()]);
    return l.useMemo(() => e.filter((e) => e.preview), [e]);
}
function e7() {
    let e = ei.pc;
    return l.useMemo(
        () =>
            e.map((e) => {
                let [t, n] = e;
                return { heading: (0, j.fx)(t), options: n };
            }),
        [e],
    );
}
function e8() {
    return l.useMemo(() => Object.keys(ei.kL).map((e) => ({ label: (0, j.Js)(ei.kL[e]), value: ei.kL[e] })), []);
}
function e3(e) {
    let { selectedSortMethod: t, selectedFilters: n, numQuestsVisible: r } = e,
        u = l.useRef(null),
        i = l.useRef(null);
    (l.useEffect(() => {
        (w.default.track(el.HAw.QUEST_HOME_SORT_METHOD_CHANGED, { sort_method: t, previous_sort_method: u.current }),
            (u.current = t));
    }, [t]),
        l.useEffect(() => {
            let e = n.map((e) => e.filter);
            (w.default.track(el.HAw.QUEST_HOME_FILTERS_CHANGED, {
                filters: e,
                previous_filters: i.current ?? [],
                num_quests_visible: r,
            }),
                (i.current = e));
        }, [n, r]));
}
function e4(e) {
    return l.useMemo(() => b.default.getCurrentUser()?.isStaff() === !0, []) || e.preview;
}
function te(e, t) {
    let n = e.userStatus?.completedAt != null;
    return e.userStatus?.enrolledAt != null && !n && Date.now() - new Date(e.userStatus?.enrolledAt).getTime() > t;
}
function tt(e) {
    let t = (0, I.bG)([q.A], () => q.A.quests),
        n = e?.questIds,
        r = (0, h.kV)(e);
    return l.useMemo(() => {
        if (null == n) return { shelfQuests: [], isShelfEnabled: r };
        let e = n
            .map((e) => t.get(e))
            .filter(M.Vq)
            .filter((e) => !(0, J.Ic)(e));
        return e.length <= 1 && !r ? { shelfQuests: [], isShelfEnabled: !1 } : { shelfQuests: e, isShelfEnabled: !0 };
    }, [t, n, r]);
}
function tn(e) {
    let t = (0, I.bG)([q.A], () => q.A.quests),
        n = e?.id,
        r = (0, I.bG)([m.A], () => null != n && m.A.isClaimingQuestSeriesReward(n)),
        u = e?.questIds,
        i = e?.questSeries,
        o = e?.features.includes(E.v.REWARDED_QUEST_SERIES) ?? !1;
    return l.useMemo(() => {
        if (!o || null == i || null == u || 0 === u.length) return null;
        let e = u.map((e) => t.get(e));
        if (!e.every(M.Vq)) return null;
        let { rewardQuest: n } = i,
            l = n.userStatus,
            a = new Set(e.filter((e) => e.userStatus?.completedAt != null).map((e) => e.id));
        return {
            quests: e,
            completedQuestIds: a,
            completedCount: a.size,
            totalCount: e.length,
            isAllCompleted: a.size === e.length,
            isClaimed: l?.claimedAt != null,
            isClaiming: r,
            rewardsConfig: n.config.rewardsConfig,
            rewardQuest: n,
            rewardUserStatus: l,
        };
    }, [o, i, u, t, r]);
}
function tr(e) {
    let t = L.H1.useSetting(),
        n = e.userStatus?.enrolledAt != null;
    return l.useCallback(() => {
        if (n) return;
        let r = t ? T.w.AD_IMPRESSION_QUEST_BAR_OPT_OUT : T.w.AD_IMPRESSION_QUEST_BAR_OPT_IN;
        (0, N.hs)(r, { quest_id: e.id });
    }, [t, n, e.id]);
}
(y.A.Millis.HOUR, y.A.Millis.MINUTE);

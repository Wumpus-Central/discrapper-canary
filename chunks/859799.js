(n.d(t, {
    F3: () => eB,
    L1: () => eO,
    NC: () => eS,
    mn: () => eI,
    FA: () => e0,
    Iq: () => eh,
    Du: () => eH,
    a5: () => eZ,
    Qh: () => eg,
    oH: () => eQ,
    Cv: () => e2,
    Hv: () => eL,
    Yl: () => eN,
    LS: () => eR,
    Vn: () => ek,
    zW: () => e1,
    Wj: () => eK,
    do: () => ew,
    In: () => eV,
    C5: () => e$,
    UH: () => tr,
    H6: () => ez,
    O9: () => eX,
    YW: () => eG,
    S5: () => eP,
    Nb: () => e7,
    t9: () => tt,
    XD: () => e8,
    $P: () => e3,
    UX: () => eW,
    ZP: () => eb,
    j$: () => eq,
    L0: () => tn,
    fc: () => eU,
    aC: () => ej,
    mL: () => ed,
    pT: () => e6,
    Kf: () => eJ,
    tZ: () => ex,
    SD: () => ev,
    p5: () => e9,
    Ns: () => e4,
    sb: () => e5,
    Qo: () => eY,
    I3: () => eD,
    RR: () => eF,
}),
    n(321073),
    n(801541));
var r,
    u,
    l,
    i = n(582128),
    o = n(435558),
    a = n(181370),
    s = n.n(a),
    d = n(889137),
    c = n(323889),
    f = n(412703),
    A = n(114046),
    E = n(334951);
n(731355);
var _ = n(517846),
    T = n(118751),
    C = n(462887),
    p = n(855986),
    I = n(736653),
    m = n(787389),
    S = n(157695);
(n(907191), n(107195));
var O = n(183636),
    g = n(429913),
    h = n(855531),
    v = n(669700),
    b = n(773669),
    R = n(253932),
    L = n(734057),
    N = n(417869),
    P = n(287809),
    w = n(129230),
    y = n(927813),
    M = n(403362),
    k = n(975571),
    U = n(723702),
    D = n(927578);
(n(845890), n(265704));
var Q = n(178540),
    G = n(449010),
    q = n(122760),
    H = n(506988),
    K = n(914313),
    F = n(945810);
((0, F.mj)({
    name: "2026-09-quest-home-bounties-feature-gate",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
}),
    (0, F.mj)({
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
let W = (0, F.mj)({
        name: "2026-07-renewable-end-date-sort",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    B = 221552 == n.j ? W : null;
var V = n(760914),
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
    el = n(577090),
    ei = n(652215),
    eo = n(682901),
    ea = n(792996);
let es = 221552 == n.j ? -1 : null;
function ed() {
    let e =
            arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : { fetchPolicy: "cache-only", callerSource: "unknown" },
        [t, n] = i.useState(!1),
        r = (0, p.yK)([q.A], () => [...q.A.quests.values()]),
        u = (0, p.yK)([q.A], () => [...q.A.excludedQuests.values()]),
        { isFetchingCurrentQuests: l, lastFetchedCurrentQuests: o } = (0, p.cf)([q.A], () => ({
            isFetchingCurrentQuests: q.A.isFetchingCurrentQuests,
            lastFetchedCurrentQuests: q.A.lastFetchedCurrentQuests,
        })),
        a = (0, X.s)();
    return (
        i.useEffect(() => {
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
            if (r && a && !t && !l && (n(!0), (0, G.N1)(), (0, U.cX)() && "focused" !== O.A.getState())) return;
        }, [e.fetchPolicy, a, t, l, o, e.callerSource]),
        { quests: r, excludedQuests: u, isFetchingCurrentQuests: l, hasFetched: t }
    );
}
function ec(e, t, n, r) {
    let u = e.id === el.aJ,
        l = t.id === el.aJ,
        i = u && e.userStatus?.completedAt == null;
    if (i !== (l && t.userStatus?.completedAt == null)) return i ? es : 1;
    let o = !(0, J.Ic)(e),
        a = e.userStatus?.claimedAt != null,
        s = t.userStatus?.claimedAt != null,
        d = e.userStatus?.enrolledAt != null,
        c = t.userStatus?.enrolledAt != null,
        f = 20 * y.A.Millis.MINUTE,
        A = te(e, f),
        E = te(t, f);
    if (o) {
        var _, T, C;
        let u,
            l,
            { questHomeHero: i, isQuestHomeHeroShelfEnabled: o } = n;
        if (null != i && !o) {
            let n = (0, er.I0)(i, e.id),
                r = (0, er.I0)(i, t.id);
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
              : d !== c
                ? d
                    ? es
                    : 1
                : ((_ = e),
                  (T = t),
                  (u = (C = r).get(_.id)),
                  (l = C.get(T.id)),
                  null != u && null != l
                      ? u !== l
                          ? u - l
                          : _.id !== T.id
                            ? _.id < T.id
                                ? es
                                : 1
                            : 0
                      : null != u
                        ? es
                        : null != l
                          ? 1
                          : em(_.config.expiresAt, T.config.expiresAt, 1));
    }
    return a !== s ? (a ? es : 1) : d !== c ? (d ? es : 1) : em(e.config.expiresAt, t.config.expiresAt, 0);
}
function ef(e, t, n) {
    return em(e.config.startsAt, t.config.startsAt, 0);
}
function eA(e, t, n) {
    let r = e.userStatus?.enrolledAt,
        u = t.userStatus?.enrolledAt;
    return null == r && null == u
        ? em(e.config.expiresAt, t.config.expiresAt, 0)
        : null != r && null == u
          ? es
          : null == r && null != u
            ? 1
            : em(r, u, 0);
}
function eE(e, t, n) {
    return em(e.config.expiresAt, t.config.expiresAt, 1);
}
function e_(e, t) {
    switch (t) {
        case el.Pc.VIDEO:
            return (0, en.vv)(e);
        case el.Pc.PLAY:
            return (
                (0, en.t)({ quest: e }) || (0, en.fE)({ quest: e }) || (0, en.vl)(e) || (0, en.g5)(e) || (0, en.Cr)(e)
            );
        default:
            return !1;
    }
}
function eT(e, t) {
    switch (t) {
        case el.BQ.VIRTUAL_CURRENCY:
            return (0, et.ks)(e.config);
        case el.BQ.COLLECTIBLE:
            return (0, et.tU)(e.config);
        case el.BQ.IN_GAME:
            return (0, et.HG)(e.config) || (0, et.r7)(e.config);
        default:
            return !1;
    }
}
let eC = 221552 == n.j ? {} : null,
    ep =
        221552 == n.j
            ? {
                  questHomeHero: null,
                  isQuestHomeHeroShelfEnabled: !1,
                  currentUserId: null,
                  isRenewableEndDateSortEnabled: !1,
                  isMobileQuestHomeSortPriorityEnabled: !1,
              }
            : null;
function eI(e) {
    var t;
    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eC,
        r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ep,
        { sortMethod: u, filters: l } = n,
        i =
            null == l || 0 === l.length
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
                                              return e_;
                                          case "reward":
                                              return eT;
                                      }
                                  })(r)),
                                  0 === u.length || u.some((t) => n(e, t.filter))
                              );
                          }),
                      );
                  })(e, l),
        a = (function (e, t, n) {
            let r = new Map();
            if (!n || null == t) return r;
            for (let n of e) {
                var u;
                (0, er.iM)(n, el.Li.RENEWABLE_END_DATE) && r.set(n.id, ((u = n.id), s().v3(`${t}:${u}`) >>> 0));
            }
            return r;
        })(i, r.currentUserId, r.isRenewableEndDateSortEnabled),
        d =
            ((t = (function (e) {
                switch (e) {
                    case el.kL.MOST_RECENT:
                        return ef;
                    case el.kL.RECENTLY_ENROLLED:
                        return eA;
                    case el.kL.EXPIRING_SOON:
                        return eE;
                    case el.kL.SUGGESTED:
                    default:
                        return ec;
                }
            })(u)),
            function (e, n) {
                let u = !(0, J.Ic)(e);
                return u !== !(0, J.Ic)(n) ? (u ? es : 1) : t(e, n, r, a);
            });
    return i.sort(d);
}
function em(e, t, n) {
    return e.localeCompare(t) * (0 === n ? es : 1);
}
var eS = 221552 == n.j ? (((r = {}).ALL = "all"), (r.CLAIMED = "claimed"), (r.PREVIEW_TOOL = "preview_tool"), r) : null,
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
        l,
        o,
        a,
        s,
        d = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eC,
        {
            quests: c,
            excludedQuests: f,
            isFetchingCurrentQuests: A,
            hasFetched: E,
        } = ed({ fetchPolicy: "cache-and-network", callerSource: "use_filtered_quests" }),
        _ = new Map(c.map((e) => [e.id, e])),
        T =
            ((t = (function () {
                let e = (0, p.bG)([S.A], () => S.A.getQuestHomeHero()),
                    { isShelfEnabled: t } = tt(e),
                    n = (0, p.bG)([P.default], () => P.default.getCurrentUser()?.id ?? null),
                    { enabled: r } = B.useConfig({ location: el.rE.QUEST_HOME_MOBILE }),
                    { enabled: u } = K.NN.useConfig({ location: el.rE.QUEST_HOME_MOBILE });
                return i.useMemo(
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
            (n = i.useRef([])),
            (r = i.useRef(d.sortMethod)),
            (u = i.useRef(d.filters)),
            (l = i.useRef(0)),
            (o = i.useRef(t)),
            i.useMemo(() => {
                if (0 === c.length) return [];
                if (
                    n.current.length > 0 &&
                    l.current === c.length &&
                    r.current === d.sortMethod &&
                    u.current === d.filters &&
                    o.current === t
                )
                    return n.current;
                let e = eI(c, d, t).map((e) => e.id);
                return (
                    (n.current = e),
                    (r.current = d.sortMethod),
                    (u.current = d.filters),
                    (l.current = c.length),
                    (o.current = t),
                    e
                );
            }, [c, d, t])),
        C =
            ((a = i.useMemo(
                () =>
                    c.filter((e) => {
                        let t = e.userStatus?.completedAt != null,
                            n = e.userStatus?.claimedAt != null;
                        return t && n;
                    }),
                [c],
            )),
            (s = i.useRef([])),
            i.useMemo(() => {
                if (0 === a.length) return [];
                if (s.current.length > 0 && s.current.length === a.length) return s.current;
                let e = a
                    .sort((e, t) => {
                        let n = e.userStatus?.claimedAt == null;
                        return n !== (t.userStatus?.claimedAt == null)
                            ? n
                                ? es
                                : 1
                            : em(e.config.rewardsConfig.rewardsExpireAt, t.config.rewardsConfig.rewardsExpireAt, 0);
                    })
                    .map((e) => e.id);
                return ((s.current = e), e);
            }, [a])),
        I = [];
    for (let t of "all" === e ? T : C) {
        let n = _.get(t),
            r = null != n && "all" === e && d.removeExpiredQuests && (0, J.Ic)(n) && !(0, $.GR)(n.userStatus);
        null == n || r || I.push(n);
    }
    return { quests: I, excludedQuests: f, isFetchingCurrentQuests: A, hasFetched: E };
}
function eh() {
    let e = i.useRef(!1),
        t = (0, p.yK)([q.A], () => Array.from(q.A.claimedQuests.values())),
        n = (0, p.bG)([q.A], () => q.A.isFetchingClaimedQuests);
    return (
        i.useEffect(() => {
            n || e.current || ((e.current = !0), (0, G.HA)());
        }, [n]),
        { claimedQuests: t, isFetchingClaimedQuests: n }
    );
}
function ev(e, t) {
    let n = eR(e),
        r = (0, et.ks)(e.config),
        u = (0, et.KK)(e.config),
        l = t !== Z.MA.INELIGIBLE;
    return !n && r && u && l;
}
function eb(e, t) {
    return (0, p.bG)(
        [q.A],
        () => {
            let n = t ?? q.A.getQuest(e)?.config;
            return null != n ? (0, et.b)(n) : null;
        },
        [e, t],
    );
}
function eR(e) {
    return (0, p.bG)([q.A], () => null != e && q.A.isQuestExpired(e.id), [e]);
}
function eL() {
    return (0, p.bG)([q.A], () => q.A.isQuestAccessSuspended, []);
}
function eN(e, t, n) {
    let r = (0, p.bG)([L.A], () => L.A.getChannel(t?.channelId) ?? null),
        u = (0, p.bG)([q.A], () => null != q.A.questEnrollmentBlockedUntil, []),
        l = (0, p.bG)([P.default], () => P.default.getCurrentUser()?.id),
        i = (0, p.bG)([q.A], () => null != e && q.A.isQuestExpired(e.id), [e]);
    if (null == e || u || i || l === n) return !1;
    let o = e.userStatus?.claimedAt != null,
        a = (0, er.Ll)(t, r);
    return !o || !!a;
}
function eP(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { dateStyle: "short" },
        n = (0, p.bG)([b.default], () => b.default.locale);
    return i.useMemo(() => (null == e ? "" : new Date(e).toLocaleDateString(n, t)), [e, t, n]);
}
function ew(e) {
    let { quest: t, content: n, position: r, ctaContent: u, sourceQuestContent: l } = e,
        o = (0, Y.wW)();
    return i.useCallback(() => {
        t.id === el.Fw
            ? window.open(k.A.getArticleURL(ei.MVz.VIRTUAL_CURRENCY_LEARN_MORE))
            : (0, ee.pu)(t, { content: n, position: r, ctaContent: u, impressionId: o(), sourceQuestContent: l });
    }, [t, n, r, u, o, l]);
}
function ey(e) {
    return (0, p.bG)([q.A], () => q.A.isProgressingOnDesktop(e.id));
}
function eM(e) {
    return i.useMemo(() => (0, en.YL)(e), [e]);
}
function ek(e) {
    let t,
        n = ey(e),
        r = eM(e),
        u =
            ((t = (0, p.bG)([q.A], () => q.A.getOptimisticProgress(e.id, f.n.WATCH_VIDEO))),
            i.useMemo(() => (0, eu.J$)(e), [e, t]));
    return n || r || u;
}
let eU = (e) => {
    let t = i.useCallback(() => (0, en.Yh)(e), [e]),
        [n, r] = i.useState(t()),
        u = i.useCallback(() => r(t()), [t]),
        l = ek(e);
    return (
        i.useEffect(() => {
            if (
                e.userStatus?.enrolledAt == null ||
                e.userStatus?.completedAt != null ||
                e.userStatus?.claimedAt != null ||
                !l
            )
                return void u();
            let t = window.setInterval(() => {
                u();
            }, +y.A.Millis.SECOND);
            return () => {
                (clearInterval(t), u());
            };
        }, [e, l, u]),
        n
    );
};
function eD(e) {
    return i.useMemo(() => (0, en.JC)(e), [e]);
}
function eQ(e) {
    let t = i.useMemo(() => {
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
    let t = (0, p.bG)([q.A], () => q.A.quests),
        n = eQ(Array.from(t.values())),
        r = i.useMemo(() => {
            let n = (0, er.$e)(t, el.zO);
            return (0, z.BM)(n, e);
        }, [e, t, n]);
    return eR(r) ? null : r;
}
function eq(e) {
    return i.useMemo(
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
function eH() {
    let { fetching: e, accounts: t } = (0, p.cf)([N.A], () => ({
            fetching: N.A.isFetching(),
            accounts: N.A.getAccounts(),
        })),
        {
            xboxAccounts: n,
            playstationAccounts: r,
            xboxAndPlaystationAccounts: u,
        } = i.useMemo(() => {
            let e = t.filter((e) => !1 === e.revoked),
                n = e.filter((e) => e.type === ei.fg2.XBOX),
                r = e.filter((e) => e.type === ei.fg2.PLAYSTATION),
                u = n.concat(r);
            return { xboxAccounts: n, playstationAccounts: r, xboxAndPlaystationAccounts: u };
        }, [t]);
    return { fetching: e, xboxAccounts: n, playstationAccounts: r, xboxAndPlaystationAccounts: u };
}
function eK(e) {
    let { questId: t, preview: n, beforeRequest: r, afterRequest: u } = e,
        [l, o] = i.useState(!1),
        a = (0, p.bG)([N.A], () => N.A.getAccounts()),
        s = (0, Q.O)((e) => e.clearErrorHintsByType),
        d = i.useCallback((e) => Q.O.getState().setErrorHints(t, e), [t]);
    return (
        i.useEffect(() => {
            s(t, A._.EXPIRED_CREDENTIAL);
        }, [a, s, t]),
        {
            startConsoleQuest: i.useCallback(async () => {
                if (l) return;
                (r?.(), o(!0));
                let e = null;
                try {
                    ((e = await (0, G.vD)(t, n)), d(e.errorHints));
                } finally {
                    (o(!1), u?.());
                }
            }, [l, r, u, n, t, d]),
            startingConsoleQuest: l,
        }
    );
}
function eF(e) {
    let { quest: t } = e,
        { xboxAndPlaystationAccounts: n } = eH(),
        r = ek(t),
        u = 0 === n.length;
    return (0, en.g5)(t) && u && !r;
}
function eW() {
    let { xboxAccounts: e, playstationAccounts: t } = eH(),
        n = e.length > 0,
        r = t.length > 0,
        u = k.A.getArticleURL(ei.MVz.QUEST_HOW_TO_PLAYSTATION),
        l = k.A.getArticleURL(ei.MVz.QUEST_HOW_TO_XBOX),
        i = ea.intl.format(ea.t.beN4DG, { psHelpdeskArticle: u, xboxHelpdeskArticle: l }),
        o = ea.intl.format(ea.t.HVS7nh, { helpdeskArticle: r ? u : l });
    return { message: (n && !r) || (!n && r) ? o : i, xboxURL: l, playstationURL: u };
}
var eB =
    (((l = {})[(l.UNACCEPTED = 0)] = "UNACCEPTED"),
    (l[(l.ACCEPTED = 1)] = "ACCEPTED"),
    (l[(l.IN_PROGRESS = 2)] = "IN_PROGRESS"),
    (l[(l.COMPLETED = 3)] = "COMPLETED"),
    (l[(l.CLAIMED = 4)] = "CLAIMED"),
    l);
function eV(e) {
    let t = e.userStatus?.enrolledAt != null,
        n = e.userStatus?.completedAt != null,
        r = e.userStatus?.claimedAt != null,
        u = eU(e).percentComplete > 0;
    return r ? 4 : n ? 3 : u && t ? 2 : 1 * !!t;
}
function eX(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = (0, p.bG)([b.default], () => b.default.locale),
        { percentComplete: r } = eU(e),
        u = eD(e),
        l = null != u ? u.percentComplete : r,
        i = 100 * l,
        o = null == u || t ? (0, T.l9)(n, l, { roundingMode: "floor" }) : `${u?.progress}/${u?.target}`;
    return { completedRatio: l, percentComplete: i, completedRatioDisplay: o };
}
function ex(e) {
    return [(0, p.bG)([q.A], () => q.A.selectedTaskPlatform(e)), i.useCallback((t) => (0, G.lx)(e, t), [e])];
}
function eY(e, t) {
    let [n, r] = ex(e.id),
        u = i.useMemo(() => (0, ee.UR)(e), [e]),
        l = u.includes(el.fO.DESKTOP),
        o = u.includes(el.fO.CONSOLE),
        a = ey(e),
        s = eM(e),
        c = i.useMemo(
            () =>
                (0, d.YW)(t)
                    .with({ percentComplete: 0 }, () => null)
                    .with({ taskType: f.n.PLAY_ON_DESKTOP }, () => el.fO.DESKTOP)
                    .with({ taskType: f.n.PLAY_ACTIVITY }, () => el.fO.DESKTOP)
                    .with({ taskType: f.n.WATCH_VIDEO }, () => el.fO.DESKTOP)
                    .with({ taskType: f.n.WATCH_VIDEO_ON_MOBILE }, () => el.fO.DESKTOP)
                    .with({ taskType: f.n.STREAM_ON_DESKTOP }, () => el.fO.DESKTOP)
                    .with({ taskType: f.n.PLAY_ON_XBOX }, () => el.fO.CONSOLE)
                    .with({ taskType: f.n.PLAY_ON_PLAYSTATION }, () => el.fO.CONSOLE)
                    .with({ taskType: f.n.ACHIEVEMENT_IN_GAME }, () => el.fO.DESKTOP)
                    .with({ taskType: f.n.ACHIEVEMENT_IN_ACTIVITY }, () => el.fO.DESKTOP)
                    .with({ taskType: f.n.ACHIEVEMENT_IN_PLATFORM }, () => el.fO.DESKTOP)
                    .exhaustive(),
            [t],
        ),
        A = a ? el.fO.DESKTOP : s ? el.fO.CONSOLE : null;
    return [
        i.useMemo(
            () =>
                (0, d.YW)({ lastPlatformProgress: c, currentProgressingPlatform: A, selectedPlatform: n })
                    .with({ currentProgressingPlatform: el.fO.CONSOLE }, () => H.X0.CONSOLE)
                    .with({ currentProgressingPlatform: el.fO.DESKTOP }, () => H.X0.DESKTOP)
                    .with({ currentProgressingPlatform: null, lastPlatformProgress: el.fO.CONSOLE }, () => H.X0.CONSOLE)
                    .with({ currentProgressingPlatform: null, lastPlatformProgress: el.fO.DESKTOP }, () => H.X0.DESKTOP)
                    .with(
                        {
                            currentProgressingPlatform: null,
                            lastPlatformProgress: null,
                            selectedPlatform: el.fO.CONSOLE,
                        },
                        () => H.X0.CONSOLE,
                    )
                    .with(
                        {
                            currentProgressingPlatform: null,
                            lastPlatformProgress: null,
                            selectedPlatform: el.fO.DESKTOP,
                        },
                        () => H.X0.DESKTOP,
                    )
                    .with(
                        { currentProgressingPlatform: null, lastPlatformProgress: null, selectedPlatform: null },
                        () => (o && l ? H.X0.SELECT : o ? H.X0.CONSOLE : H.X0.DESKTOP),
                    )
                    .exhaustive(),
            [o, l, c, A, n],
        ),
        u,
        r,
    ];
}
function ej(e) {
    let t = eD(e),
        n = eU(e),
        [r] = eY(e, n),
        u = eR(e),
        l = e.userStatus?.enrolledAt != null,
        i = e.userStatus?.completedAt != null,
        o = f.o.DESKTOP.has(n.taskType) && n.percentComplete > 0,
        a = 0 === n.percentComplete,
        s = l && !i && !u && null == t && (o || (a && r === H.X0.DESKTOP)),
        d = (0, U.HZ)() && s && !(0, ee.W1)(e),
        c = (0, U.cX)() && n.taskType === f.n.STREAM_ON_DESKTOP && s,
        A = [];
    return (c && A.push(ea.intl.string(ea.t.MFGxFM)), d && A.push(ea.intl.string(ea.t.BV6xDm)), A);
}
function e$(e) {
    return (0, p.bG)([q.A], () => q.A.quests).get(e) ?? null;
}
function eJ(e, t) {
    let n = e$(e.id),
        r = t?.id;
    return (
        (0, p.bG)([S.A], () => {
            let e = S.A.getQuestHomeHero();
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
        { mode: u, questContent: l, sourceQuestContent: o } = e;
    "questId" in e ? (t = e.questId) : ((n = e.adContentId), (r = e.adCreativeType));
    let a = i.useCallback(
            (e, u) => {
                null != t
                    ? (0, x.Zu)({ mode: e, prevMode: u, questContent: l, questId: t, sourceQuestContent: o })
                    : null != n &&
                      null != r &&
                      (0, x.Wc)({
                          adContentId: n,
                          adCreativeType: r,
                          mode: e,
                          prevMode: u,
                          questContent: l,
                          sourceQuestContent: o,
                      });
            },
            [l, o, t, n, r],
        ),
        s = t ?? n,
        d = i.useRef(null);
    (i.useEffect(() => {
        null != s && d.current !== u && (a(u, d.current), (d.current = u));
    }, [u, s, a]),
        i.useEffect(() => {
            if (null != s)
                return () => {
                    a(null, d.current);
                };
        }, [s, a]));
}
function eZ(e, t) {
    let n = (0, p.bG)([q.A], () => q.A.getQuest(e), [e]),
        r = (0, I.Ay)();
    return i.useMemo(() => {
        if (null == n) return null;
        let e = t ?? ((0, C.M)(r) ? ei.NJ8.DARK : ei.NJ8.LIGHT);
        return (0, V.tW)(n, V.fY.COSPONSOR_LOGO_TYPE, e);
    }, [r, t, n]);
}
function e0(e) {
    let t = (0, p.bG)([P.default], () => P.default.getCurrentUser()),
        n = (0, et.mq)(e, t),
        r = (0, et.k5)(e),
        u = (0, et.$5)(e),
        l = (0, et.Y7)(e),
        i = (0, et.JX)(e),
        o = (0, D.TW)(t, eo.PremiumTypes.TIER_2);
    if (null == r) return ea.intl.formatToPlainString(ea.t.l9uXL8, { decorationName: n });
    let a = ea.intl.formatToPlainString(ea.t.o97tNn, { rewardName: n }),
        s = ea.intl.formatToPlainString(ea.t.PkyRZo, { rewardName: n, expirationDate: u }),
        d = ea.intl.formatToPlainString(ea.t.ie4YK0, { rewardName: n, duration: r }),
        c = ea.intl.formatToPlainString(ea.t.yCpc0U, { duration: r, rewardName: n });
    return i
        ? l
            ? o
                ? a
                : d
            : o
              ? s
              : c
        : ea.intl.formatToPlainString(ea.t.tTlItm, { duration: r, decorationName: n });
}
function e1(e) {
    let t = (0, en.TP)(e);
    return { launchInGameActivity: (0, m.A)({ applicationId: t }) };
}
function e2() {
    return (0, p.yK)([q.A], () => [...q.A.quests.values()]).some((e) => e.preview);
}
function e9() {
    return e2();
}
function e5(e) {
    let t = e?.userStatus != null && (0, $.gO)(e.userStatus, H.uF.ACTIVITY_PANEL),
        n = eR(e ?? null),
        r = e?.userStatus?.claimedAt != null,
        u = (0, p.bG)([q.A], () => null != q.A.questEnrollmentBlockedUntil, []);
    return !t && !n && !r && !u;
}
function e6() {
    let e = (0, p.yK)([q.A], () => [...q.A.quests.values()]);
    return i.useMemo(() => e.filter((e) => e.preview), [e]);
}
function e7() {
    let e = el.pc;
    return i.useMemo(
        () =>
            e.map((e) => {
                let [t, n] = e;
                return { heading: (0, j.fx)(t), options: n };
            }),
        [e],
    );
}
function e8() {
    return i.useMemo(() => Object.keys(el.kL).map((e) => ({ label: (0, j.Js)(el.kL[e]), value: el.kL[e] })), []);
}
function e3(e) {
    let { selectedSortMethod: t, selectedFilters: n, numQuestsVisible: r } = e,
        u = i.useRef(null),
        l = i.useRef(null);
    (i.useEffect(() => {
        (w.default.track(ei.HAw.QUEST_HOME_SORT_METHOD_CHANGED, { sort_method: t, previous_sort_method: u.current }),
            (u.current = t));
    }, [t]),
        i.useEffect(() => {
            let e = n.map((e) => e.filter);
            (w.default.track(ei.HAw.QUEST_HOME_FILTERS_CHANGED, {
                filters: e,
                previous_filters: l.current ?? [],
                num_quests_visible: r,
            }),
                (l.current = e));
        }, [n, r]));
}
function e4(e) {
    return i.useMemo(() => P.default.getCurrentUser()?.isStaff() === !0, []) || e.preview;
}
function te(e, t) {
    let n = e.userStatus?.completedAt != null;
    return e.userStatus?.enrolledAt != null && !n && Date.now() - new Date(e.userStatus?.enrolledAt).getTime() > t;
}
function tt(e) {
    let t = (0, p.bG)([q.A], () => q.A.quests),
        n = e?.questIds,
        r = (0, h.kV)(e);
    return i.useMemo(() => {
        if (null == n) return { shelfQuests: [], isShelfEnabled: r };
        let e = n
            .map((e) => t.get(e))
            .filter(M.Vq)
            .filter((e) => !(0, J.Ic)(e));
        return e.length <= 1 && !r ? { shelfQuests: [], isShelfEnabled: !1 } : { shelfQuests: e, isShelfEnabled: !0 };
    }, [t, n, r]);
}
function tn(e) {
    let t = (0, p.bG)([q.A], () => q.A.quests),
        n = e?.id,
        r = (0, p.bG)([S.A], () => null != n && S.A.isClaimingQuestSeriesReward(n)),
        u = e?.questIds,
        l = e?.questSeries,
        o = e?.features.includes(E.v.REWARDED_QUEST_SERIES) ?? !1;
    return i.useMemo(() => {
        if (!o || null == l || null == u || 0 === u.length) return null;
        let e = u.map((e) => t.get(e));
        if (!e.every(M.Vq)) return null;
        let { rewardQuest: n } = l,
            i = n.userStatus,
            a = new Set(e.filter((e) => e.userStatus?.completedAt != null).map((e) => e.id));
        return {
            quests: e,
            completedQuestIds: a,
            completedCount: a.size,
            totalCount: e.length,
            isAllCompleted: a.size === e.length,
            isClaimed: i?.claimedAt != null,
            isClaiming: r,
            rewardsConfig: n.config.rewardsConfig,
            rewardQuest: n,
            rewardUserStatus: i,
        };
    }, [o, l, u, t, r]);
}
function tr(e) {
    let t = R.H1.useSetting(),
        n = e.userStatus?.enrolledAt != null;
    return i.useCallback(() => {
        if (n) return;
        let r = t ? _.w.AD_IMPRESSION_QUEST_BAR_OPT_OUT : _.w.AD_IMPRESSION_QUEST_BAR_OPT_IN;
        (0, v.hs)(r, { quest_id: e.id });
    }, [t, n, e.id]);
}
(y.A.Millis.HOUR, y.A.Millis.MINUTE);

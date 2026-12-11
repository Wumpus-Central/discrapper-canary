(n.d(t, {
    F3: () => eF,
    L1: () => em,
    NC: () => ep,
    mn: () => eS,
    FA: () => eZ,
    Iq: () => eg,
    Du: () => eq,
    a5: () => ez,
    Qh: () => eO,
    oH: () => ek,
    Cv: () => e1,
    Hv: () => eb,
    Yl: () => eN,
    LS: () => eR,
    Vn: () => eM,
    zW: () => e0,
    Wj: () => eH,
    do: () => eP,
    In: () => eB,
    C5: () => ej,
    UH: () => tn,
    H6: () => eJ,
    O9: () => eV,
    YW: () => eQ,
    S5: () => eL,
    Nb: () => e6,
    t9: () => te,
    XD: () => e7,
    $P: () => e8,
    UX: () => eW,
    ZP: () => ev,
    j$: () => eG,
    L0: () => tt,
    fc: () => eD,
    aC: () => eY,
    mL: () => es,
    pT: () => e9,
    Kf: () => e$,
    tZ: () => eX,
    SD: () => eh,
    p5: () => e2,
    Ns: () => e3,
    sb: () => e5,
    Qo: () => ex,
    I3: () => eU,
    RR: () => eK,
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
    S = n(855986),
    I = n(736653),
    p = n(787389),
    m = n(157695);
(n(907191), n(107195));
var O = n(183636),
    g = n(429913),
    h = n(669700),
    v = n(773669),
    R = n(253932),
    b = n(734057),
    N = n(417869),
    L = n(287809),
    P = n(129230),
    w = n(927813),
    y = n(403362),
    M = n(975571),
    D = n(723702),
    U = n(927578);
(n(845890), n(265704));
var k = n(178540),
    Q = n(449010),
    G = n(122760),
    q = n(506988),
    H = n(914313),
    K = n(945810);
((0, K.mj)({
    name: "2026-09-quest-home-bounties-feature-gate",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
}),
    (0, K.mj)({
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
let W = (0, K.mj)({
        name: "2026-07-renewable-end-date-sort",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    F = 221552 == n.j ? W : null;
var B = n(760914),
    V = n(971276),
    X = n(561844);
n(590202);
var x = n(971649),
    Y = n(651892),
    j = n(710969),
    $ = n(977416),
    J = n(639214),
    z = n(576761),
    Z = n(574112),
    ee = n(417404),
    et = n(792620),
    en = n(814793),
    er = n(753386),
    eu = n(577090),
    el = n(652215),
    ei = n(682901),
    eo = n(146587);
let ea = 221552 == n.j ? -1 : null;
function es() {
    let e =
            arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : { fetchPolicy: "cache-only", callerSource: "unknown" },
        [t, n] = i.useState(!1),
        r = (0, S.yK)([G.A], () => [...G.A.quests.values()]),
        u = (0, S.yK)([G.A], () => [...G.A.excludedQuests.values()]),
        { isFetchingCurrentQuests: l, lastFetchedCurrentQuests: o } = (0, S.cf)([G.A], () => ({
            isFetchingCurrentQuests: G.A.isFetchingCurrentQuests,
            lastFetchedCurrentQuests: G.A.lastFetchedCurrentQuests,
        })),
        a = (0, V.s)();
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
            if (r && a && !t && !l && (n(!0), (0, Q.N1)(), (0, D.cX)() && "focused" !== O.A.getState())) return;
        }, [e.fetchPolicy, a, t, l, o, e.callerSource]),
        { quests: r, excludedQuests: u, isFetchingCurrentQuests: l, hasFetched: t }
    );
}
function ed(e, t, n, r) {
    let u = e.id === eu.aJ,
        l = t.id === eu.aJ,
        i = u && e.userStatus?.completedAt == null;
    if (i !== (l && t.userStatus?.completedAt == null)) return i ? ea : 1;
    let o = !(0, $.Ic)(e),
        a = e.userStatus?.claimedAt != null,
        s = t.userStatus?.claimedAt != null,
        d = e.userStatus?.enrolledAt != null,
        c = t.userStatus?.enrolledAt != null,
        f = 20 * w.A.Millis.MINUTE,
        A = e4(e, f),
        E = e4(t, f);
    if (o) {
        var _, T, C;
        let u,
            l,
            { questHomeHero: i, isQuestHomeHeroShelfEnabled: o } = n;
        if (null != i && !o) {
            let n = (0, en.I0)(i, e.id),
                r = (0, en.I0)(i, t.id);
            if (n || r) return n ? ea : 1;
        }
        return A !== E && (A || E)
            ? A
                ? 1
                : ea
            : a !== s
              ? a
                  ? 1
                  : ea
              : d !== c
                ? d
                    ? ea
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
                                ? ea
                                : 1
                            : 0
                      : null != u
                        ? ea
                        : null != l
                          ? 1
                          : eI(_.config.expiresAt, T.config.expiresAt, 1));
    }
    return a !== s ? (a ? ea : 1) : d !== c ? (d ? ea : 1) : eI(e.config.expiresAt, t.config.expiresAt, 0);
}
function ec(e, t, n) {
    return eI(e.config.startsAt, t.config.startsAt, 0);
}
function ef(e, t, n) {
    let r = e.userStatus?.enrolledAt,
        u = t.userStatus?.enrolledAt;
    return null == r && null == u
        ? eI(e.config.expiresAt, t.config.expiresAt, 0)
        : null != r && null == u
          ? ea
          : null == r && null != u
            ? 1
            : eI(r, u, 0);
}
function eA(e, t, n) {
    return eI(e.config.expiresAt, t.config.expiresAt, 1);
}
function eE(e, t) {
    switch (t) {
        case eu.Pc.VIDEO:
            return (0, et.vv)(e);
        case eu.Pc.PLAY:
            return (
                (0, et.t)({ quest: e }) || (0, et.fE)({ quest: e }) || (0, et.vl)(e) || (0, et.g5)(e) || (0, et.Cr)(e)
            );
        default:
            return !1;
    }
}
function e_(e, t) {
    switch (t) {
        case eu.BQ.VIRTUAL_CURRENCY:
            return (0, ee.ks)(e.config);
        case eu.BQ.COLLECTIBLE:
            return (0, ee.tU)(e.config);
        case eu.BQ.IN_GAME:
            return (0, ee.HG)(e.config) || (0, ee.r7)(e.config);
        default:
            return !1;
    }
}
let eT = 221552 == n.j ? {} : null,
    eC =
        221552 == n.j
            ? {
                  questHomeHero: null,
                  isQuestHomeHeroShelfEnabled: !1,
                  currentUserId: null,
                  isRenewableEndDateSortEnabled: !1,
                  isMobileQuestHomeSortPriorityEnabled: !1,
              }
            : null;
function eS(e) {
    var t;
    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eT,
        r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eC,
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
                                              return eE;
                                          case "reward":
                                              return e_;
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
                (0, en.iM)(n, eu.Li.RENEWABLE_END_DATE) && r.set(n.id, ((u = n.id), s().v3(`${t}:${u}`) >>> 0));
            }
            return r;
        })(i, r.currentUserId, r.isRenewableEndDateSortEnabled),
        d =
            ((t = (function (e) {
                switch (e) {
                    case eu.kL.MOST_RECENT:
                        return ec;
                    case eu.kL.RECENTLY_ENROLLED:
                        return ef;
                    case eu.kL.EXPIRING_SOON:
                        return eA;
                    case eu.kL.SUGGESTED:
                    default:
                        return ed;
                }
            })(u)),
            function (e, n) {
                let u = !(0, $.Ic)(e);
                return u !== !(0, $.Ic)(n) ? (u ? ea : 1) : t(e, n, r, a);
            });
    return i.sort(d);
}
function eI(e, t, n) {
    return e.localeCompare(t) * (0 === n ? ea : 1);
}
var ep = 221552 == n.j ? (((r = {}).ALL = "all"), (r.CLAIMED = "claimed"), (r.PREVIEW_TOOL = "preview_tool"), r) : null,
    em =
        221552 == n.j
            ? (((u = {}).TAB = "tab"),
              (u.QUEST_ID = "quest_id"),
              (u.SORT = "sort"),
              (u.FILTER = "filter"),
              (u.AD_CREATIVE_IDS = "ad_creative_ids"),
              u)
            : null;
function eO(e) {
    let t,
        n,
        r,
        u,
        l,
        o,
        a,
        s,
        d = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eT,
        {
            quests: c,
            excludedQuests: f,
            isFetchingCurrentQuests: A,
            hasFetched: E,
        } = es({ fetchPolicy: "cache-and-network", callerSource: "use_filtered_quests" }),
        _ = new Map(c.map((e) => [e.id, e])),
        T =
            ((t = (function () {
                let e = (0, S.bG)([m.A], () => m.A.getQuestHomeHero()),
                    { isShelfEnabled: t } = te(e),
                    n = (0, S.bG)([L.default], () => L.default.getCurrentUser()?.id ?? null),
                    { enabled: r } = F.useConfig({ location: eu.rE.QUEST_HOME_MOBILE }),
                    { enabled: u } = H.NN.useConfig({ location: eu.rE.QUEST_HOME_MOBILE });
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
                let e = eS(c, d, t).map((e) => e.id);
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
                                ? ea
                                : 1
                            : eI(e.config.rewardsConfig.rewardsExpireAt, t.config.rewardsConfig.rewardsExpireAt, 0);
                    })
                    .map((e) => e.id);
                return ((s.current = e), e);
            }, [a])),
        I = [];
    for (let t of "all" === e ? T : C) {
        let n = _.get(t),
            r = null != n && "all" === e && d.removeExpiredQuests && (0, $.Ic)(n) && !(0, j.GR)(n.userStatus);
        null == n || r || I.push(n);
    }
    return { quests: I, excludedQuests: f, isFetchingCurrentQuests: A, hasFetched: E };
}
function eg() {
    let e = i.useRef(!1),
        t = (0, S.yK)([G.A], () => Array.from(G.A.claimedQuests.values())),
        n = (0, S.bG)([G.A], () => G.A.isFetchingClaimedQuests);
    return (
        i.useEffect(() => {
            n || e.current || ((e.current = !0), (0, Q.HA)());
        }, [n]),
        { claimedQuests: t, isFetchingClaimedQuests: n }
    );
}
function eh(e, t) {
    let n = eR(e),
        r = (0, ee.ks)(e.config),
        u = (0, ee.KK)(e.config),
        l = t !== z.MA.INELIGIBLE;
    return !n && r && u && l;
}
function ev(e, t) {
    return (0, S.bG)(
        [G.A],
        () => {
            let n = t ?? G.A.getQuest(e)?.config;
            return null != n ? (0, ee.b)(n) : null;
        },
        [e, t],
    );
}
function eR(e) {
    return (0, S.bG)([G.A], () => null != e && G.A.isQuestExpired(e.id), [e]);
}
function eb() {
    return (0, S.bG)([G.A], () => G.A.isQuestAccessSuspended, []);
}
function eN(e, t, n) {
    let r = (0, S.bG)([b.A], () => b.A.getChannel(t?.channelId) ?? null),
        u = (0, S.bG)([G.A], () => null != G.A.questEnrollmentBlockedUntil, []),
        l = (0, S.bG)([L.default], () => L.default.getCurrentUser()?.id),
        i = (0, S.bG)([G.A], () => null != e && G.A.isQuestExpired(e.id), [e]);
    if (null == e || u || i || l === n) return !1;
    let o = e.userStatus?.claimedAt != null,
        a = (0, en.Ll)(t, r);
    return !o || !!a;
}
function eL(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { dateStyle: "short" },
        n = (0, S.bG)([v.default], () => v.default.locale);
    return i.useMemo(() => (null == e ? "" : new Date(e).toLocaleDateString(n, t)), [e, t, n]);
}
function eP(e) {
    let { quest: t, content: n, position: r, ctaContent: u, sourceQuestContent: l } = e,
        o = (0, x.wW)();
    return i.useCallback(() => {
        t.id === eu.Fw
            ? window.open(M.A.getArticleURL(el.MVz.VIRTUAL_CURRENCY_LEARN_MORE))
            : (0, Z.pu)(t, { content: n, position: r, ctaContent: u, impressionId: o(), sourceQuestContent: l });
    }, [t, n, r, u, o, l]);
}
function ew(e) {
    return (0, S.bG)([G.A], () => G.A.isProgressingOnDesktop(e.id));
}
function ey(e) {
    return i.useMemo(() => (0, et.YL)(e), [e]);
}
function eM(e) {
    let t,
        n = ew(e),
        r = ey(e),
        u =
            ((t = (0, S.bG)([G.A], () => G.A.getOptimisticProgress(e.id, f.n.WATCH_VIDEO))),
            i.useMemo(() => (0, er.J$)(e), [e, t]));
    return n || r || u;
}
let eD = (e) => {
    let t = i.useCallback(() => (0, et.Yh)(e), [e]),
        [n, r] = i.useState(t()),
        u = i.useCallback(() => r(t()), [t]),
        l = eM(e);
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
            }, +w.A.Millis.SECOND);
            return () => {
                (clearInterval(t), u());
            };
        }, [e, l, u]),
        n
    );
};
function eU(e) {
    return i.useMemo(() => (0, et.JC)(e), [e]);
}
function ek(e) {
    let t = i.useMemo(() => {
        let t = new Set();
        for (let n of e) {
            let e = (0, et.F9)(n);
            null != e && t.add(e);
        }
        return Array.from(t);
    }, [e]);
    return (0, g.A)(t);
}
function eQ(e) {
    let t = (0, S.bG)([G.A], () => G.A.quests),
        n = ek(Array.from(t.values())),
        r = i.useMemo(() => {
            let n = (0, en.$e)(t, eu.zO);
            return (0, J.BM)(n, e);
        }, [e, t, n]);
    return eR(r) ? null : r;
}
function eG(e) {
    return i.useMemo(
        () => ({
            handleComplete: () => (0, Q.Yb)(e),
            handleProgress: (t) => (0, Q.Yb)(e, t),
            handleResetStatusClick: () => (0, Q.UZ)(e),
            handleResetDismissibilityClick: () => (0, Q.Gt)(e),
            handleOverridePreviewClick: (t) => (0, Q.L4)(t, e),
            handleResetHasBeenSeenClick: () => (0, Q.qV)(c.p.QUEST, [e]),
        }),
        [e],
    );
}
function eq() {
    let { fetching: e, accounts: t } = (0, S.cf)([N.A], () => ({
            fetching: N.A.isFetching(),
            accounts: N.A.getAccounts(),
        })),
        {
            xboxAccounts: n,
            playstationAccounts: r,
            xboxAndPlaystationAccounts: u,
        } = i.useMemo(() => {
            let e = t.filter((e) => !1 === e.revoked),
                n = e.filter((e) => e.type === el.fg2.XBOX),
                r = e.filter((e) => e.type === el.fg2.PLAYSTATION),
                u = n.concat(r);
            return { xboxAccounts: n, playstationAccounts: r, xboxAndPlaystationAccounts: u };
        }, [t]);
    return { fetching: e, xboxAccounts: n, playstationAccounts: r, xboxAndPlaystationAccounts: u };
}
function eH(e) {
    let { questId: t, preview: n, beforeRequest: r, afterRequest: u } = e,
        [l, o] = i.useState(!1),
        a = (0, S.bG)([N.A], () => N.A.getAccounts()),
        s = (0, k.O)((e) => e.clearErrorHintsByType),
        d = i.useCallback((e) => k.O.getState().setErrorHints(t, e), [t]);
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
                    ((e = await (0, Q.vD)(t, n)), d(e.errorHints));
                } finally {
                    (o(!1), u?.());
                }
            }, [l, r, u, n, t, d]),
            startingConsoleQuest: l,
        }
    );
}
function eK(e) {
    let { quest: t } = e,
        { xboxAndPlaystationAccounts: n } = eq(),
        r = eM(t),
        u = 0 === n.length;
    return (0, et.g5)(t) && u && !r;
}
function eW() {
    let { xboxAccounts: e, playstationAccounts: t } = eq(),
        n = e.length > 0,
        r = t.length > 0,
        u = M.A.getArticleURL(el.MVz.QUEST_HOW_TO_PLAYSTATION),
        l = M.A.getArticleURL(el.MVz.QUEST_HOW_TO_XBOX),
        i = eo.intl.format(eo.t.beN4DG, { psHelpdeskArticle: u, xboxHelpdeskArticle: l }),
        o = eo.intl.format(eo.t.HVS7nh, { helpdeskArticle: r ? u : l });
    return { message: (n && !r) || (!n && r) ? o : i, xboxURL: l, playstationURL: u };
}
var eF =
    (((l = {})[(l.UNACCEPTED = 0)] = "UNACCEPTED"),
    (l[(l.ACCEPTED = 1)] = "ACCEPTED"),
    (l[(l.IN_PROGRESS = 2)] = "IN_PROGRESS"),
    (l[(l.COMPLETED = 3)] = "COMPLETED"),
    (l[(l.CLAIMED = 4)] = "CLAIMED"),
    l);
function eB(e) {
    let t = e.userStatus?.enrolledAt != null,
        n = e.userStatus?.completedAt != null,
        r = e.userStatus?.claimedAt != null,
        u = eD(e).percentComplete > 0;
    return r ? 4 : n ? 3 : u && t ? 2 : 1 * !!t;
}
function eV(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        n = (0, S.bG)([v.default], () => v.default.locale),
        { percentComplete: r } = eD(e),
        u = eU(e),
        l = null != u ? u.percentComplete : r,
        i = 100 * l,
        o = null == u || t ? (0, T.l9)(n, l, { roundingMode: "floor" }) : `${u?.progress}/${u?.target}`;
    return { completedRatio: l, percentComplete: i, completedRatioDisplay: o };
}
function eX(e) {
    return [(0, S.bG)([G.A], () => G.A.selectedTaskPlatform(e)), i.useCallback((t) => (0, Q.lx)(e, t), [e])];
}
function ex(e, t) {
    let [n, r] = eX(e.id),
        u = i.useMemo(() => (0, Z.UR)(e), [e]),
        l = u.includes(eu.fO.DESKTOP),
        o = u.includes(eu.fO.CONSOLE),
        a = ew(e),
        s = ey(e),
        c = i.useMemo(
            () =>
                (0, d.YW)(t)
                    .with({ percentComplete: 0 }, () => null)
                    .with({ taskType: f.n.PLAY_ON_DESKTOP }, () => eu.fO.DESKTOP)
                    .with({ taskType: f.n.PLAY_ACTIVITY }, () => eu.fO.DESKTOP)
                    .with({ taskType: f.n.WATCH_VIDEO }, () => eu.fO.DESKTOP)
                    .with({ taskType: f.n.WATCH_VIDEO_ON_MOBILE }, () => eu.fO.DESKTOP)
                    .with({ taskType: f.n.STREAM_ON_DESKTOP }, () => eu.fO.DESKTOP)
                    .with({ taskType: f.n.PLAY_ON_XBOX }, () => eu.fO.CONSOLE)
                    .with({ taskType: f.n.PLAY_ON_PLAYSTATION }, () => eu.fO.CONSOLE)
                    .with({ taskType: f.n.ACHIEVEMENT_IN_GAME }, () => eu.fO.DESKTOP)
                    .with({ taskType: f.n.ACHIEVEMENT_IN_ACTIVITY }, () => eu.fO.DESKTOP)
                    .with({ taskType: f.n.ACHIEVEMENT_IN_PLATFORM }, () => eu.fO.DESKTOP)
                    .exhaustive(),
            [t],
        ),
        A = a ? eu.fO.DESKTOP : s ? eu.fO.CONSOLE : null;
    return [
        i.useMemo(
            () =>
                (0, d.YW)({ lastPlatformProgress: c, currentProgressingPlatform: A, selectedPlatform: n })
                    .with({ currentProgressingPlatform: eu.fO.CONSOLE }, () => q.X0.CONSOLE)
                    .with({ currentProgressingPlatform: eu.fO.DESKTOP }, () => q.X0.DESKTOP)
                    .with({ currentProgressingPlatform: null, lastPlatformProgress: eu.fO.CONSOLE }, () => q.X0.CONSOLE)
                    .with({ currentProgressingPlatform: null, lastPlatformProgress: eu.fO.DESKTOP }, () => q.X0.DESKTOP)
                    .with(
                        {
                            currentProgressingPlatform: null,
                            lastPlatformProgress: null,
                            selectedPlatform: eu.fO.CONSOLE,
                        },
                        () => q.X0.CONSOLE,
                    )
                    .with(
                        {
                            currentProgressingPlatform: null,
                            lastPlatformProgress: null,
                            selectedPlatform: eu.fO.DESKTOP,
                        },
                        () => q.X0.DESKTOP,
                    )
                    .with(
                        { currentProgressingPlatform: null, lastPlatformProgress: null, selectedPlatform: null },
                        () => (o && l ? q.X0.SELECT : o ? q.X0.CONSOLE : q.X0.DESKTOP),
                    )
                    .exhaustive(),
            [o, l, c, A, n],
        ),
        u,
        r,
    ];
}
function eY(e) {
    let t = eU(e),
        n = eD(e),
        [r] = ex(e, n),
        u = eR(e),
        l = e.userStatus?.enrolledAt != null,
        i = e.userStatus?.completedAt != null,
        o = f.o.DESKTOP.has(n.taskType) && n.percentComplete > 0,
        a = 0 === n.percentComplete,
        s = l && !i && !u && null == t && (o || (a && r === q.X0.DESKTOP)),
        d = (0, D.HZ)() && s && !(0, Z.W1)(e),
        c = (0, D.cX)() && n.taskType === f.n.STREAM_ON_DESKTOP && s,
        A = [];
    return (c && A.push(eo.intl.string(eo.t.MFGxFM)), d && A.push(eo.intl.string(eo.t.BV6xDm)), A);
}
function ej(e) {
    return (0, S.bG)([G.A], () => G.A.quests).get(e) ?? null;
}
function e$(e, t) {
    let n = ej(e.id),
        r = t?.id;
    return (
        (0, S.bG)([m.A], () => {
            let e = m.A.getQuestHomeHero();
            return null != r && e?.id === r ? e.questSeries?.rewardQuest : void 0;
        }) ??
        n ??
        e
    );
}
function eJ(e) {
    let t,
        n,
        r,
        { mode: u, questContent: l, sourceQuestContent: o } = e;
    "questId" in e ? (t = e.questId) : ((n = e.adContentId), (r = e.adCreativeType));
    let a = i.useCallback(
            (e, u) => {
                null != t
                    ? (0, X.Zu)({ mode: e, prevMode: u, questContent: l, questId: t, sourceQuestContent: o })
                    : null != n &&
                      null != r &&
                      (0, X.Wc)({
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
function ez(e, t) {
    let n = (0, S.bG)([G.A], () => G.A.getQuest(e), [e]),
        r = (0, I.Ay)();
    return i.useMemo(() => {
        if (null == n) return null;
        let e = t ?? ((0, C.M)(r) ? el.NJ8.DARK : el.NJ8.LIGHT);
        return (0, B.tW)(n, B.fY.COSPONSOR_LOGO_TYPE, e);
    }, [r, t, n]);
}
function eZ(e) {
    let t = (0, S.bG)([L.default], () => L.default.getCurrentUser()),
        n = (0, ee.mq)(e, t),
        r = (0, ee.k5)(e),
        u = (0, ee.$5)(e),
        l = (0, ee.Y7)(e),
        i = (0, ee.JX)(e),
        o = (0, U.TW)(t, ei.PremiumTypes.TIER_2);
    if (null == r) return eo.intl.formatToPlainString(eo.t.l9uXL8, { decorationName: n });
    let a = eo.intl.formatToPlainString(eo.t.o97tNn, { rewardName: n }),
        s = eo.intl.formatToPlainString(eo.t.PkyRZo, { rewardName: n, expirationDate: u }),
        d = eo.intl.formatToPlainString(eo.t.ie4YK0, { rewardName: n, duration: r }),
        c = eo.intl.formatToPlainString(eo.t.yCpc0U, { duration: r, rewardName: n });
    return i
        ? l
            ? o
                ? a
                : d
            : o
              ? s
              : c
        : eo.intl.formatToPlainString(eo.t.tTlItm, { duration: r, decorationName: n });
}
function e0(e) {
    let t = (0, et.TP)(e);
    return { launchInGameActivity: (0, p.A)({ applicationId: t }) };
}
function e1() {
    return (0, S.yK)([G.A], () => [...G.A.quests.values()]).some((e) => e.preview);
}
function e2() {
    return e1();
}
function e5(e) {
    let t = e?.userStatus != null && (0, j.gO)(e.userStatus, q.uF.ACTIVITY_PANEL),
        n = eR(e ?? null),
        r = e?.userStatus?.claimedAt != null,
        u = (0, S.bG)([G.A], () => null != G.A.questEnrollmentBlockedUntil, []);
    return !t && !n && !r && !u;
}
function e9() {
    let e = (0, S.yK)([G.A], () => [...G.A.quests.values()]);
    return i.useMemo(() => e.filter((e) => e.preview), [e]);
}
function e6() {
    let e = eu.pc;
    return i.useMemo(
        () =>
            e.map((e) => {
                let [t, n] = e;
                return { heading: (0, Y.fx)(t), options: n };
            }),
        [e],
    );
}
function e7() {
    return i.useMemo(() => Object.keys(eu.kL).map((e) => ({ label: (0, Y.Js)(eu.kL[e]), value: eu.kL[e] })), []);
}
function e8(e) {
    let { selectedSortMethod: t, selectedFilters: n, numQuestsVisible: r } = e,
        u = i.useRef(null),
        l = i.useRef(null);
    (i.useEffect(() => {
        (P.default.track(el.HAw.QUEST_HOME_SORT_METHOD_CHANGED, { sort_method: t, previous_sort_method: u.current }),
            (u.current = t));
    }, [t]),
        i.useEffect(() => {
            let e = n.map((e) => e.filter);
            (P.default.track(el.HAw.QUEST_HOME_FILTERS_CHANGED, {
                filters: e,
                previous_filters: l.current ?? [],
                num_quests_visible: r,
            }),
                (l.current = e));
        }, [n, r]));
}
function e3(e) {
    return i.useMemo(() => L.default.getCurrentUser()?.isStaff() === !0, []) || e.preview;
}
function e4(e, t) {
    let n = e.userStatus?.completedAt != null;
    return e.userStatus?.enrolledAt != null && !n && Date.now() - new Date(e.userStatus?.enrolledAt).getTime() > t;
}
function te(e) {
    let t = (0, S.bG)([G.A], () => G.A.quests),
        n = e?.questIds;
    return i.useMemo(() => {
        if (null == n) return { shelfQuests: [], isShelfEnabled: !1 };
        let e = n
            .map((e) => t.get(e))
            .filter(y.Vq)
            .filter((e) => !(0, $.Ic)(e));
        return e.length <= 1 ? { shelfQuests: [], isShelfEnabled: !1 } : { shelfQuests: e, isShelfEnabled: !0 };
    }, [t, n]);
}
function tt(e) {
    let t = (0, S.bG)([G.A], () => G.A.quests),
        n = e?.id,
        r = (0, S.bG)([m.A], () => null != n && m.A.isClaimingQuestSeriesReward(n)),
        u = e?.questIds,
        l = e?.questSeries,
        o = e?.features.includes(E.v.REWARDED_QUEST_SERIES) ?? !1;
    return i.useMemo(() => {
        if (!o || null == l || null == u || 0 === u.length) return null;
        let e = u.map((e) => t.get(e));
        if (!e.every(y.Vq)) return null;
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
function tn(e) {
    let t = R.H1.useSetting(),
        n = e.userStatus?.enrolledAt != null;
    return i.useCallback(() => {
        if (n) return;
        let r = t ? _.w.AD_IMPRESSION_QUEST_BAR_OPT_OUT : _.w.AD_IMPRESSION_QUEST_BAR_OPT_IN;
        (0, h.hs)(r, { quest_id: e.id });
    }, [t, n, e.id]);
}
(w.A.Millis.HOUR, w.A.Millis.MINUTE);

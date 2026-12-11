n.d(e, { XR: () => Y, Jf: () => Q, NA: () => V, tH: () => b, VX: () => q, A9: () => x, mU: () => U });
var i = n(582128),
    r = n(731355),
    l = n(118751),
    u = n(855986);
n(166352);
var a = n(409626),
    s = n(692969),
    o = n(773669),
    c = n(287809),
    f = n(975571),
    g = n(474090),
    m = n(506988),
    d = n(477900),
    A = n(939249),
    I = n(834730),
    E = n(73142),
    T = n(398889),
    C = n(590202),
    v = n(284846),
    S = n(500180),
    _ = n(651892),
    p = n(574112),
    N = n(417404),
    G = n(792620),
    R = n(814793),
    L = n(859799),
    h = n(577090),
    D = n(652215),
    P = n(682901),
    O = n(146587);
function k(t, e, n) {
    return n ? O.intl.formatToPlainString(t, e) : O.intl.format(t, e);
}
function w(t) {
    let { hasRewardDuration: e, shouldShowGameProfileLink: n } = t;
    return e ? (n ? O.t["/4XT0b"] : O.t["0hwcvM"]) : n ? O.t.tQoqXX : O.t["eb/Sna"];
}
function y(t) {
    return t ? O.t.klYWbT : O.t.ziB0HF;
}
function X(t) {
    return t ? O.t["4JS2QJ"] : O.t.AwuMRS;
}
function M(t) {
    return t ? O.t.GFdaUK : O.t.NIimTt;
}
function U(t) {
    let { quest: e, gameProfileSource: n, withoutMarkdown: i = !1 } = t,
        r = (0, u.bG)([c.default], () => c.default.getCurrentUser()),
        l = (0, L.I3)(e),
        o = !1 === (0, v.U)(e).hasAlreadyLinked,
        m = (0, G.I6)(e) ? (0, G.xc)(e) : (0, G._3)(e)?.[0],
        C = (0, s.A)({
            applicationId: m,
            location: h.rE.QUEST_INSTRUCTIONS,
            source: n ?? a.GameProfileSources.QuestHome,
        }),
        S = !i;
    return (function (t) {
        let {
                quest: e,
                taskDetails: n,
                thirdPartyTaskDetails: i,
                sourceQuestContent: r,
                withoutMarkdown: l,
                currentUser: u,
                popoutTargetElementRef: a,
                onGameSheetOpened: s,
                onGameSheetClosed: o,
                onGameTitleClick: c,
                needsToConnect: m,
            } = t,
            C = (0, g.ki)(u, P.PremiumTypes.TIER_2),
            v = (0, N.k5)(e.config),
            S = (0, G.g5)(e) && (0, G.xZ)(e),
            _ = (0, R.ui)(e),
            p = (0, N.mH)(e.config, u);
        if ((0, G.Hi)(e))
            return k(O.t.QamCXx, { serverName: e.config.messages.gameTitle, rewardNameWithArticle: p }, l);
        if (_)
            return (function (t) {
                let {
                        quest: e,
                        taskDetails: n,
                        sourceQuestContent: i,
                        withoutMarkdown: r,
                        popoutTargetElementRef: l,
                        onGameSheetOpened: u,
                        onGameSheetClosed: a,
                        rewardNameWithArticle: s,
                    } = t,
                    { targetMinutes: o, applications: c } = n;
                if (r) return O.intl.formatToPlainString(O.t["1votF6"], { rewardNameWithArticle: s, targetMinutes: o });
                let f = (function (t) {
                    let {
                        quest: e,
                        sourceQuestContent: n,
                        applications: i,
                        popoutTargetElementRef: r,
                        onGameSheetOpened: l,
                        onGameSheetClosed: u,
                    } = t;
                    return (t) =>
                        (0, d.jsx)(
                            E.A,
                            {
                                quest: e,
                                sourceQuestContent: n,
                                applications: i ?? [],
                                targetElementRef: r,
                                onGameSheetOpened: l,
                                onGameSheetClosed: u,
                                children: (e, n) =>
                                    (0, d.jsx)(A.D, {
                                        ...e,
                                        style: { display: "inline-block", cursor: "pointer" },
                                        innerRef: n,
                                        children: (0, d.jsx)(I.E, {
                                            variant: "body-xs/normal",
                                            color: "text-link",
                                            className: T.s3,
                                            children: t,
                                        }),
                                    }),
                            },
                            e.id,
                        );
                })({
                    quest: e,
                    sourceQuestContent: i,
                    applications: c ?? [],
                    popoutTargetElementRef: l,
                    onGameSheetOpened: u,
                    onGameSheetClosed: a,
                });
                return (function (t) {
                    let { quest: e, gameSheetHook: n, rewardNameWithArticle: i, targetMinutes: r } = t,
                        l = {
                            [h.Li.PACKAGE_ACTION_ADVENTURE]: O.t.H485IA,
                            [h.Li.PACKAGE_RPG_MMO]: O.t["3XS8Ni"],
                            [h.Li.PACKAGE_RACING_SPORTS]: O.t["X+UCju"],
                            [h.Li.PACKAGE_SANDBOX_CREATIVE]: O.t["6o4n1Q"],
                            [h.Li.PACKAGE_FAMILY_FRIENDLY]: O.t.DUsNmf,
                            [h.Li.PACKAGE_HOLIDAY_SEASON]: O.t["cWP8/Z"],
                            [h.Li.PACKAGE_NEW_YEARS]: O.t["8+sIJz"],
                        },
                        u = e.config.features.find((t) => t in l),
                        a = (null != u ? l[u] : null) ?? O.t.CDeHul;
                    return O.intl.format(a, { rewardNameWithArticle: i, targetMinutes: r, gameSheetHook: n });
                })({ quest: e, rewardNameWithArticle: s, targetMinutes: o, gameSheetHook: f });
            })({
                quest: e,
                taskDetails: n,
                sourceQuestContent: r,
                withoutMarkdown: l,
                popoutTargetElementRef: a,
                onGameSheetOpened: s,
                onGameSheetClosed: o,
                rewardNameWithArticle: p,
            });
        if (S)
            return (function (t) {
                let {
                        quest: e,
                        taskDetails: n,
                        withoutMarkdown: i,
                        hasNitro: r,
                        collectibleRewardDuration: l,
                        onGameTitleClick: u,
                        rewardNameWithArticle: a,
                    } = t,
                    { targetMinutes: s } = n,
                    o = e.config.messages.gameTitle,
                    c = (0, N.JX)(e.config),
                    f = (0, N.Y7)(e.config),
                    g = e.config.features.includes(h.Li.NON_GAMING_PLAY_QUEST),
                    m = null != u;
                return k(
                    r && c
                        ? f
                            ? g
                                ? null != l
                                    ? O.t.u5QXpw
                                    : O.t.ztXW8V
                                : w({ hasRewardDuration: null != l, shouldShowGameProfileLink: m })
                            : g
                              ? O.t["1AcTqm"]
                              : y(m)
                        : c || null != l
                          ? g
                              ? O.t.enQ3jU
                              : X(m)
                          : g
                            ? O.t["e+K3xJ"]
                            : M(m),
                    {
                        gameTitle: o,
                        streamingDurationRequirement: s,
                        rewardNameWithArticle: a,
                        duration: l,
                        targetMinutes: s,
                        onGameTitleClick: u,
                    },
                    i,
                );
            })({
                quest: e,
                taskDetails: n,
                withoutMarkdown: l,
                hasNitro: C,
                collectibleRewardDuration: v,
                onGameTitleClick: c,
                rewardNameWithArticle: p,
            });
        if ((0, G.g5)(e))
            return (function (t) {
                let {
                        quest: e,
                        taskDetails: n,
                        withoutMarkdown: i,
                        hasNitro: r,
                        collectibleRewardDuration: l,
                        onGameTitleClick: u,
                        rewardNameWithArticle: a,
                    } = t,
                    { targetMinutes: s } = n,
                    o = e.config.messages.gameTitle,
                    c = (0, N.JX)(e.config),
                    f = (0, N.Y7)(e.config),
                    g = null != u;
                return k(
                    r && c
                        ? f
                            ? w({ hasRewardDuration: null != l, shouldShowGameProfileLink: g })
                            : y(g)
                        : c || null != l
                          ? X(g)
                          : M(g),
                    {
                        gameTitle: o,
                        targetMinutes: s,
                        rewardNameWithArticle: a,
                        duration: l,
                        streamingDurationRequirement: s,
                        onGameTitleClick: u,
                    },
                    i,
                );
            })({
                quest: e,
                taskDetails: n,
                withoutMarkdown: l,
                hasNitro: C,
                collectibleRewardDuration: v,
                onGameTitleClick: c,
                rewardNameWithArticle: p,
            });
        if ((0, G.xZ)(e))
            return (function (t) {
                let e,
                    {
                        quest: n,
                        taskDetails: i,
                        withoutMarkdown: r,
                        hasNitro: l,
                        collectibleRewardDuration: u,
                        onGameTitleClick: a,
                        rewardNameWithArticle: s,
                    } = t,
                    { targetMinutes: o } = i,
                    c = n.config.messages.gameTitle,
                    f = (0, N.JX)(n.config),
                    g = (0, N.Y7)(n.config),
                    m = n.config.features.includes(h.Li.NON_GAMING_PLAY_QUEST),
                    d = null != a;
                return k(
                    (e =
                        l && f
                            ? g
                                ? m
                                    ? null != u
                                        ? O.t.u5QXpw
                                        : O.t.ztXW8V
                                    : w({ hasRewardDuration: null != u, shouldShowGameProfileLink: d })
                                : m
                                  ? O.t["1AcTqm"]
                                  : y(d)
                            : f || null != u
                              ? m
                                  ? O.t.enQ3jU
                                  : X(d)
                              : m
                                ? O.t["03VJqu"]
                                : d
                                  ? O.t.NrD2h8
                                  : O.t.FZL5Q5),
                    {
                        gameTitle: c,
                        streamingDurationRequirement: o,
                        rewardNameWithArticle: s,
                        duration: u,
                        questReward: s,
                        onGameTitleClick: a,
                    },
                    r,
                );
            })({
                quest: e,
                taskDetails: n,
                withoutMarkdown: l,
                hasNitro: C,
                collectibleRewardDuration: v,
                onGameTitleClick: c,
                rewardNameWithArticle: p,
            });
        if ((0, N.kr)({ quest: e }))
            return (function (t) {
                let { quest: e, taskDetails: n, withoutMarkdown: i, onGameTitleClick: r } = t,
                    { targetMinutes: l } = n,
                    u = e.config.messages.gameTitle;
                return k(
                    null != r ? O.t.HHVg4i : O.t["a/ia7F"],
                    { gameTitle: u, streamingDurationRequirement: l, onGameTitleClick: r },
                    i,
                );
            })({ quest: e, taskDetails: n, withoutMarkdown: l, onGameTitleClick: c });
        else if ((0, G.vv)(e))
            return (function (t) {
                let {
                        quest: e,
                        collectibleRewardDuration: n,
                        hasNitro: i,
                        withoutMarkdown: r,
                        rewardNameWithArticle: l,
                    } = t,
                    u = (0, G.Xi)(e.config),
                    a = u?.messages.videoTitle ?? "video",
                    s = (0, N.JX)(e.config),
                    o = (0, N.Y7)(e.config);
                return k(
                    s && i
                        ? o
                            ? null != n
                                ? O.t.tXwfJT
                                : O.t["xqX+r5"]
                            : O.t["vs/xBu"]
                        : s || null != n
                          ? O.t["W/HkLO"]
                          : e.id === h.Fw
                            ? O.t.Rsd5bL
                            : O.t["g+InPC"],
                    { videoTitle: a, rewardNameWithArticle: l, duration: n },
                    r,
                );
            })({ quest: e, collectibleRewardDuration: v, hasNitro: C, withoutMarkdown: l, rewardNameWithArticle: p });
        else if ((0, G.vl)(e))
            return (function (t) {
                let { quest: e, taskDetails: n, withoutMarkdown: i, rewardNameWithArticle: r } = t,
                    l = n.targetMinutes;
                return (0, R._e)(e)
                    ? k(O.t.VYwSSu, { streamingDurationRequirement: l, questReward: r }, i)
                    : e.config.features.includes(h.Li.CLOUD_GAMING_ACTIVITY) &&
                        e.config.features.includes(h.Li.CLOUD_GAMING_PROVIDER_NVIDIA)
                      ? k(
                            O.t["0NNM3l"],
                            {
                                activityName: e.config.messages.gameTitle,
                                providerName: "NVIDIA GeForce NOW",
                                providerLink: f.A.getArticleURL(D.MVz.NVIDIA_GEFORCE_CLOUD_GAMING_QUEST),
                                streamingDurationRequirement: l,
                                questReward: r,
                            },
                            i,
                        )
                      : k(
                            O.t.UuzHh8,
                            {
                                activityName: e.config.messages.gameTitle,
                                streamingDurationRequirement: l,
                                questReward: r,
                            },
                            i,
                        );
            })({ quest: e, taskDetails: n, withoutMarkdown: l, rewardNameWithArticle: p });
        else if ((0, G.I6)(e) && null != i)
            return (function (t) {
                let {
                        quest: e,
                        thirdPartyTaskDetails: n,
                        withoutMarkdown: i,
                        hasNitro: r,
                        collectibleRewardDuration: l,
                        onGameTitleClick: u,
                        rewardNameWithArticle: a,
                        needsToConnect: s,
                    } = t,
                    o = e.config.messages.gameTitle,
                    c = (0, N.JX)(e.config),
                    f = (0, N.Y7)(e.config),
                    g = null != u;
                return k(
                    s
                        ? g
                            ? O.t["0SLl/G"]
                            : O.t.BlfaHK
                        : r && c
                          ? f
                              ? null != l
                                  ? g
                                      ? O.t.uLVYG5
                                      : O.t.NdXW5c
                                  : g
                                    ? O.t["2Ctf1d"]
                                    : O.t["8066TK"]
                              : null != l
                                ? g
                                    ? O.t.yMEn77
                                    : O.t["6FOKAX"]
                                : g
                                  ? O.t.bxN0nx
                                  : O.t.thO6iA
                          : c || null != l
                            ? g
                                ? O.t.ojhBxZ
                                : O.t["IACEB/"]
                            : g
                              ? O.t.bxN0nx
                              : O.t.thO6iA,
                    { gameTitle: o, objective: n.description, duration: l, questReward: a, onGameTitleClick: u },
                    i,
                );
            })({
                quest: e,
                thirdPartyTaskDetails: i,
                withoutMarkdown: l,
                hasNitro: C,
                collectibleRewardDuration: v,
                onGameTitleClick: c,
                rewardNameWithArticle: p,
                needsToConnect: m,
            });
        return null != i
            ? i.description
            : (function (t) {
                  let {
                          quest: e,
                          taskDetails: n,
                          withoutMarkdown: i,
                          hasNitro: r,
                          collectibleRewardDuration: l,
                          onGameTitleClick: u,
                          rewardNameWithArticle: a,
                      } = t,
                      { targetMinutes: s } = n,
                      o = e.config.messages.gameTitle,
                      c = (0, N.JX)(e.config),
                      f = (0, N.Y7)(e.config),
                      g = null != u;
                  return k(
                      r && c
                          ? f
                              ? null != l
                                  ? g
                                      ? O.t["3RwRv8"]
                                      : O.t.TmKqHw
                                  : g
                                    ? O.t.l9yxDa
                                    : O.t["X8Yt/1"]
                              : g
                                ? O.t.eEuma3
                                : O.t.smG9ql
                          : c || null != l
                            ? g
                                ? O.t.Cko4a4
                                : O.t.BLyDvO
                            : g
                              ? O.t.ER9rII
                              : O.t["hkJ+Gs"],
                      {
                          gameTitle: o,
                          streamingDurationRequirement: s,
                          duration: l,
                          questReward: a,
                          onGameTitleClick: u,
                      },
                      i,
                  );
              })({
                  quest: e,
                  taskDetails: n,
                  withoutMarkdown: l,
                  hasNitro: C,
                  collectibleRewardDuration: v,
                  onGameTitleClick: c,
                  rewardNameWithArticle: p,
              });
    })({
        ...t,
        currentUser: r,
        withoutMarkdown: i,
        thirdPartyTaskDetails: l ?? void 0,
        onGameTitleClick: S ? C : void 0,
        needsToConnect: o,
    });
}
function x(t, e, n, i, r) {
    let l = (0, L.fc)(t),
        u = U({
            quest: t,
            taskDetails: l,
            location: n,
            sourceQuestContent: e,
            popoutTargetElementRef: r,
            gameProfileSource: i,
        }),
        a = t.userStatus?.claimedAt != null,
        s = (0, L.S5)(t.userStatus?.claimedAt);
    return a ? O.intl.formatToPlainString(O.t.lOVr0O, { claimDate: s }) : u;
}
function b(t) {
    let {
            quest: e,
            isExpanded: n,
            sourceQuestContent: i,
            activeScreen: r,
            popoutTargetElementRef: l,
            onGameSheetOpened: s,
            onGameSheetClosed: o,
            hasAlreadyLinked: f,
            onClickGameTitle: g,
        } = t,
        m = e.config.rewardsConfig.rewardsExpireAt,
        d = (0, L.S5)(m),
        A = (0, L.fc)(e),
        I = (0, L.I3)(e);
    (0, u.bG)([c.default], () => c.default.getCurrentUser());
    let E = e.userStatus?.completedAt != null;
    (e.userStatus?.enrolledAt, A.percentComplete);
    let T = (0, L.Vn)(e),
        C = U({
            quest: e,
            location: h.rE.QUESTS_BAR,
            taskDetails: A,
            sourceQuestContent: i,
            popoutTargetElementRef: l,
            onGameSheetOpened: s,
            onGameSheetClosed: o,
            gameProfileSource: a.GameProfileSources.QuestBar,
        }),
        v = null != I ? I.percentComplete : A.percentComplete;
    if (E) return O.intl.formatToPlainString(O.t.APddvF, { expirationDate: d });
    if ((0, G.I6)(e) && !1 === f) return O.intl.string(O.t.mAdqf7);
    if (n) {
        if ((0, G.I6)(e) && !0 === f) {
            let t = e.config.messages.gameTitle;
            return null != g
                ? O.intl.format(O.t.X8hBDz, { gameTitle: t, onClickGameTitle: g })
                : O.intl.format(O.t.u3mdpP, { gameTitle: t });
        }
        return C;
    }
    return (0, G.vv)(e)
        ? O.intl.string(O.t["o+e9yh"])
        : v > 0
          ? (0, G.I6)(e) && !0 === f
              ? O.intl.string(O.t.JkyCIO)
              : T
                ? (0, _.YT)({ quest: e, taskDetails: A, thirdPartyTaskDetails: I ?? void 0 })
                : O.intl.string(O.t.mOrpXG)
          : O.intl.string(O.t.S6UUc5);
}
function q(t, e) {
    let n = (0, u.bG)([o.default], () => o.default.locale),
        i = (0, L.fc)(t),
        [r] = (0, L.Qo)(t, i),
        a = (0, L.I3)(t),
        s = t.userStatus?.completedAt != null,
        c = null != a ? a.percentComplete : i.percentComplete;
    if (s) return O.intl.string(O.t["ij5E/5"]);
    if ((0, G.I6)(t) && !1 === e) return O.intl.string(O.t.s9r2a1);
    if ((0, G.I6)(t) && !0 === e && 0 === c) return O.intl.string(O.t["2+opCy"]);
    if (t.userStatus?.enrolledAt != null && c > 0) {
        let t = (0, l.l9)(n, c, { roundingMode: "floor" });
        return O.intl.formatToPlainString(O.t.lVZaXD, { percent: t });
    }
    return r === m.X0.SELECT
        ? O.intl.string(O.t.EMrUHQ)
        : (0, G.g5)(t)
          ? O.intl.string(O.t.mOrpXG)
          : O.intl.string(O.t["7e5k7L"]);
}
function V(t) {
    let { quest: e, application: n, shortText: r = !1 } = t,
        l = i.useMemo(
            () =>
                (function (t) {
                    return (0, G.g5)(t) || (0, G.vl)(t)
                        ? 0
                        : (0, G.fE)({ quest: t })
                          ? 1
                          : (0, G.IO)(t)
                            ? 2
                            : 3 * !!(0, G.Cr)(t);
                })(e),
            [e],
        ),
        u = (0, L.fc)(e);
    if ((0, G.Hi)(e)) return O.intl.string(O.t.bnuYkB);
    switch (l) {
        case 0:
            if (e.config.features.includes(h.Li.CLOUD_GAMING_ACTIVITY)) return O.intl.string(O.t["+qoymD"]);
            if ((0, R.vA)(e)) return O.intl.string(r ? O.t.E4kW5O : O.t["Ie9++s"]);
            return O.intl.string(O.t.l7E81v);
        case 1:
            return O.intl.string(O.t.l7E81v);
        case 2:
            return (0, S.WM)(u);
        case 3:
            return (0, R.vA)(e) && 1 ? O.intl.string(r ? O.t.CkUzLd : O.t["hRIVy+"]) : O.intl.string(O.t.l7E81v);
    }
}
function Y(t) {
    let { quest: e, rewardCode: n } = t,
        i = (0, N.kr)({ quest: e }),
        r = n?.platform ?? m.pY.CROSS_PLATFORM,
        l = i ? (0, N.cg)({ quest: e, idx: n?.tier ?? e.userStatus?.claimedTier }) : null,
        u = (0, _.xv)(e.config),
        a = l?.messages?.redemptionInstructionsByPlatform ?? u.messages.redemptionInstructionsByPlatform;
    return null != r ? a[r] : void 0;
}
function Q(t) {
    let { quest: e, questContent: n, preCtaClick: l, getImpressionId: u, sourceQuestContent: a } = t,
        s = i.useMemo(() => {
            let t = e.config.ctaConfig?.subtitle;
            return null != t
                ? t
                : (0, G.I6)(e)
                  ? e.config.taskConfigV2.tasks.ACHIEVEMENT_IN_GAME.messages.taskTitle
                  : (0, R.pv)(e.config) !== r.Z.GAMEPLAY ||
                      e.config.features.includes(h.Li.NON_GAMING_PLAY_QUEST) ||
                      (0, R.ui)(e)
                    ? O.intl.string(O.t.y8Xf3k)
                    : O.intl.string(O.t["wirwN+"]);
        }, [e]);
    return {
        ctaText: (0, _.wr)(e),
        ctaVariant: "secondary",
        onClickCta: async function () {
            (await l?.(),
                (0, p.pu)(e, {
                    content: n,
                    ctaContent: C.Cy.OPEN_GAME_LINK,
                    impressionId: u?.(),
                    sourceQuestContent: a,
                }));
        },
        title: e.config.messages.gameTitle,
        subtitle: s,
        ctaIconPosition: "end",
    };
}

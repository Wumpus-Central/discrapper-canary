n.d(e, { XR: () => Q, Jf: () => b, NA: () => Y, tH: () => y, VX: () => V, A9: () => x, mU: () => q });
var i = n(582128),
    r = n(731355),
    l = n(118751),
    u = n(855986);
n(166352);
var s = n(409626),
    o = n(692969),
    a = n(773669),
    c = n(287809),
    f = n(975571),
    g = n(474090),
    m = n(506988),
    d = n(477900),
    A = n(939249),
    I = n(834730),
    T = n(73142),
    C = n(398889),
    E = n(590202),
    p = n(284846),
    _ = n(500180),
    N = n(651892),
    S = n(574112),
    G = n(417404),
    R = n(792620),
    L = n(814793),
    v = n(859799),
    D = n(577090),
    O = n(652215),
    P = n(682901),
    h = n(146587);
function w(t, e, n) {
    return n ? h.intl.formatToPlainString(t, e) : h.intl.format(t, e);
}
function X(t) {
    let { hasRewardDuration: e, shouldShowGameProfileLink: n } = t;
    return e ? (n ? h.t["/4XT0b"] : h.t["0hwcvM"]) : n ? h.t.tQoqXX : h.t["eb/Sna"];
}
function k(t) {
    return t ? h.t.klYWbT : h.t.ziB0HF;
}
function M(t) {
    return t ? h.t["4JS2QJ"] : h.t.AwuMRS;
}
function U(t) {
    return t ? h.t.GFdaUK : h.t.NIimTt;
}
function q(t) {
    let { quest: e, gameProfileSource: n, withoutMarkdown: i = !1 } = t,
        r = (0, u.bG)([c.default], () => c.default.getCurrentUser()),
        l = (0, v.I3)(e),
        a = !1 === (0, p.U)(e).hasAlreadyLinked,
        m = (0, R.I6)(e) ? (0, R.xc)(e) : (0, R._3)(e)?.[0],
        E = (0, o.A)({
            applicationId: m,
            location: D.rE.QUEST_INSTRUCTIONS,
            source: n ?? s.GameProfileSources.QuestHome,
        }),
        _ = !i;
    return (function (t) {
        let {
                quest: e,
                taskDetails: n,
                thirdPartyTaskDetails: i,
                sourceQuestContent: r,
                withoutMarkdown: l,
                currentUser: u,
                popoutTargetElementRef: s,
                onGameSheetOpened: o,
                onGameSheetClosed: a,
                onGameTitleClick: c,
                needsToConnect: m,
            } = t,
            E = (0, g.ki)(u, P.PremiumTypes.TIER_2),
            p = (0, G.k5)(e.config),
            _ = (0, R.g5)(e) && (0, R.xZ)(e),
            N = (0, L.ui)(e),
            S = (0, G.mH)(e.config, u);
        if ((0, R.Hi)(e))
            return w(h.t.QamCXx, { serverName: e.config.messages.gameTitle, rewardNameWithArticle: S }, l);
        if (N)
            return (function (t) {
                let {
                        quest: e,
                        taskDetails: n,
                        sourceQuestContent: i,
                        withoutMarkdown: r,
                        popoutTargetElementRef: l,
                        onGameSheetOpened: u,
                        onGameSheetClosed: s,
                        rewardNameWithArticle: o,
                    } = t,
                    { targetMinutes: a, applications: c } = n;
                if (r) return h.intl.formatToPlainString(h.t["1votF6"], { rewardNameWithArticle: o, targetMinutes: a });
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
                            T.A,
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
                                            className: C.s3,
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
                    onGameSheetClosed: s,
                });
                return (function (t) {
                    let { quest: e, gameSheetHook: n, rewardNameWithArticle: i, targetMinutes: r } = t,
                        l = {
                            [D.Li.PACKAGE_ACTION_ADVENTURE]: h.t.H485IA,
                            [D.Li.PACKAGE_RPG_MMO]: h.t["3XS8Ni"],
                            [D.Li.PACKAGE_RACING_SPORTS]: h.t["X+UCju"],
                            [D.Li.PACKAGE_SANDBOX_CREATIVE]: h.t["6o4n1Q"],
                            [D.Li.PACKAGE_FAMILY_FRIENDLY]: h.t.DUsNmf,
                            [D.Li.PACKAGE_HOLIDAY_SEASON]: h.t["cWP8/Z"],
                            [D.Li.PACKAGE_NEW_YEARS]: h.t["8+sIJz"],
                        },
                        u = e.config.features.find((t) => t in l),
                        s = (null != u ? l[u] : null) ?? h.t.CDeHul;
                    return h.intl.format(s, { rewardNameWithArticle: i, targetMinutes: r, gameSheetHook: n });
                })({ quest: e, rewardNameWithArticle: o, targetMinutes: a, gameSheetHook: f });
            })({
                quest: e,
                taskDetails: n,
                sourceQuestContent: r,
                withoutMarkdown: l,
                popoutTargetElementRef: s,
                onGameSheetOpened: o,
                onGameSheetClosed: a,
                rewardNameWithArticle: S,
            });
        if (_)
            return (function (t) {
                let {
                        quest: e,
                        taskDetails: n,
                        withoutMarkdown: i,
                        hasNitro: r,
                        collectibleRewardDuration: l,
                        onGameTitleClick: u,
                        rewardNameWithArticle: s,
                    } = t,
                    { targetMinutes: o } = n,
                    a = e.config.messages.gameTitle,
                    c = (0, G.JX)(e.config),
                    f = (0, G.Y7)(e.config),
                    g = e.config.features.includes(D.Li.NON_GAMING_PLAY_QUEST),
                    m = null != u;
                return w(
                    r && c
                        ? f
                            ? g
                                ? null != l
                                    ? h.t.u5QXpw
                                    : h.t.ztXW8V
                                : X({ hasRewardDuration: null != l, shouldShowGameProfileLink: m })
                            : g
                              ? h.t["1AcTqm"]
                              : k(m)
                        : c || null != l
                          ? g
                              ? h.t.enQ3jU
                              : M(m)
                          : g
                            ? h.t["e+K3xJ"]
                            : U(m),
                    {
                        gameTitle: a,
                        streamingDurationRequirement: o,
                        rewardNameWithArticle: s,
                        duration: l,
                        targetMinutes: o,
                        onGameTitleClick: u,
                    },
                    i,
                );
            })({
                quest: e,
                taskDetails: n,
                withoutMarkdown: l,
                hasNitro: E,
                collectibleRewardDuration: p,
                onGameTitleClick: c,
                rewardNameWithArticle: S,
            });
        if ((0, R.g5)(e))
            return (function (t) {
                let {
                        quest: e,
                        taskDetails: n,
                        withoutMarkdown: i,
                        hasNitro: r,
                        collectibleRewardDuration: l,
                        onGameTitleClick: u,
                        rewardNameWithArticle: s,
                    } = t,
                    { targetMinutes: o } = n,
                    a = e.config.messages.gameTitle,
                    c = (0, G.JX)(e.config),
                    f = (0, G.Y7)(e.config),
                    g = null != u;
                return w(
                    r && c
                        ? f
                            ? X({ hasRewardDuration: null != l, shouldShowGameProfileLink: g })
                            : k(g)
                        : c || null != l
                          ? M(g)
                          : U(g),
                    {
                        gameTitle: a,
                        targetMinutes: o,
                        rewardNameWithArticle: s,
                        duration: l,
                        streamingDurationRequirement: o,
                        onGameTitleClick: u,
                    },
                    i,
                );
            })({
                quest: e,
                taskDetails: n,
                withoutMarkdown: l,
                hasNitro: E,
                collectibleRewardDuration: p,
                onGameTitleClick: c,
                rewardNameWithArticle: S,
            });
        if ((0, R.xZ)(e))
            return (function (t) {
                let e,
                    {
                        quest: n,
                        taskDetails: i,
                        withoutMarkdown: r,
                        hasNitro: l,
                        collectibleRewardDuration: u,
                        onGameTitleClick: s,
                        rewardNameWithArticle: o,
                    } = t,
                    { targetMinutes: a } = i,
                    c = n.config.messages.gameTitle,
                    f = (0, G.JX)(n.config),
                    g = (0, G.Y7)(n.config),
                    m = n.config.features.includes(D.Li.NON_GAMING_PLAY_QUEST),
                    d = null != s;
                return w(
                    (e =
                        l && f
                            ? g
                                ? m
                                    ? null != u
                                        ? h.t.u5QXpw
                                        : h.t.ztXW8V
                                    : X({ hasRewardDuration: null != u, shouldShowGameProfileLink: d })
                                : m
                                  ? h.t["1AcTqm"]
                                  : k(d)
                            : f || null != u
                              ? m
                                  ? h.t.enQ3jU
                                  : M(d)
                              : m
                                ? h.t["03VJqu"]
                                : d
                                  ? h.t.NrD2h8
                                  : h.t.FZL5Q5),
                    {
                        gameTitle: c,
                        streamingDurationRequirement: a,
                        rewardNameWithArticle: o,
                        duration: u,
                        questReward: o,
                        onGameTitleClick: s,
                    },
                    r,
                );
            })({
                quest: e,
                taskDetails: n,
                withoutMarkdown: l,
                hasNitro: E,
                collectibleRewardDuration: p,
                onGameTitleClick: c,
                rewardNameWithArticle: S,
            });
        if ((0, G.kr)({ quest: e }))
            return (function (t) {
                let { quest: e, taskDetails: n, withoutMarkdown: i, onGameTitleClick: r } = t,
                    { targetMinutes: l } = n,
                    u = e.config.messages.gameTitle;
                return w(
                    null != r ? h.t.HHVg4i : h.t["a/ia7F"],
                    { gameTitle: u, streamingDurationRequirement: l, onGameTitleClick: r },
                    i,
                );
            })({ quest: e, taskDetails: n, withoutMarkdown: l, onGameTitleClick: c });
        else if ((0, R.vv)(e))
            return (function (t) {
                let {
                        quest: e,
                        collectibleRewardDuration: n,
                        hasNitro: i,
                        withoutMarkdown: r,
                        rewardNameWithArticle: l,
                    } = t,
                    u = (0, R.Xi)(e.config),
                    s = u?.messages.videoTitle ?? "video",
                    o = (0, G.JX)(e.config),
                    a = (0, G.Y7)(e.config);
                return w(
                    o && i
                        ? a
                            ? null != n
                                ? h.t.tXwfJT
                                : h.t["xqX+r5"]
                            : h.t["vs/xBu"]
                        : o || null != n
                          ? h.t["W/HkLO"]
                          : e.id === D.Fw
                            ? h.t.Rsd5bL
                            : h.t["g+InPC"],
                    { videoTitle: s, rewardNameWithArticle: l, duration: n },
                    r,
                );
            })({ quest: e, collectibleRewardDuration: p, hasNitro: E, withoutMarkdown: l, rewardNameWithArticle: S });
        else if ((0, R.vl)(e))
            return (function (t) {
                let { quest: e, taskDetails: n, withoutMarkdown: i, rewardNameWithArticle: r } = t,
                    l = n.targetMinutes;
                return (0, L._e)(e)
                    ? w(h.t.VYwSSu, { streamingDurationRequirement: l, questReward: r }, i)
                    : e.config.features.includes(D.Li.CLOUD_GAMING_ACTIVITY) &&
                        e.config.features.includes(D.Li.CLOUD_GAMING_PROVIDER_NVIDIA)
                      ? w(
                            h.t["0NNM3l"],
                            {
                                activityName: e.config.messages.gameTitle,
                                providerName: "NVIDIA GeForce NOW",
                                providerLink: f.A.getArticleURL(O.MVz.NVIDIA_GEFORCE_CLOUD_GAMING_QUEST),
                                streamingDurationRequirement: l,
                                questReward: r,
                            },
                            i,
                        )
                      : w(
                            h.t.UuzHh8,
                            {
                                activityName: e.config.messages.gameTitle,
                                streamingDurationRequirement: l,
                                questReward: r,
                            },
                            i,
                        );
            })({ quest: e, taskDetails: n, withoutMarkdown: l, rewardNameWithArticle: S });
        else if ((0, R.I6)(e) && null != i)
            return (function (t) {
                let {
                        quest: e,
                        thirdPartyTaskDetails: n,
                        withoutMarkdown: i,
                        hasNitro: r,
                        collectibleRewardDuration: l,
                        onGameTitleClick: u,
                        rewardNameWithArticle: s,
                        needsToConnect: o,
                    } = t,
                    a = e.config.messages.gameTitle,
                    c = (0, G.JX)(e.config),
                    f = (0, G.Y7)(e.config),
                    g = null != u;
                return w(
                    o
                        ? g
                            ? h.t["0SLl/G"]
                            : h.t.BlfaHK
                        : r && c
                          ? f
                              ? null != l
                                  ? g
                                      ? h.t.uLVYG5
                                      : h.t.NdXW5c
                                  : g
                                    ? h.t["2Ctf1d"]
                                    : h.t["8066TK"]
                              : null != l
                                ? g
                                    ? h.t.yMEn77
                                    : h.t["6FOKAX"]
                                : g
                                  ? h.t.bxN0nx
                                  : h.t.thO6iA
                          : c || null != l
                            ? g
                                ? h.t.ojhBxZ
                                : h.t["IACEB/"]
                            : g
                              ? h.t.bxN0nx
                              : h.t.thO6iA,
                    { gameTitle: a, objective: n.description, duration: l, questReward: s, onGameTitleClick: u },
                    i,
                );
            })({
                quest: e,
                thirdPartyTaskDetails: i,
                withoutMarkdown: l,
                hasNitro: E,
                collectibleRewardDuration: p,
                onGameTitleClick: c,
                rewardNameWithArticle: S,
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
                          rewardNameWithArticle: s,
                      } = t,
                      { targetMinutes: o } = n,
                      a = e.config.messages.gameTitle,
                      c = (0, G.JX)(e.config),
                      f = (0, G.Y7)(e.config),
                      g = null != u;
                  return w(
                      r && c
                          ? f
                              ? null != l
                                  ? g
                                      ? h.t["3RwRv8"]
                                      : h.t.TmKqHw
                                  : g
                                    ? h.t.l9yxDa
                                    : h.t["X8Yt/1"]
                              : g
                                ? h.t.eEuma3
                                : h.t.smG9ql
                          : c || null != l
                            ? g
                                ? h.t.Cko4a4
                                : h.t.BLyDvO
                            : g
                              ? h.t.ER9rII
                              : h.t["hkJ+Gs"],
                      {
                          gameTitle: a,
                          streamingDurationRequirement: o,
                          duration: l,
                          questReward: s,
                          onGameTitleClick: u,
                      },
                      i,
                  );
              })({
                  quest: e,
                  taskDetails: n,
                  withoutMarkdown: l,
                  hasNitro: E,
                  collectibleRewardDuration: p,
                  onGameTitleClick: c,
                  rewardNameWithArticle: S,
              });
    })({
        ...t,
        currentUser: r,
        withoutMarkdown: i,
        thirdPartyTaskDetails: l ?? void 0,
        onGameTitleClick: _ ? E : void 0,
        needsToConnect: a,
    });
}
function x(t, e, n, i, r) {
    let l = (0, v.fc)(t),
        u = q({
            quest: t,
            taskDetails: l,
            location: n,
            sourceQuestContent: e,
            popoutTargetElementRef: r,
            gameProfileSource: i,
        }),
        s = t.userStatus?.claimedAt != null,
        o = (0, v.S5)(t.userStatus?.claimedAt);
    return s ? h.intl.formatToPlainString(h.t.lOVr0O, { claimDate: o }) : u;
}
function y(t) {
    let {
            quest: e,
            isExpanded: n,
            sourceQuestContent: i,
            activeScreen: r,
            popoutTargetElementRef: l,
            onGameSheetOpened: o,
            onGameSheetClosed: a,
            hasAlreadyLinked: f,
            onClickGameTitle: g,
        } = t,
        m = e.config.rewardsConfig.rewardsExpireAt,
        d = (0, v.S5)(m),
        A = (0, v.fc)(e),
        I = (0, v.I3)(e);
    (0, u.bG)([c.default], () => c.default.getCurrentUser());
    let T = e.userStatus?.completedAt != null;
    (e.userStatus?.enrolledAt, A.percentComplete);
    let C = (0, v.Vn)(e),
        E = q({
            quest: e,
            location: D.rE.QUESTS_BAR,
            taskDetails: A,
            sourceQuestContent: i,
            popoutTargetElementRef: l,
            onGameSheetOpened: o,
            onGameSheetClosed: a,
            gameProfileSource: s.GameProfileSources.QuestBar,
        }),
        p = null != I ? I.percentComplete : A.percentComplete;
    if (T) return h.intl.formatToPlainString(h.t.APddvF, { expirationDate: d });
    if ((0, R.I6)(e) && !1 === f) return h.intl.string(h.t.mAdqf7);
    if (n) {
        if ((0, R.I6)(e) && !0 === f) {
            let t = e.config.messages.gameTitle;
            return null != g
                ? h.intl.format(h.t.X8hBDz, { gameTitle: t, onClickGameTitle: g })
                : h.intl.format(h.t.u3mdpP, { gameTitle: t });
        }
        return E;
    }
    return (0, R.vv)(e)
        ? h.intl.string(h.t["o+e9yh"])
        : p > 0
          ? (0, R.I6)(e) && !0 === f
              ? h.intl.string(h.t.JkyCIO)
              : C
                ? (0, N.YT)({ quest: e, taskDetails: A, thirdPartyTaskDetails: I ?? void 0 })
                : h.intl.string(h.t.mOrpXG)
          : h.intl.string(h.t.S6UUc5);
}
function V(t, e) {
    let n = (0, u.bG)([a.default], () => a.default.locale),
        i = (0, v.fc)(t),
        [r] = (0, v.Qo)(t, i),
        s = (0, v.I3)(t),
        o = t.userStatus?.completedAt != null,
        c = null != s ? s.percentComplete : i.percentComplete;
    if (o) return h.intl.string(h.t["ij5E/5"]);
    if ((0, R.I6)(t) && !1 === e) return h.intl.string(h.t.s9r2a1);
    if ((0, R.I6)(t) && !0 === e && 0 === c) return h.intl.string(h.t["2+opCy"]);
    if (t.userStatus?.enrolledAt != null && c > 0) {
        let t = (0, l.l9)(n, c, { roundingMode: "floor" });
        return h.intl.formatToPlainString(h.t.lVZaXD, { percent: t });
    }
    return r === m.X0.SELECT
        ? h.intl.string(h.t.EMrUHQ)
        : (0, R.g5)(t)
          ? h.intl.string(h.t.mOrpXG)
          : h.intl.string(h.t["7e5k7L"]);
}
function Y(t) {
    let { quest: e, application: n, shortText: r = !1 } = t,
        l = i.useMemo(
            () =>
                (function (t) {
                    return (0, R.g5)(t) || (0, R.vl)(t)
                        ? 0
                        : (0, R.fE)({ quest: t })
                          ? 1
                          : (0, R.IO)(t)
                            ? 2
                            : 3 * !!(0, R.Cr)(t);
                })(e),
            [e],
        ),
        u = (0, v.fc)(e);
    if ((0, R.Hi)(e)) return h.intl.string(h.t.bnuYkB);
    switch (l) {
        case 0:
            if (e.config.features.includes(D.Li.CLOUD_GAMING_ACTIVITY)) return h.intl.string(h.t["+qoymD"]);
            if ((0, L.vA)(e)) return h.intl.string(r ? h.t.E4kW5O : h.t["Ie9++s"]);
            return h.intl.string(h.t.l7E81v);
        case 1:
            return h.intl.string(h.t.l7E81v);
        case 2:
            return (0, _.WM)(u);
        case 3:
            return (0, L.vA)(e) && 1 ? h.intl.string(r ? h.t.CkUzLd : h.t["hRIVy+"]) : h.intl.string(h.t.l7E81v);
    }
}
function Q(t) {
    let { quest: e, rewardCode: n } = t,
        i = (0, G.kr)({ quest: e }),
        r = n?.platform ?? m.pY.CROSS_PLATFORM,
        l = i ? (0, G.cg)({ quest: e, idx: n?.tier ?? e.userStatus?.claimedTier }) : null,
        u = (0, N.xv)(e.config),
        s = l?.messages?.redemptionInstructionsByPlatform ?? u.messages.redemptionInstructionsByPlatform;
    return null != r ? s[r] : void 0;
}
function b(t) {
    let { quest: e, questContent: n, preCtaClick: l, getImpressionId: u, sourceQuestContent: s } = t,
        o = i.useMemo(() => {
            let t = e.config.ctaConfig?.subtitle;
            return null != t
                ? t
                : (0, R.I6)(e)
                  ? e.config.taskConfigV2.tasks.ACHIEVEMENT_IN_GAME.messages.taskTitle
                  : (0, L.pv)(e.config) !== r.Z.GAMEPLAY ||
                      e.config.features.includes(D.Li.NON_GAMING_PLAY_QUEST) ||
                      (0, L.ui)(e)
                    ? h.intl.string(h.t.y8Xf3k)
                    : h.intl.string(h.t["wirwN+"]);
        }, [e]);
    return {
        ctaText: (0, N.wr)(e),
        ctaVariant: "secondary",
        onClickCta: async function () {
            (await l?.(),
                (0, S.pu)(e, {
                    content: n,
                    ctaContent: E.Cy.OPEN_GAME_LINK,
                    impressionId: u?.(),
                    sourceQuestContent: s,
                }));
        },
        title: e.config.messages.gameTitle,
        subtitle: o,
        ctaIconPosition: "end",
    };
}

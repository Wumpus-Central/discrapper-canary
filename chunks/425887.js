s.d(t, { A: () => ex });
var l = s(477900),
    n = s(582128),
    r = s(503698),
    u = s.n(r),
    i = s(350835),
    a = s(323889),
    o = s(855986),
    c = s(462887),
    d = s(534514),
    E = s(939249),
    A = s(365199),
    S = s(834730),
    T = s(331322),
    C = s(43990),
    m = s(646514),
    _ = s(157559),
    f = s(438457),
    x = s(144779),
    Q = s(107195),
    h = s(628983),
    v = s(787763),
    p = s(409626),
    I = s(834757),
    L = s(413599),
    g = s(461782),
    N = s(290863),
    R = s(287809),
    j = s(449010),
    U = s(122760),
    b = s(506988),
    y = s(112142),
    M = s(870273),
    F = s(859799),
    q = s(760914),
    D = s(590202),
    V = s(971649),
    G = s(773545),
    w = s(651892),
    O = s(710969),
    P = s(639214),
    k = s(792620),
    z = s(814793),
    H = s(227168),
    W = s(270045),
    B = s(452411),
    $ = s(79545);
(s(134528), s(947204));
var K = s(885574),
    Y = s(939);
let X = function (e) {
    let { isInventory: t, style: s, children: n, ref: r } = e;
    return (0, l.jsxs)("div", {
        ref: r,
        className: Y.Q,
        style: { marginTop: 8 * !!t, ...s },
        children: [
            (0, l.jsx)(K.CircleInformationIcon, {
                size: "custom",
                className: Y.G,
                height: t ? 16 : 12,
                width: t ? 16 : 12,
                color: t ? m.A.colors.TEXT_MUTED.css : m.A.colors.WHITE.css,
            }),
            (0, l.jsx)(S.E, {
                color: t ? "text-muted" : "text-overlay-light",
                variant: t ? "body-xs/normal" : "footnote/normal",
                children: n,
            }),
        ],
    });
};
var J = s(367703);
let Z = function (e) {
    let { color: t = m.A.colors.WHITE, quest: s, isInventory: n } = e,
        r = (0, F.aC)(e.quest),
        { percentComplete: u, completedRatioDisplay: i } = (0, F.O9)(s);
    return !n && r.length > 0
        ? (0, l.jsx)(X, { children: r.at(0) })
        : (0, l.jsxs)("div", {
              className: J.iE,
              style: { color: t.css },
              children: [
                  (0, l.jsxs)("div", {
                      className: J.O,
                      children: [
                          (0, l.jsx)(S.E, { variant: "body-xs/semibold", className: J.Df, color: "none", children: i }),
                          (0, l.jsx)("div", { className: J.Cj, style: { width: `${100 - u}%` } }),
                      ],
                  }),
                  (0, l.jsx)("div", {
                      className: J.hr,
                      role: "progressbar",
                      "aria-valuenow": u,
                      children: (0, l.jsx)("div", { className: J.SX, style: { width: `${u}%` } }),
                  }),
                  r.length > 0 && (0, l.jsx)(X, { isInventory: n, children: r.at(0) }),
              ],
          });
};
var ee = s(736653),
    et = s(146587),
    es = s(382267);
let el = function (e) {
    let { className: t, color: s = "text-strong", textOpacity: n = 0.9 } = e,
        r = (0, ee.DP)(),
        i = (0, c.M)(r);
    return (0, l.jsxs)(S.E, {
        variant: "footnote/medium",
        color: s,
        className: u()(es.P, t),
        children: [
            (0, l.jsx)("span", { className: es.r, style: { backgroundColor: `rgba(0, 0, 0, ${i ? 0.2 : 0.08})` } }),
            (0, l.jsx)("span", { style: { opacity: n }, children: et.intl.string(et.t.o6FLcF) }),
        ],
    });
};
var en = s(646764),
    er = s(646917),
    eu = s(576761),
    ei = s(117634),
    ea = s(442734),
    eo = s(423121);
let ec = function (e) {
    let {
            autoplay: t,
            quest: s,
            questContent: n,
            taskDetails: r,
            location: u,
            sourceQuestContent: i,
            gameProfileSource: a,
        } = e,
        o = (0, M.mU)({ quest: s, taskDetails: r, location: u, sourceQuestContent: i, gameProfileSource: a }),
        c = (0, er.z)(),
        d = (0, F.SD)(s, c),
        E = d && c === eu.MA.NITRO;
    return (0, l.jsxs)("div", {
        className: eo.iE,
        children: [
            (0, l.jsx)(ei.A, { visible: E }),
            (0, l.jsx)(en.A, {
                autoplay: t,
                className: eo.Qq,
                quest: s,
                location: u,
                questContent: n,
                sourceQuestContent: i,
            }),
            (0, l.jsx)("div", {
                className: eo.C,
                children: (0, l.jsxs)("div", {
                    className: eo.P2,
                    children: [
                        (0, l.jsx)(S.E, { variant: "body-sm/normal", color: "text-default", children: o }),
                        d && (0, l.jsx)(ea.e, { questId: s.id, orbMultiplierEligibility: c }),
                    ],
                }),
            }),
        ],
    });
};
var ed = s(321538),
    eE = s(630037),
    eA = s(577090),
    eS = s(652215),
    eT = s(806931),
    eC = s(405985);
function em(e) {
    let { quest: t, channelId: s, previewQuest: l } = e,
        n = (0, o.bG)([R.default], () => R.default.getCurrentUser()),
        r = (0, G.Dp)(b.p9.DESKTOP_ACCOUNT_PANEL_AREA),
        u = (0, Q.Yz)(r?.creative),
        i = (0, o.bG)([U.A], () => (null != u ? (U.A.quests.get(u) ?? null) : null), [u]),
        a = null != t && i?.id === t.id,
        c = (0, o.bG)([h.A], () => n?.id != null && null != h.A.getParticipant(s, n.id), [s, n]),
        d = (0, F.LS)(t),
        E = null != l && t?.userStatus?.claimedAt == null,
        A = t?.userStatus != null && (0, O.gO)(t.userStatus, b.uF.QUEST_LIVE_STREAM),
        S = t?.userStatus != null && (0, O.gO)(t.userStatus, b.uF.QUEST_BAR);
    return (function (e) {
        let {
            hasQuest: t,
            showPreviewQuest: s,
            isQuestCallHeaderDismissed: l,
            isQuestExpired: n,
            isQuestBarShowing: r,
            isCurrentUserCallParticipant: u,
        } = e;
        return !!t && (!!s || (!l && !n && !r && u));
    })({
        hasQuest: null != t,
        showPreviewQuest: E,
        isQuestCallHeaderDismissed: A,
        isQuestExpired: d,
        isQuestBarShowing: a && !S,
        isCurrentUserCallParticipant: c,
    });
}
function e_(e) {
    let { channelId: t, quest: s, previewQuest: r, isParticipatingOverride: Q } = e,
        g = (0, V.wW)(),
        [G, O] = n.useState(!1),
        H = n.useCallback(() => O(!0), []),
        K = n.useCallback(() => O(!1), []),
        Y = (0, o.bG)([R.default], () => R.default.getCurrentUser()),
        X = (0, o.bG)([L.A], () => L.A.getState().theme),
        J = (0, c.M)(X) ? eS.NJ8.DARK : eS.NJ8.LIGHT,
        ee = (0, o.bG)([h.A], () => h.A.getParticipants(e.channelId), [e.channelId]),
        es = (0, o.bG)(
            [N.A],
            () => {
                var e;
                return (
                    null != s &&
                    null != Y &&
                    ((e = N.A),
                    ee.some((t) => {
                        if (t.type !== eT.lp.STREAM || t.user.id !== Y.id) return !1;
                        let l = (0, I.nr)(t.stream, e);
                        return null != l && (0, P.zS)(l, s);
                    }))
                );
            },
            [Y, s, ee],
        ),
        er = (0, k.pU)(s)?.[0],
        eu = (0, o.bG)(
            [v.Ay, N.A],
            () => {
                let e = v.Ay.getRunningGames().map((e) => e.id);
                if ((0, k.xZ)(s) && null !== er && e.includes(er)) return !0;
                let t = null != Y ? N.A.findActivity(Y.id, (e) => e.type !== i.$.CUSTOM_STATUS) : null;
                return !!(null != t && (0, k.g5)(s) && (0, P.zS)(t, s));
            },
            [s, Y, er],
        ),
        ei = !0 === Q || es || eu,
        ea = (0, o.bG)([U.A], () => null != s && U.A.isEnrolling(s.id), [s]),
        { launchInGameActivity: eo } = (0, F.zW)(s),
        e_ = (0, F.S5)(s?.config.expiresAt),
        ef = (0, F.S5)(s?.config.rewardsConfig.rewardsExpireAt),
        ex = em({ quest: s, channelId: t, previewQuest: r }),
        eQ = n.useCallback(async () => {
            let { type: e } = await (0, j.Oy)(s.id, {
                questContent: b.uF.QUEST_LIVE_STREAM,
                questContentCTA: D.Cy.ACCEPT_QUEST,
                sourceQuestContent: b.uF.QUEST_LIVE_STREAM,
            });
            switch (e) {
                case j.WM.SUCCESS:
                    (0, z.vA)(s) && eo();
                    break;
                case j.WM.UNKNOWN_ERROR:
                    _.A.show({ title: et.intl.string(et.t.R0RpRX), body: et.intl.string(et.t.OXD41D) });
            }
        }, [s, eo]),
        eh = n.useCallback(() => {
            ((0, f.r)({
                type: x.F.CLICK_INTERNAL,
                adCreativeType: a.p.QUEST,
                adCreativeId: s.id,
                questContentCTA: D.Cy.TRACK_PROGRESS,
                surfaceId: b.uF.QUEST_LIVE_STREAM,
                sourceQuestContent: b.uF.QUEST_LIVE_STREAM,
                impressionId: g(),
            }),
                (0, ed.mA)({ fromContent: b.uF.QUEST_LIVE_STREAM, questId: s.id }));
        }, [s, g]),
        ev = n.useCallback(() => {
            ((0, f.r)({
                type: x.F.CLICK_INTERNAL,
                adCreativeType: a.p.QUEST,
                adCreativeId: s.id,
                questContentCTA: D.Cy.LEARN_MORE,
                surfaceId: b.uF.QUEST_LIVE_STREAM,
                sourceQuestContent: b.uF.QUEST_LIVE_STREAM,
                impressionId: g(),
            }),
                (0, ed.mA)({ fromContent: b.uF.QUEST_LIVE_STREAM, questId: s.id }));
        }, [s, g]),
        ep = (0, eE.D)({ quest: s, questContent: b.uF.QUEST_LIVE_STREAM, sourceQuestContent: b.uF.QUEST_LIVE_STREAM }),
        eI = (0, M.NA)({ quest: s }),
        eL = (0, z.vA)(s),
        eg = (0, F.LS)(s),
        eN = s.userStatus?.enrolledAt != null,
        eR = s.userStatus?.completedAt != null,
        ej = y.t.useConfig({ location: eA.rE.QUEST_CHANNEL_CALL_HEADER }),
        eU = (0, $.Pd)(s);
    if (!ex) return null;
    let eb = (0, k.Yh)(s),
        ey = (0, l.jsx)(en.A, {
            className: eC.Qq,
            autoplay: G,
            quest: s,
            location: eA.rE.QUEST_CHANNEL_CALL_HEADER,
            questContent: b.uF.QUEST_LIVE_STREAM,
            sourceQuestContent: b.uF.QUEST_LIVE_STREAM,
        });
    return (0, l.jsxs)("div", {
        className: u()(eC.iE, { [eC.rH]: eN }),
        onFocus: H,
        onMouseEnter: H,
        onBlur: K,
        onMouseLeave: K,
        children: [
            !eN &&
                (0, l.jsxs)("div", {
                    className: eC.D9,
                    children: [(0, l.jsx)(el, { bgOpacity: 0.32, className: eC.Pu }), ey],
                }),
            (0, l.jsxs)("div", {
                className: eC.Qs,
                children: [
                    (0, l.jsxs)("div", {
                        className: eC.R_,
                        children: [
                            eN && ei
                                ? ey
                                : (0, l.jsx)("img", {
                                      className: eC.rC,
                                      alt: s.config.messages.gameTitle,
                                      src: (0, q.tW)(s, q.fY.GAME_TILE, J).url,
                                  }),
                            (0, l.jsxs)("div", {
                                children: [
                                    (0, l.jsxs)("div", {
                                        className: eC.Mg,
                                        children: [
                                            (0, l.jsx)(d.D, {
                                                className: eC.bB,
                                                variant: "heading-sm/semibold",
                                                color: "text-strong",
                                                children: ei
                                                    ? (0, w.YT)({ quest: s, taskDetails: eb })
                                                    : et.intl.formatToPlainString(et.t.EQa7os, {
                                                          questName: s.config.messages.questName,
                                                      }),
                                            }),
                                            (0, l.jsx)(W.C, {
                                                questContent: b.uF.QUEST_LIVE_STREAM,
                                                sourceQuestContent: b.uF.QUEST_LIVE_STREAM,
                                                quest: s,
                                                preventIdle: !0,
                                                shouldShowDisclosure: s.userStatus?.enrolledAt == null,
                                                children: (e) =>
                                                    (0, l.jsx)(E.D, {
                                                        ...e,
                                                        className: eC.rb,
                                                        "aria-label": et.intl.string(et.t.DEoVWZ),
                                                        children: (0, l.jsx)(A.MoreHorizontalIcon, {
                                                            size: "md",
                                                            color: "currentColor",
                                                            className: eC.Bx,
                                                        }),
                                                    }),
                                            }),
                                        ],
                                    }),
                                    (0, l.jsx)(S.E, {
                                        color: "text-default",
                                        variant: "body-xs/medium",
                                        children: eR
                                            ? et.intl.formatToPlainString(et.t.APddvF, { expirationDate: ef })
                                            : et.intl.formatToPlainString(et.t["pX+fmn"], { expirationDate: e_ }),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    eN &&
                        !eR &&
                        !ei &&
                        (0, l.jsx)(ec, {
                            autoplay: G,
                            quest: s,
                            questContent: b.uF.QUEST_LIVE_STREAM,
                            taskDetails: eb,
                            location: eA.rE.QUEST_CHANNEL_CALL_HEADER,
                            sourceQuestContent: b.uF.QUEST_LIVE_STREAM,
                            gameProfileSource: p.GameProfileSources.QuestLiveStream,
                        }),
                    (0, l.jsxs)("div", {
                        className: eC.uz,
                        children: [
                            !eN &&
                                (0, l.jsxs)(T.B, {
                                    direction: "horizontal",
                                    children: [
                                        (0, l.jsx)(C.$, {
                                            size: "sm",
                                            variant: "secondary",
                                            text: et.intl.string(et.t.LLLLPD),
                                            onClick: ev,
                                            fullWidth: !eL || s.config.features.includes(eA.Li.CLOUD_GAMING_ACTIVITY),
                                        }),
                                        ej.enabled &&
                                        eU === $.UA.UNENROLLED &&
                                        ej.enabledQuestStates.has($.UA.UNENROLLED) &&
                                        !eg
                                            ? (0, l.jsx)(B.A, {
                                                  quest: s,
                                                  surface: $.V3.VOICE_CALL_HEADER,
                                                  size: "sm",
                                                  analyticsCtxQuestContent: b.uF.QUEST_LIVE_STREAM,
                                                  analyticsCtxSourceQuestContent: b.uF.QUEST_LIVE_STREAM,
                                              })
                                            : (0, l.jsx)(C.$, {
                                                  size: "sm",
                                                  variant: "primary",
                                                  fullWidth: !0,
                                                  text: eI,
                                                  onClick: eQ,
                                                  loading: ea,
                                              }),
                                    ],
                                }),
                            eN && !eR && ei && (0, l.jsx)(Z, { color: m.A.colors.BACKGROUND_BRAND, quest: s }),
                            eN &&
                                !eR &&
                                !ei &&
                                (0, l.jsx)(C.$, {
                                    variant: "primary",
                                    size: "sm",
                                    fullWidth: !0,
                                    text: et.intl.string(et.t.VN1Ajl),
                                    onClick: eh,
                                }),
                            eR &&
                                (0, l.jsx)(C.$, {
                                    variant: "primary",
                                    size: "sm",
                                    fullWidth: !0,
                                    text: et.intl.string(et.t.cfY4PE),
                                    onClick: ep,
                                }),
                        ],
                    }),
                ],
            }),
        ],
    });
}
function ef(e) {
    let t = n.useContext(g.vG),
        s = (0, o.bG)([U.A], () => null != U.A.questEnrollmentBlockedUntil, []),
        r = (0, o.bG)([U.A], () => U.A.quests),
        u = (0, F.oH)(Array.from(r.values())),
        i = n.useMemo(() => (0, z.$e)(r, eA.Ls), [r]),
        a = (0, o.bG)([h.A], () => h.A.getParticipants(e.channelId), [e.channelId]),
        c = (0, o.bG)(
            [N.A],
            () =>
                null != e.previewQuest
                    ? e.previewQuest
                    : (function (e, t, s) {
                          for (let l of e) {
                              if (l.type === eT.lp.STREAM) {
                                  let e = (0, I.nr)(l.stream, s) ?? null,
                                      n = (0, P.nq)(t, e);
                                  if (null != n && n.userStatus?.claimedAt == null) return n;
                              }
                              for (let l of e)
                                  if (!(0, eT.PJ)(l))
                                      for (let e of s.getActivities(l.user.id)) {
                                          let s = (0, P.nq)(t, e);
                                          if (null != s && s.userStatus?.claimedAt == null) return s;
                                      }
                          }
                          return null;
                      })(a, i, N.A),
            [a, i, u, e.previewQuest],
        ),
        d = c?.id ?? null;
    n.useEffect(() => {
        null == e.previewQuest && null != d && (0, j.yO)([d], b.uF.QUEST_LIVE_STREAM, "QuestChannelCallHeader");
    }, [d, e.previewQuest]);
    let E = (0, o.bG)(
            [U.A],
            () => {
                let e = U.A.earnedQuestForPlacement.get(b.uF.QUEST_LIVE_STREAM);
                if (null == e || null == d) return null;
                let t = e.earnedDecisionByQuestId.get(d);
                return (0, O.Oh)(t) && t.shouldDeliver ? U.A.getQuest(d) : null;
            },
            [d],
        ),
        [A, S] = n.useState(null);
    n.useEffect(() => {
        null != E ? S(E) : null === d && S(null);
    }, [E, d]);
    let T = E ?? (null !== d ? A : null),
        C = e.previewQuest ?? T,
        m = em({ quest: C, channelId: e.channelId, previewQuest: e.previewQuest });
    return null == C || s
        ? null
        : (0, l.jsx)(H.R, {
              questOrQuests: C,
              overrideVisibility: !t && m,
              questContent: b.uF.QUEST_LIVE_STREAM,
              sourceQuestContent: b.uF.QUEST_LIVE_STREAM,
              children: () => (0, l.jsx)(e_, { ...e, quest: C }),
          });
}
let ex = function (e) {
    let t = (0, o.bG)([R.default], () => R.default.getCurrentUser()),
        s = (0, o.bG)([h.A], () => (t?.id == null ? null : h.A.getParticipant(e.channelId, t.id)) != null, [
            e.channelId,
            t,
        ]),
        n = (0, o.bG)([U.A], () => U.A.getQuestPreviewOverride(b.uF.QUEST_LIVE_STREAM), []);
    if (null == e.previewQuest && !s) return null;
    let r = e.previewQuest ?? n;
    return (0, l.jsx)(ef, { ...e, previewQuest: r });
};

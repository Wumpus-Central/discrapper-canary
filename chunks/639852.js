n.d(t, { default: () => K });
var s = n(477900),
    r = n(582128),
    i = n(323889),
    a = n(855986),
    o = n(404938),
    d = n(862482),
    l = n(834730),
    u = n(534514),
    c = n(192308),
    C = n(416052),
    m = n(475743),
    A = n(765548),
    p = n(157695),
    R = n(438457),
    E = n(144779),
    h = n(165508),
    x = n(46054),
    f = n(351906),
    I = n(287809),
    g = n(957565),
    v = n(240248),
    w = n(122760),
    j = n(506988),
    y = n(870273),
    N = n(859799),
    _ = n(975807),
    q = n(153229),
    D = n(590202),
    L = n(971649),
    k = n(417404),
    S = n(227168),
    T = n(646764),
    b = n(280249),
    O = n(670092),
    Q = n(577090),
    M = n(792996),
    F = n(50026);
function U(e) {
    let { rewardCode: t, questContent: n, questId: r, sourceQuestContent: o, className: l, inputClassName: u } = e,
        c = (0, a.bG)([f.A], () => f.A.hidePersonalInformation),
        m = (0, L.wW)();
    return null == t
        ? null
        : (0, s.jsx)(C.A, {
              className: l,
              inputClassName: u,
              value: c ? M.intl.string(M.t["0n2u0k"]) : t.code,
              buttonColor: d.XD.PRIMARY,
              onCopy: () => {
                  (c && (0, g.C)(t.code),
                      (0, R.r)({
                          type: E.F.CLICK_INTERNAL,
                          adCreativeType: i.p.QUEST,
                          adCreativeId: r,
                          questContentCTA: D.Cy.COPY_REWARD_CODE,
                          surfaceId: n,
                          sourceQuestContent: o,
                          impressionId: m(),
                      }));
              },
          });
}
function W(e) {
    let {
            quest: t,
            questContent: n,
            sourceQuestContent: a,
            rewardCode: d,
            onClose: u,
            transitionState: c,
            impressionRef: C,
        } = e,
        m = (0, y.XR)({ quest: t, rewardCode: d }) ?? "",
        A = r.useMemo(() => {
            let e = (0, k.cg)({ quest: t, idx: 0 })?.redemptionLink;
            if ((0, v.uJ)(e)) return null;
            let n = d?.code;
            return (0, v.uJ)(n) ? e : e.replace(Q.mg, encodeURIComponent(n));
        }, [t, d?.code]),
        p = (function (e) {
            let { quest: t, redemptionLink: n, questContent: s, questContentPosition: a, sourceQuestContent: o } = e,
                d = (0, L.wW)();
            return r.useCallback(() => {
                null != n &&
                    ((0, R.r)({
                        type: E.F.CLICK_INTERNAL,
                        adCreativeType: i.p.QUEST,
                        adCreativeId: t.id,
                        questContentCTA: D.Cy.REDEEM_REWARD,
                        surfaceId: s,
                        sourceQuestContent: o,
                        impressionId: d(),
                        questContentPosition: a,
                    }),
                    (0, R.r)({
                        type: E.F.CLICK_INTERNAL,
                        adCreativeType: i.p.QUEST,
                        adCreativeId: t.id,
                        questContentCTA: D.Cy.VISIT_REDEMPTION_LINK,
                        surfaceId: s,
                        sourceQuestContent: o,
                        impressionId: d(),
                        questContentPosition: a,
                    }),
                    (0, _.A)(n));
            }, [t.id, s, a, o, d, n]);
        })({ quest: t, questContent: n, redemptionLink: A, sourceQuestContent: a });
    return (0, s.jsx)("div", {
        ref: C,
        children: (0, s.jsx)(o.a, {
            size: "md",
            title: M.intl.string(M.t.NkZ7OU),
            actions: [
                null != A
                    ? { variant: "primary", text: M.intl.string(M.t["+zx47d"]), onClick: p }
                    : { variant: "primary", text: M.intl.string(M.t["/g10LC"]), onClick: u },
            ],
            preview: (0, s.jsxs)(s.Fragment, {
                children: [
                    (0, s.jsx)(l.E, {
                        variant: "body-sm/medium",
                        color: "interactive-text-default",
                        className: F.V6,
                        children: M.intl.string(M.t.srzsU2),
                    }),
                    (0, s.jsx)(U, { rewardCode: d, questContent: n, questId: t.id, sourceQuestContent: a }),
                ],
            }),
            onClose: u,
            transitionState: c,
            children: (0, s.jsx)(l.E, {
                variant: "body-sm/medium",
                color: "text-default",
                className: F.tG,
                children: x.A.parse(m, !1, { allowLinks: !0 }),
            }),
        }),
    });
}
function P(e) {
    let { quest: t, questContent: n, rewardCode: r, sourceQuestContent: i, onClaimInstructions: a } = e;
    return (0, s.jsxs)("div", {
        className: F.hQ,
        children: [
            (0, s.jsx)("div", {
                className: F.tE,
                children: (0, s.jsx)(T.A, {
                    className: F.Ag,
                    quest: t,
                    location: Q.rE.REWARD_CODE_MODAL,
                    questContent: n,
                    sourceQuestContent: i,
                }),
            }),
            (0, s.jsxs)("div", {
                className: F.dD,
                children: [
                    (0, s.jsx)(u.D, {
                        variant: "heading-xl/semibold",
                        color: "text-strong",
                        className: F.R_,
                        children: M.intl.string(M.t["5j/Zym"]),
                    }),
                    (0, s.jsx)(l.E, {
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        children: M.intl.format(M.t["ESmp2+"], { onClaimInstructions: a }),
                    }),
                ],
            }),
            (0, s.jsx)(U, {
                className: F.DA,
                rewardCode: r,
                questContent: n,
                questId: t.id,
                sourceQuestContent: i,
                inputClassName: F.Uy,
            }),
        ],
    });
}
function K(e) {
    let t,
        n,
        i,
        o,
        {
            initialQuest: d,
            location: l = j.uF.REWARD_MODAL,
            questSeriesHero: u,
            onClose: C,
            transitionState: R,
            sourceQuestContent: E,
        } = e,
        x = (0, N.Kf)(d, u),
        f = j.uF.REWARD_MODAL,
        g = (0, a.bG)([I.default], () => I.default.getCurrentUser()),
        {
            rewardCode: v,
            isFetchingRewardCode: y,
            isClaimingQuestReward: _,
        } = (0, a.cf)([w.A], () => ({
            rewardCode: w.A.getRewardCode(x.id),
            isFetchingRewardCode: w.A.isFetchingRewardCode(x.id),
            isClaimingQuestReward: w.A.isClaimingReward(x.id),
        })),
        D = (0, a.bG)([p.A], () => null != u && p.A.isClaimingQuestSeriesReward(u.id)),
        L = _ || D,
        { hasError: T, setHasError: M } = (function (e) {
            let {
                    isClaimingReward: t,
                    isFetchingRewardCode: n,
                    questContent: s,
                    quest: i,
                    rewardCode: a,
                    preview: o,
                    questSeriesHero: d,
                } = e,
                [l, u] = r.useState(!1),
                [c, C] = r.useState(!1),
                m = r.useCallback(
                    async (e, t, n) => {
                        try {
                            (C(!0), await (0, q.UA)(e, t, n, d), u(!1), C(!1));
                        } catch (e) {
                            (u(!0), C(!1));
                        }
                    },
                    [d],
                ),
                A = r.useCallback((e) => {
                    try {
                        (0, q.jh)(e);
                    } catch (e) {
                        u(!0);
                    }
                }, []);
            return (
                r.useEffect(() => {
                    !0 === o ||
                        null != a ||
                        l ||
                        t ||
                        c ||
                        n ||
                        (u(!1),
                        i.userStatus?.claimedAt == null
                            ? m(i.id, j.pY.CROSS_PLATFORM, s)
                            : i.userStatus?.claimedAt != null && A(i.id));
                }, [m, A, l, t, c, n, s, i, a, o]),
                { claimCode: m, fetchCode: A, hasError: l, setHasError: u }
            );
        })({
            isClaimingReward: L,
            isFetchingRewardCode: y,
            quest: x,
            questContent: l,
            rewardCode: v,
            questSeriesHero: u,
        });
    ((t = (0, A.A)(() => {
        M(!0);
    })),
        (n = h.default.useIsCaptchaModalOpen()),
        (i = (0, m.Ay)(n)),
        (o = !!(!n && i)),
        r.useEffect(() => {
            o && t();
        }, [o, t]));
    let F = null == v && (y || L),
        U = T && !L && !y;
    return (0, s.jsx)(O.A, {
        questSeriesHero: u,
        onClose: C,
        transitionState: R,
        quest: x,
        sourceQuestContent: E,
        location: Q.rE.REWARD_CODE_MODAL,
        isRewardContentLoading: F,
        rewardContentHasError: U,
        rewardContent: U
            ? null
            : (0, s.jsx)(b.A, {
                  rewardName: (0, k.mq)(x.config, g),
                  children: (0, s.jsx)(P, {
                      quest: x,
                      questContent: f,
                      rewardCode: v,
                      sourceQuestContent: E,
                      onClaimInstructions: () => {
                          (0, c.mM)(
                              () =>
                                  Promise.resolve((e) =>
                                      (0, s.jsx)(S.R, {
                                          questOrQuests: x,
                                          questContent: f,
                                          sourceQuestContent: E,
                                          children: (t) =>
                                              (0, s.jsx)(W, {
                                                  ...e,
                                                  impressionRef: t,
                                                  quest: x,
                                                  questContent: f,
                                                  sourceQuestContent: E,
                                                  rewardCode: v,
                                              }),
                                      }),
                                  ),
                              { stackingBehavior: "replace" },
                          );
                      },
                  }),
              }),
    });
}

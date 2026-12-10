i.d(t, { default: () => ea });
var n = i(477900),
    s = i(582128),
    l = i(506988),
    a = i(859799),
    r = i(404938),
    o = i(935462),
    c = i(834730),
    d = i(289873),
    u = i(227168),
    C = i(323889),
    m = i(43990),
    h = i(366010),
    E = i(534514),
    x = i(736653),
    N = i(870273),
    g = i(760914),
    v = i(971649),
    I = i(557637),
    T = i(918338),
    _ = i(491145),
    A = i(818348),
    j = i(792996),
    p = i(733908);
function f(e) {
    let { quest: t } = e,
        i = (0, x.Ay)(),
        s = (0, h.M)(i) ? A.NJ.DARK : A.NJ.LIGHT,
        l = (0, g.tW)(t, g.fY.LOGO_TYPE, s);
    return (0, n.jsxs)(n.Fragment, {
        children: [
            (0, n.jsx)(I._M, {
                id: "SplitQuestModal_hero",
                children: (e) =>
                    (0, n.jsx)(T.A, {
                        quest: t,
                        imageSize: (0, T.k)(),
                        variant: "modalPanel",
                        isInteracting: !0,
                        assetRef: e,
                    }),
            }),
            (0, n.jsx)("div", {
                className: p.Lt,
                children: (0, n.jsx)(I._M, {
                    id: "SplitQuestModal_logotype",
                    children: (e) =>
                        (0, n.jsx)("img", {
                            ref: e,
                            className: p.a$,
                            alt: j.intl.formatToPlainString(j.t.rtm15P, { name: t.config.messages.gameTitle }),
                            src: l.url,
                        }),
                }),
            }),
        ],
    });
}
function M(e) {
    let { quest: t, title: i, subtitle: s } = e,
        l = (0, x.Ay)(),
        a = (0, h.M)(l) ? A.NJ.DARK : A.NJ.LIGHT;
    return (0, n.jsxs)("div", {
        className: p.Th,
        children: [
            (0, n.jsx)(I._M, {
                id: "SplitQuestModal_gameTile",
                children: (e) =>
                    (0, n.jsx)("img", {
                        ref: e,
                        className: p.rw,
                        alt: j.intl.formatToPlainString(j.t.rtm15P, { name: t.config.messages.gameTitle }),
                        src: (0, g.tW)(t, g.fY.GAME_TILE, a).url,
                    }),
            }),
            (0, n.jsxs)("div", {
                className: p.Ly,
                children: [
                    (0, n.jsx)(E.D, {
                        variant: "heading-sm/semibold",
                        color: "text-strong",
                        className: p.fx,
                        children: i,
                    }),
                    (0, n.jsx)(c.E, { variant: "body-sm/medium", color: "text-subtle", children: s }),
                ],
            }),
        ],
    });
}
function y(e) {
    let { quest: t, questContent: i, sourceQuestContent: s, location: l, preCtaClick: a } = e,
        r = (0, v.wW)(),
        o = (0, v.go)(),
        c = (0, N.Jf)({ quest: t, questContent: i, getImpressionId: r, preCtaClick: a, sourceQuestContent: s }),
        d = (0, _.A)(t, { impressionId: o, sourceQuestContent: s }, a) ?? c;
    return (0, n.jsxs)("div", {
        className: p.kL,
        children: [
            (0, n.jsxs)(I.y5, {
                source: l,
                adCreativeId: t.id,
                adCreativeType: C.p.QUEST,
                isPreview: t.preview,
                children: [
                    (0, n.jsx)(f, { quest: t }),
                    (0, n.jsx)(M, { quest: t, title: d.title, subtitle: d.subtitle }),
                ],
            }),
            (0, n.jsx)("div", {
                className: p.z1,
                children: (0, n.jsx)(m.$, {
                    fullWidth: !0,
                    variant: d.ctaVariant,
                    size: "md",
                    text: d.ctaText,
                    onClick: d.onClickCta,
                }),
            }),
        ],
    });
}
var L = i(815021),
    k = i(408278),
    S = i(173936),
    b = i(590202),
    q = i(814793),
    G = i(201805),
    O = i(88561);
function Q(e) {
    let { quest: t, questContent: i, sourceQuestContent: l, onClose: a } = e,
        r = (0, q.E0)(t.config),
        o = (0, G.Lk)({
            isShareable: r,
            questId: t.id,
            trackingCtx: s.useMemo(
                () => ({ content: i, ctaContent: b.Cy.COPY_QUEST_URL, sourceQuestContent: l }),
                [i, l],
            ),
        });
    return (0, n.jsxs)("div", {
        className: O.n,
        children: [
            r &&
                (0, n.jsx)(k.K, {
                    size: "sm",
                    variant: "overlay-secondary",
                    icon: S.LinkIcon,
                    "aria-label": j.intl.string(j.t.WqhZss),
                    onClick: o,
                }),
            (0, n.jsx)(L.J, { size: "sm", variant: "overlay-secondary", onClick: a }),
        ],
    });
}
var U = i(436511);
function D(e) {
    let { onClose: t, transitionState: i, title: s, description: l } = e;
    return (0, n.jsx)(r.a, {
        size: "md",
        title: s,
        actions: [{ variant: "primary", text: j.intl.string(j.t.cpT0Cq), onClick: t }],
        onClose: t,
        transitionState: i,
        children: (0, n.jsx)(c.E, { variant: "body-md/medium", color: "text-subtle", children: l }),
    });
}
function W(e) {
    let {
        quest: t,
        questContent: i,
        sourceQuestContent: s,
        ariaLabel: l,
        transitionState: a,
        onClose: r,
        leftContent: c,
        preCtaClick: C,
        isContentLoading: m,
        contentHasError: h,
        errorTitle: E,
        errorDescription: x,
        location: N,
    } = e;
    return h
        ? (0, n.jsx)(D, {
              onClose: r,
              transitionState: a,
              title: E ?? j.intl.string(j.t["9cfXek"]),
              description: x ?? j.intl.string(j.t.nYQyEg),
          })
        : (0, n.jsx)(u.R, {
              questOrQuests: t,
              questContent: i,
              sourceQuestContent: s,
              children: (e) =>
                  (0, n.jsxs)(o.EO, {
                      "data-migration-pending": !0,
                      transitionState: a,
                      size: o.rI.DYNAMIC,
                      className: U.yl,
                      "aria-label": l,
                      parentComponent: "QuestSplitModalBase",
                      children: [
                          (0, n.jsx)(Q, { quest: t, questContent: i, sourceQuestContent: s, onClose: r }),
                          m ? (0, n.jsx)(d.y, { className: U.u1, type: d.y.Type.WANDERING_CUBES }) : null,
                          (0, n.jsx)("div", {
                              ref: e,
                              className: U.BM,
                              style: { visibility: m ? "hidden" : "visible" },
                              children: (0, n.jsxs)("div", {
                                  className: U.jE,
                                  children: [
                                      (0, n.jsx)("div", { className: U._H, children: c }),
                                      (0, n.jsx)("div", {
                                          className: U.xK,
                                          children: (0, n.jsx)(y, {
                                              quest: t,
                                              questContent: i,
                                              sourceQuestContent: s,
                                              location: N,
                                              preCtaClick: C,
                                          }),
                                      }),
                                  ],
                              }),
                          }),
                      ],
                  }),
          });
}
var H = i(412703),
    P = i(928264),
    R = i(141628),
    z = i(975807),
    B = i(438457),
    w = i(144779),
    J = i(793574),
    K = i(409626),
    Y = i(692969),
    F = i(889558),
    V = i(792620),
    Z = i(691885),
    $ = i(825484),
    X = i(506425);
function ee(e) {
    let {
        heading: t,
        subtitle: i,
        methodSelect: s,
        ctaButton: l,
        secondaryCtaButton: a,
        children: r,
        footerNotice: o,
    } = e;
    return (0, n.jsxs)("div", {
        className: X.kL,
        children: [
            (0, n.jsx)(E.D, { variant: "heading-xl/semibold", color: "text-strong", className: X.DD, children: t }),
            (0, n.jsx)(c.E, { variant: "body-sm/medium", color: "text-subtle", className: X.VA, children: i }),
            null != s &&
                s.length > 0 &&
                s.map(
                    (e) =>
                        !1 !== e.visible &&
                        (0, n.jsx)(
                            "div",
                            {
                                className: X.oL,
                                children: (0, n.jsx)(Z.l, {
                                    label: e.label,
                                    hideLabel: !0,
                                    placeholder: e.placeholder,
                                    selectionMode: "single",
                                    fullWidth: !0,
                                    value: e.value ?? void 0,
                                    onSelectionChange: (t) => {
                                        e.onSelectionChange(t);
                                    },
                                    options: e.options,
                                    disabled: e.disabled,
                                }),
                            },
                            e.label,
                        ),
                ),
            r,
            null != l &&
                (0, n.jsx)("div", {
                    className: X.WJ,
                    children: (0, n.jsxs)($.e, {
                        direction: "vertical",
                        fullWidth: !0,
                        size: "md",
                        children: [
                            null != l &&
                                (0, n.jsx)(m.$, {
                                    variant: "primary",
                                    text: l.text,
                                    loading: l.loading,
                                    icon: l.icon,
                                    onClick: l.onClick,
                                }),
                            null != a &&
                                (0, n.jsx)(m.$, {
                                    variant: "secondary",
                                    text: a.text,
                                    loading: a.loading,
                                    icon: a.icon,
                                    onClick: a.onClick,
                                }),
                        ],
                    }),
                }),
            null != o && (0, n.jsx)("div", { className: X.wi, children: o }),
        ],
    });
}
var et = i(284846),
    ei = i(976019),
    en = i(577090),
    es = i(189955);
function el(e) {
    let { quest: t, sourceQuestContent: i } = e,
        { hasAlreadyLinked: a, canStartAuthorization: r, startAuthorization: o, fetched: c } = (0, et.U)(t),
        d = (0, v.wW)(),
        u = (0, V.xc)(t),
        m = (0, Y.A)({
            applicationId: u,
            location: en.rE.QUEST_INSTRUCTIONS,
            source: K.GameProfileSources.QuestInGameModal,
        }),
        [h, E] = s.useState(null),
        x = c && !a && r,
        N = x ? h : en.qh.IN_GAME,
        g = c && (null != N || a),
        I = j.intl.string(!0 === a ? j.t["2+opCy"] : j.t.dp0CUb),
        T = (function () {
            if (!0 !== a) return j.intl.string(j.t.Z1T4zl);
            let e = t.config.messages.gameTitle;
            return null != m
                ? j.intl.format(j.t.X8hBDz, { gameTitle: e, onClickGameTitle: m })
                : j.intl.format(j.t.u3mdpP, { gameTitle: e });
        })(),
        _ = {
            label: j.intl.string(j.t.okJIPY),
            placeholder: j.intl.string(j.t.okJIPY),
            options: [
                {
                    id: en.qh.IN_GAME,
                    value: en.qh.IN_GAME,
                    label: j.intl.string(j.t["4PWzD7"]),
                    leading: R.ExperimentalGameControllerLinkIcon,
                },
                { id: en.qh.WEB, value: en.qh.WEB, label: j.intl.string(j.t.CM8LUl), leading: P.BrowserLinkIcon },
            ],
            value: h,
            onSelectionChange: (e) => {
                if (e !== en.qh.IN_GAME && e !== en.qh.WEB) return void E(null);
                E(e);
                let n = e === en.qh.IN_GAME ? b.Cy.SELECT_IN_GAME_AUTH_METHOD : b.Cy.SELECT_WEB_AUTH_METHOD;
                (0, B.r)({
                    type: w.F.CLICK_INTERNAL,
                    adCreativeType: C.p.QUEST,
                    adCreativeId: t.id,
                    questContentCTA: n,
                    surfaceId: l.uF.ACHIEVEMENT_IN_GAME_MODAL,
                    sourceQuestContent: i,
                    impressionId: d(),
                });
            },
        };
    return (0, n.jsx)(ee, {
        heading: I,
        subtitle: T,
        methodSelect: x ? [_] : void 0,
        ctaButton: (function () {
            if (!c || !0 === a || null == N) return;
            if (N === en.qh.WEB)
                return {
                    text: j.intl.string(j.t.T0zC77),
                    onClick: () => {
                        ((0, B.r)({
                            type: w.F.CLICK_INTERNAL,
                            adCreativeType: C.p.QUEST,
                            adCreativeId: t.id,
                            questContentCTA: b.Cy.START_WEB_AUTHORIZATION,
                            surfaceId: l.uF.ACHIEVEMENT_IN_GAME_MODAL,
                            sourceQuestContent: i,
                            impressionId: d(),
                        }),
                            o({ analyticsLocations: [J.A.QUEST_IN_GAME_MODAL_CONNECT] }));
                    },
                };
            let e = t.config.taskConfigV2.tasks[H.n.ACHIEVEMENT_IN_GAME];
            if (null == e) return;
            let n = e.accountLinkInstructions;
            return {
                text: j.intl.string(j.t.KgYvrZ),
                onClick: () =>
                    (0, F.h)({
                        href: n,
                        onConfirm: () => {
                            ((0, B.r)({
                                type: w.F.CLICK_INTERNAL,
                                adCreativeType: C.p.QUEST,
                                adCreativeId: t.id,
                                questContentCTA: b.Cy.OPEN_ACCOUNT_LINK_INSTRUCTIONS,
                                surfaceId: l.uF.ACHIEVEMENT_IN_GAME_MODAL,
                                sourceQuestContent: i,
                                impressionId: d(),
                            }),
                                (0, z.A)(n));
                        },
                    }),
            };
        })(),
        children:
            !0 === g &&
            (0, n.jsx)("div", {
                className: es.X,
                children: (0, n.jsx)(ei.A, {
                    quest: t,
                    hasAlreadyLinked: a,
                    onClickGameTitle: m,
                    selectedAuthMethod: N,
                }),
            }),
    });
}
let ea = function (e) {
    let { initialQuest: t, sourceQuestContent: i, transitionState: s, onClose: r } = e,
        o = (0, a.C5)(t.id) ?? t;
    return (0, n.jsx)(W, {
        quest: o,
        questContent: l.uF.ACHIEVEMENT_IN_GAME_MODAL,
        sourceQuestContent: i,
        ariaLabel: j.intl.string(j.t.dp0CUb),
        transitionState: s,
        onClose: r,
        isContentLoading: !1,
        contentHasError: !1,
        leftContent: (0, n.jsx)(el, { quest: o, sourceQuestContent: i }),
        location: en.rE.INGAME_CONNECTION_MODAL,
    });
};

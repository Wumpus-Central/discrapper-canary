n.d(t, { Ay: () => e1, sT: () => eZ });
var s = n(477900),
    i = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(855986),
    o = n(122760),
    u = n(506988),
    c = n(859799),
    d = n(227168),
    x = n(321503);
(n(134528), n(947204));
var m = n(156150),
    E = n(462887),
    h = n(717421),
    C = n(695366),
    f = n(885574),
    g = n(646514),
    A = n(834730),
    v = n(123292),
    j = n(331322),
    I = n(805251),
    N = n(866665),
    S = n(939249),
    p = n(782134),
    O = n(365199),
    y = n(820081),
    T = n(765671),
    q = n(736653),
    w = n(152578),
    L = n(178540),
    D = n(561844),
    Q = n(590202),
    _ = n(977416),
    b = n(792620),
    R = n(988436),
    U = n(918338),
    P = n(270045),
    M = n(201805),
    k = n(57718),
    H = n(398025),
    F = n(321538),
    K = n(516226),
    z = n(541769);
function G(e) {
    let { width: t, height: n, showPlaceholder: i, children: l, className: a } = e;
    return i ? (0, s.jsx)("div", { className: r()(z.s, a), style: { width: t, height: n } }) : l;
}
var B = n(947079),
    V = n(742070),
    X = n(662940),
    W = n(535618),
    $ = n(419367),
    Y = n(652215),
    J = n(792996),
    Z = n(322335);
function ee(e) {
    let { quest: t, warningHints: n, isDarkTheme: l, sourceQuestContent: r } = e,
        { shorterHeight: a } = i.useContext(B.f),
        o = !l && !a,
        u = (0, L.O)((e) => e.getErrorHints(t.id)),
        { ref: d, height: x = 0 } = (0, T.Ay)([u]),
        E = t.userStatus?.completedAt != null,
        j = (0, c.Vn)(t),
        { type: I, hints: N } = i.useMemo(
            () =>
                E || j
                    ? { type: 2, hints: [] }
                    : u.length > 0
                      ? { type: 0, hints: u.map((e) => e.message) }
                      : n.length > 0
                        ? { type: 1, hints: n }
                        : { type: 2, hints: [] },
            [u, E, j, n],
        ),
        S = 2 !== I,
        p = (0, h.z)({ opacity: +!!S, height: S ? x : 0, config: $.N }),
        O = 0 === I ? C.CircleErrorIcon : f.CircleInformationIcon,
        y = a ? g.A.colors.ICON_FEEDBACK_CRITICAL : g.A.unsafe_rawColors.RED_345.css,
        q = 0 === I ? y : o ? g.A.colors.WHITE : g.A.colors.TEXT_DEFAULT;
    return (0, s.jsx)(m.animated.div, {
        className: Z.EV,
        style: { height: p.height, opacity: (0, H.a)(p.opacity) },
        children: (0, s.jsxs)("div", {
            ref: d,
            className: Z.XZ,
            children: [
                (0, s.jsxs)("div", {
                    className: Z.M5,
                    children: [
                        (0, s.jsx)(O, { size: "xs", color: q }),
                        (0, s.jsx)(A.E, {
                            variant: "body-xs/medium",
                            color: o ? "text-overlay-light" : "text-muted",
                            children: N.at(0),
                        }),
                    ],
                }),
                0 === I &&
                    (0, s.jsx)(v.Q, {
                        text: J.intl.string(J.t["yKJi+/"]),
                        onClick: () => (0, R.i)({ quest: t, sourceQuestContent: r }),
                        variant: a ? "primary" : "always-white",
                        textVariant: "body-sm/semibold",
                    }),
            ],
        }),
    });
}
function et(e) {
    let {
            quest: t,
            isHovering: n,
            isInFeaturedSection: l,
            warningHints: a,
            isVisibleInViewport: o,
            onCtxMenuClose: d,
            onCtxMenuOpen: x,
            onCtxMenuSelect: m,
            sourceQuestContent: h,
        } = e,
        { shorterHeight: C } = i.useContext(B.f),
        f = (0, b.IO)(t),
        v = (0, q.Ay)(),
        T = (0, E.M)(v) ? Y.NJ8.DARK : Y.NJ8.LIGHT,
        L = T === Y.NJ8.DARK,
        R = (0, c.LS)(t),
        H = t.userStatus?.claimedAt != null,
        z = (0, c.S5)(t.config.expiresAt, { month: "numeric", day: "numeric" }),
        $ = t.userStatus?.enrolledAt != null,
        et = t.userStatus?.completedAt != null,
        { onAssetLoadComplete: en } = i.useContext(K.M),
        es = L || C ? "text-muted" : "text-overlay-light",
        ei = (0, c.Hv)() && !et,
        el = i.useCallback(() => {
            if (f) {
                if (ei) {
                    ((0, D.Y5)({
                        questId: t.id,
                        questContent: u.uF.QUEST_HOME_DESKTOP,
                        questContentCTA: Q.Cy.QUEST_ACCESS_SUSPENDED,
                        sourceQuestContent: h,
                    }),
                        (0, F.FS)());
                    return;
                }
                (0, F.d5)({
                    quest: t,
                    questContent: u.uF.QUEST_HOME_DESKTOP,
                    sourceQuestContent: h,
                    sourceQuestContentCTA: Q.Cy.QUEST_HOME_TILE_HEADER_WATCH_VIDEO,
                });
            }
        }, [f, t, h, ei]),
        er = (0, M.UX)(t.id),
        ea = !0 === l || er,
        eo = i.useRef(null),
        { showGameLogo: eu, badge: ec } = i.useContext(B.f),
        ed = (0, W.A)(t, ec.countdown),
        ex = ec.countdown && null != ed,
        em = ex ? ed : ec.new && !et && !R && !$ && (0, X.Bq)(t.config) ? J.intl.string(J.t.X6ziWN) : null;
    return (0, s.jsxs)("div", {
        className: r()(Z.kL, { [Z.A8]: C }),
        children: [
            (0, s.jsx)("div", {
                className: Z.IC,
                children: (0, s.jsx)(U.A, {
                    quest: t,
                    isInteracting: n,
                    hideAssets: !o,
                    imageSize: { width: 1320, height: 370 },
                    variant: "banner",
                }),
            }),
            (0, s.jsx)("div", { className: Z.Lw }),
            (0, s.jsxs)("div", {
                className: Z.nX,
                children: [
                    (0, s.jsxs)("div", {
                        className: Z.PG,
                        children: [
                            (0, s.jsxs)("div", {
                                className: Z.mY,
                                children: [
                                    (ea || t.preview || ec.new || ec.countdown || ec.duration) &&
                                        (0, s.jsxs)(j.B, {
                                            className: Z.Bv,
                                            direction: "horizontal",
                                            fullWidth: !1,
                                            gap: 8,
                                            children: [
                                                ea &&
                                                    !(0, _.Ic)(t) &&
                                                    (0, s.jsx)(I.E, {
                                                        type: { text: J.intl.string(J.t.Jt6u7B) },
                                                        variant: "expressive",
                                                    }),
                                                t.preview &&
                                                    (0, s.jsx)(I.E, {
                                                        type: { text: J.intl.string(J.t.SKNnqq) },
                                                        variant: "primary",
                                                    }),
                                                (null != em || ec.duration) &&
                                                    (0, s.jsx)(V.Q, {
                                                        quest: t,
                                                        content: { leadingText: em, showTask: ec.duration },
                                                    }),
                                            ],
                                        }),
                                    f &&
                                        (0, s.jsx)(N.m, {
                                            text: et
                                                ? J.intl.string(J.t.YsCuyF)
                                                : $
                                                  ? J.intl.string(J.t["74KqrR"])
                                                  : (0, _.Ic)(t)
                                                    ? J.intl.string(J.t.I6JG46)
                                                    : J.intl.string(J.t.umdNin),
                                            asContainer: !0,
                                            tag: "span",
                                            children: (0, s.jsx)(S.D, {
                                                className: Z.iI,
                                                "aria-label": J.intl.string(J.t.RscU7I),
                                                onClick: el,
                                                children: (0, s.jsx)(p.PlayIcon, {
                                                    color: "currentColor",
                                                    className: Z.A9,
                                                }),
                                            }),
                                        }),
                                    (0, s.jsx)(P.C, {
                                        onOpen: x,
                                        onClose: d,
                                        onSelect: m,
                                        questContent: u.uF.QUEST_HOME_DESKTOP,
                                        quest: t,
                                        hideLearnMore: !0,
                                        shouldShowDisclosure: !0,
                                        showShareLink: !0,
                                        sourceQuestContent: h,
                                        returnRef: eo,
                                        children: (e) =>
                                            (0, s.jsx)(S.D, {
                                                ...e,
                                                innerRef: eo,
                                                className: Z.iI,
                                                "aria-label": J.intl.string(J.t.DEoVWZ),
                                                children: (0, s.jsx)(O.MoreHorizontalIcon, {
                                                    size: "md",
                                                    color: "currentColor",
                                                    className: Z.A9,
                                                }),
                                            }),
                                    }),
                                ],
                            }),
                            (0, s.jsx)(G, {
                                showPlaceholder: !o,
                                width: 100,
                                height: 30,
                                className: r()(Z.Iu, { [Z.OM]: !eu }),
                                children: (0, s.jsx)(k.Ay, {
                                    className: r()(Z.Iu, { [Z.OM]: !eu }),
                                    logotypeClassName: Z.ND,
                                    quest: t,
                                    theme: C ? T : Y.NJ8.DARK,
                                    separatorSpacing: k.C8.MEDIUM,
                                    withGameTile: !1,
                                    onLoadComplete: en,
                                }),
                            }),
                            (0, s.jsxs)("div", {
                                className: Z.E_,
                                children: [
                                    (0, s.jsxs)("div", {
                                        className: Z.O,
                                        children: [
                                            (0, s.jsx)(A.E, {
                                                tag: "span",
                                                className: Z.vT,
                                                variant: "body-sm/medium",
                                                color: es,
                                                children: J.intl.string(J.t.VAbKhK),
                                            }),
                                            (0, s.jsx)(w.A, {
                                                className: Z.w$,
                                                size: 16,
                                                color: g.A.unsafe_rawColors.GREEN_360.css,
                                                "aria-label": J.intl.string(J.t.OfMjx9),
                                                allowFullSizedIcon: !0,
                                                children: (0, s.jsx)(y.CheckmarkSmallBoldIcon, {
                                                    color: g.A.unsafe_rawColors.WHITE.css,
                                                    size: "custom",
                                                    width: 13,
                                                    height: 13,
                                                }),
                                            }),
                                            (0, s.jsx)(A.E, {
                                                className: Z.eA,
                                                tag: "span",
                                                variant: "body-sm/medium",
                                                color: C ? "text-strong" : "text-overlay-light",
                                                children:
                                                    t.config.cosponsorMetadata?.name ?? t.config.messages.gamePublisher,
                                            }),
                                        ],
                                    }),
                                    R || H || ex
                                        ? null
                                        : (0, s.jsx)(A.E, {
                                              className: Z.xK,
                                              variant: "body-sm/medium",
                                              color: es,
                                              children: J.intl.format(J.t["7D8r4F"], { expiryDate: z }),
                                          }),
                                ],
                            }),
                        ],
                    }),
                    (0, s.jsx)(ee, { quest: t, warningHints: a, isDarkTheme: L, sourceQuestContent: h }),
                ],
            }),
        ],
    });
}
var en = n(604121),
    es = n(534514),
    ei = n(770178),
    el = n(775602),
    er = n(409626),
    ea = n(106799),
    eo = n(287809),
    eu = n(914313),
    ec = n(870273),
    ed = n(646917),
    ex = n(576761),
    em = n(417404),
    eE = n(117634),
    eh = n(453384),
    eC = n(442734),
    ef = n(646764),
    eg = n(843282),
    eA = n(31300),
    ev = n(687966),
    ej = n(825484),
    eI = n(43990),
    eN = n(414499),
    eS = n(408278),
    ep = n(743368),
    eO = n(971649),
    ey = n(651892),
    eT = n(574112),
    eq = n(814793),
    ew = n(452411),
    eL = n(79545),
    eD = n(577090),
    eQ = n(336779);
let e_ = [
    {
        value: eD.fO.DESKTOP,
        get label() {
            return J.intl.string(J.t["QXc01+"]);
        },
    },
    {
        value: eD.fO.CONSOLE,
        get label() {
            return J.intl.string(J.t["8lAfuB"]);
        },
    },
];
function eb(e) {
    let t,
        n,
        { value: i } = e;
    switch (i) {
        case eD.fO.DESKTOP:
            ((n = (0, s.jsx)(eA.ScreenIcon, {})), (t = J.intl.string(J.t["QXc01+"])));
            break;
        case eD.fO.CONSOLE:
            ((n = (0, s.jsx)(ev.GameControllerIcon, {})), (t = J.intl.string(J.t["8lAfuB"])));
            break;
        default:
            return null;
    }
    return (0, s.jsxs)("div", { className: eQ.FL, children: [n, t] });
}
function eR(e) {
    let t, n;
    if (0 === e.length) return null;
    switch (e[0].value) {
        case eD.fO.DESKTOP:
            ((n = (0, s.jsx)(eA.ScreenIcon, {})), (t = J.intl.string(J.t.g6Dr44)));
            break;
        case eD.fO.CONSOLE:
            ((n = (0, s.jsx)(ev.GameControllerIcon, {})), (t = J.intl.string(J.t.iyNbj5)));
            break;
        default:
            return null;
    }
    return (0, s.jsxs)("span", { className: eQ.FL, children: [n, t] });
}
function eU(e) {
    let {
            quest: t,
            analyticsCtxQuestContent: n,
            analyticsCtxSourceQuestContent: i,
            analyticsCtxQuestContentPosition: l,
            analyticsCtxQuestContentRowIndex: r,
        } = e,
        { launchInGameActivity: a } = (0, c.zW)(t),
        o = (0, ec.NA)({ quest: t, shortText: !0 });
    return (0, s.jsx)("div", {
        className: eQ.qz,
        children: (0, s.jsxs)(ej.e, {
            direction: "horizontal",
            fullWidth: !0,
            wrap: !1,
            children: [
                (0, s.jsx)(eI.$, {
                    variant: "secondary",
                    icon: t.config.features.includes(eD.Li.CLOUD_GAMING_ACTIVITY)
                        ? eN.CloudIcon
                        : ev.GameControllerIcon,
                    text: o,
                    onClick: a,
                }),
                (0, s.jsx)(ew.A, {
                    quest: t,
                    surface: eL.V3.QUEST_HOME_TILE_FOOTER,
                    analyticsCtxQuestContent: n,
                    analyticsCtxSourceQuestContent: i,
                    analyticsCtxQuestContentPosition: l,
                    analyticsCtxQuestContentRowIndex: r,
                }),
            ],
        }),
    });
}
function eP(e) {
    let { quest: t, content: n, sourceQuestContent: l, fullWidth: r } = e,
        { externalLinkCta: a, handleOpenExternalLink: o } = (function (e) {
            let { quest: t, content: n, sourceQuestContent: s } = e,
                l = (0, eO.wW)();
            return {
                externalLinkCta: (0, ey.wr)(t),
                handleOpenExternalLink: i.useCallback(() => {
                    (0, eT.pu)(t, {
                        content: n,
                        ctaContent: Q.Cy.OPEN_GAME_LINK,
                        impressionId: l(),
                        sourceQuestContent: s,
                    });
                }, [t, n, s, l]),
            };
        })({ quest: t, content: n, sourceQuestContent: l }),
        { iconOnlyCTA: u } = i.useContext(B.f);
    return u && !r
        ? (0, s.jsx)(N.m, {
              text: a,
              ariaHidden: !0,
              children: (0, s.jsx)(eS.K, {
                  variant: "secondary",
                  icon: ep.LinkExternalMediumIcon,
                  "aria-label": a,
                  onClick: o,
              }),
          })
        : (0, s.jsx)(eI.$, { variant: "secondary", text: a, onClick: o, fullWidth: r });
}
function eM(e) {
    let { quest: t, content: n, sourceQuestContent: i } = e;
    return (0, s.jsx)("div", {
        className: eQ.qz,
        children: (0, s.jsx)(eP, { quest: t, content: n, sourceQuestContent: i, fullWidth: !0 }),
    });
}
function ek(e) {
    let {
            quest: t,
            ctaQuestState: n,
            analyticsCtxQuestContent: i,
            analyticsCtxSourceQuestContent: l,
            analyticsCtxQuestContentPosition: r,
            analyticsCtxQuestContentRowIndex: a,
        } = e,
        o = (function (e, t) {
            switch (e) {
                case eL.UA.EXPIRED_CLAIMABLE:
                case eL.UA.EXPIRED:
                case eL.UA.EXPIRED_CLAIMED:
                    return !0;
                case eL.UA.CLAIMED:
                case eL.UA.COMPLETED:
                    return (0, b.vv)(t) || (0, eq.vA)(t);
                case eL.UA.INCOMPLETE:
                case eL.UA.ENROLLED:
                    return (0, b.vv)(t) || (0, eq.vA)(t) || (0, b.I6)(t);
                case eL.UA.UNENROLLED:
                    return !0;
                default:
                    return !1;
            }
        })(n, t);
    return (0, s.jsx)("div", {
        className: eQ.qz,
        children: (0, s.jsxs)(ej.e, {
            direction: "horizontal",
            fullWidth: !0,
            wrap: !1,
            children: [
                o && (0, s.jsx)(eP, { quest: t, content: i, sourceQuestContent: l }),
                (0, s.jsx)(ew.A, {
                    quest: t,
                    surface: eL.V3.QUEST_HOME_TILE_FOOTER,
                    analyticsCtxQuestContent: i,
                    analyticsCtxSourceQuestContent: l,
                    analyticsCtxQuestContentPosition: r,
                    analyticsCtxQuestContentRowIndex: a,
                }),
            ],
        }),
    });
}
function eH(e) {
    let { quest: t, analyticsCtxQuestContent: n, analyticsCtxSourceQuestContent: i } = e;
    return (0, s.jsx)("div", {
        className: eQ.qz,
        children: (0, s.jsxs)(ej.e, {
            direction: "horizontal",
            fullWidth: !0,
            wrap: !1,
            children: [
                (0, s.jsx)(eI.$, { variant: "secondary", disabled: !0, text: J.intl.string(J.t["8LKchl"]) }),
                (0, s.jsx)(eI.$, {
                    variant: "primary",
                    onClick: () => (0, F.m6)(t, n, i),
                    text: J.intl.string(J.t.vY9GgG),
                }),
            ],
        }),
    });
}
function eF(e) {
    let {
            quest: t,
            analyticsCtxQuestContent: n,
            analyticsCtxSourceQuestContent: l,
            analyticsCtxQuestContentPosition: r,
            analyticsCtxQuestContentRowIndex: a,
        } = e,
        o = (0, c.fc)(t),
        d = (0, L.O)((e) => e.clearErrorHints),
        [x, m, E] = (0, c.Qo)(t, o),
        h = i.useCallback(
            (e) => {
                (E(e), e === eD.fO.DESKTOP && d(t.id));
            },
            [E, d, t.id],
        );
    return x === u.X0.SELECT
        ? (0, s.jsx)(eg.Pw, {
              className: eQ.dd,
              isSelected: () => !1,
              options: e_,
              placeholder: J.intl.string(J.t.drVw4T),
              renderOptionLabel: eb,
              renderOptionValue: eR,
              select: h,
              serialize: (e) => {
                  switch (e) {
                      case eD.fO.DESKTOP:
                          return J.intl.string(J.t["QXc01+"]);
                      case eD.fO.CONSOLE:
                          return J.intl.string(J.t["8lAfuB"]);
                      default:
                          return J.intl.string(J.t.WLDKSb);
                  }
              },
              size: "sm",
              "data-migration-pending": !0,
          })
        : m.length > 1
          ? (0, s.jsxs)(s.Fragment, {
                children: [
                    (0, s.jsx)("div", {
                        className: eQ.qz,
                        children: (0, s.jsx)(ew.A, {
                            quest: t,
                            surface: eL.V3.QUEST_HOME_TILE_FOOTER,
                            analyticsCtxQuestContent: n,
                            analyticsCtxSourceQuestContent: l,
                            analyticsCtxQuestContentPosition: r,
                            analyticsCtxQuestContentRowIndex: a,
                        }),
                    }),
                    (0, s.jsx)("div", {
                        className: eQ.qz,
                        children: (0, s.jsx)(eg.Pw, {
                            className: eQ.xZ,
                            isSelected: (e) => {
                                switch (x) {
                                    case u.X0.DESKTOP:
                                        return e === eD.fO.DESKTOP;
                                    case u.X0.CONSOLE:
                                        return e === eD.fO.CONSOLE;
                                    default:
                                        return !1;
                                }
                            },
                            options: e_,
                            placeholder: J.intl.string(J.t.drVw4T),
                            renderOptionLabel: eb,
                            renderOptionValue: eR,
                            select: h,
                            serialize: (e) => {
                                switch (e) {
                                    case eD.fO.DESKTOP:
                                        return J.intl.string(J.t["QXc01+"]);
                                    case eD.fO.CONSOLE:
                                        return J.intl.string(J.t["8lAfuB"]);
                                }
                            },
                            size: "sm",
                            "data-migration-pending": !0,
                        }),
                    }),
                ],
            })
          : (0, s.jsx)(ek, {
                quest: t,
                ctaQuestState: eL.UA.ENROLLED,
                analyticsCtxQuestContent: n,
                analyticsCtxSourceQuestContent: l,
                analyticsCtxQuestContentPosition: r,
                analyticsCtxQuestContentRowIndex: a,
            });
}
function eK(e) {
    let { quest: t, questContent: n, contentPosition: l, rowIndex: u, sourceQuestContent: c } = e,
        { shorterHeight: d } = i.useContext(B.f),
        x = (0, eL.Pd)(t),
        { isQuestEnrollmentBlocked: m } = (0, a.cf)([o.A], () => ({
            isQuestEnrollmentBlocked: null != o.A.questEnrollmentBlockedUntil,
        }));
    return x === eL.UA.UNENROLLED && m
        ? (0, s.jsx)("div", {
              className: r()(eQ.kL, { [eQ.bc]: d }),
              children: (0, s.jsx)(eH, { quest: t, analyticsCtxQuestContent: n, analyticsCtxSourceQuestContent: c }),
          })
        : x === eL.UA.ENROLLED && (0, b.g5)(t)
          ? (0, s.jsx)("div", {
                className: r()(eQ.kL, { [eQ.bc]: d }),
                children: (0, s.jsx)(eF, {
                    quest: t,
                    analyticsCtxQuestContentPosition: l,
                    analyticsCtxQuestContentRowIndex: u,
                    analyticsCtxQuestContent: n,
                    analyticsCtxSourceQuestContent: c,
                }),
            })
          : (x === eL.UA.ENROLLED || x === eL.UA.INCOMPLETE) && (0, b.no)(t)
            ? (0, s.jsx)("div", {
                  className: r()(eQ.kL, { [eQ.bc]: d }),
                  children: (0, s.jsx)(eM, { quest: t, content: n, sourceQuestContent: c }),
              })
            : (x === eL.UA.COMPLETED || x === eL.UA.CLAIMED) && (0, eq.vA)(t)
              ? (0, s.jsx)("div", {
                    className: r()(eQ.kL, { [eQ.bc]: d }),
                    children: (0, s.jsx)(eU, {
                        quest: t,
                        analyticsCtxQuestContent: n,
                        analyticsCtxSourceQuestContent: c,
                        analyticsCtxQuestContentPosition: l,
                        analyticsCtxQuestContentRowIndex: u,
                    }),
                })
              : (0, s.jsx)("div", {
                    className: r()(eQ.kL, { [eQ.bc]: d }),
                    children: (0, s.jsx)(ek, {
                        quest: t,
                        ctaQuestState: x,
                        analyticsCtxQuestContent: n,
                        analyticsCtxSourceQuestContent: c,
                        analyticsCtxQuestContentPosition: l,
                        analyticsCtxQuestContentRowIndex: u,
                    }),
                });
}
var ez = n(443541),
    eG = n(503666);
async function eB() {
    return await n.e(40119).then(n.t.bind(n, 718698, 19));
}
function eV(e) {
    let {
            quest: t,
            questContent: n,
            isHovering: l,
            contentPosition: o,
            rowIndex: u,
            isVisibleInViewport: d,
            sourceQuestContent: x,
            questNameHeadingId: E,
        } = e,
        {
            showQuestTitle: C,
            compactReward: f,
            gameIconReward: g,
            underlinedMultiplier: v,
            shorterHeight: j,
        } = i.useContext(B.f),
        I = j ? 58 : 80,
        N = I + 24,
        S = i.useRef(null),
        p = (0, ed.z)(),
        O = (0, c.SD)(t, p),
        y = v && O,
        q = p === ex.MA.NITRO && O,
        w = (0, a.bG)([eo.default], () => eo.default.getCurrentUser()),
        L = (0, em.mq)(t.config, w),
        D = (0, em.mH)(t.config, w),
        Q = t.userStatus?.enrolledAt != null,
        R = (0, ec.A9)(t, x, eD.rE.QUEST_HOME_DESKTOP, er.GameProfileSources.QuestHome, S),
        { ref: U, scrollHeight: P } = (0, T.wR)(),
        M = i.useRef(null),
        [k, F] = i.useState(0),
        z = k > 0,
        V = j ? N + k : (P ?? 0) + 12,
        X = null != P && P > N,
        { onAssetLoadComplete: W } = i.useContext(K.M),
        Y = l && (!j || (null != R && z)),
        { expansionSpring: Z } = (0, h.z)({ expansionSpring: +!!Y, config: { ...$.N, clamp: !0 } }),
        ee = Z.to([0, 1], [N, V]),
        et = t.userStatus?.completedAt != null,
        eg = t.userStatus?.claimedAt != null,
        eA = (0, em.ks)(t.config),
        ev = t.userStatus?.orbQuantityClaimed ?? (0, em._Z)(t.config),
        ej = (0, em.wo)(t.config, w),
        eI = (0, b.I6)(t),
        { completedRatio: eN, completedRatioDisplay: eS } = (0, c.O9)(t, eI),
        ep = (function (e, t) {
            let { variant: n } = eu.Mk.useConfig({ location: t });
            return n === eu.d.REPLACE_QUEST_NAME_WITH_GAME_PUBLISHER
                ? e.messages.gamePublisher
                : n === eu.d.REMOVE_QUEST_TITLE_SUFFIX
                  ? e.messages.questName
                  : J.intl.format(J.t.EAYZAr, { questName: e.messages.questName });
        })(t.config, eD.rE.QUEST_HOME_DESKTOP),
        eO = eX(!C),
        ey = i.useMemo(
            () =>
                f && eA
                    ? (0, s.jsxs)(eW, {
                          questId: t.id,
                          large: !C,
                          children: [
                              (0, s.jsx)(ea.A, { shouldUseThemeColor: !0, className: eG.Kq, customSize: 14 }),
                              J.intl.data.formatNumber((eg ? ev : ej) ?? 0),
                          ],
                      })
                    : eg && eA
                      ? (0, s.jsxs)(
                            eW,
                            {
                                questId: t.id,
                                large: !C,
                                children: [
                                    (0, s.jsx)(ea.A, { shouldUseThemeColor: !0, className: eG.Kq, customSize: 14 }),
                                    J.intl.format(J.t["nLXlh+"], { orbAmount: ev ?? 0 }),
                                ],
                            },
                            t.id,
                        )
                      : eg || f
                        ? (0, s.jsx)(eW, { questId: t.id, large: !C, children: L })
                        : eA
                          ? J.intl.format(J.t["0IUT4Y"], {
                                rewardWithArticleHook: () =>
                                    (0, s.jsxs)(
                                        eW,
                                        {
                                            questId: t.id,
                                            large: !C,
                                            children: [
                                                (0, s.jsx)(ea.A, {
                                                    shouldUseThemeColor: !0,
                                                    className: eG.Kq,
                                                    customSize: 14,
                                                }),
                                                J.intl.format(J.t["nLXlh+"], { orbAmount: ej ?? 0 }),
                                            ],
                                        },
                                        t.id,
                                    ),
                            })
                          : J.intl.format(J.t["0IUT4Y"], {
                                rewardWithArticleHook: () =>
                                    (0, s.jsx)(eW, { questId: t.id, large: !C, children: D }, t.id),
                            }),
            [L, eg, D, t.id, ej, ev, eA, f, C],
        ),
        eT = i.useMemo(() => {
            if (null != R)
                return (0, s.jsx)(A.E, {
                    ref: M,
                    variant: "body-sm/medium",
                    color: "text-muted",
                    className: eG.h_,
                    children: R,
                });
        }, [R]),
        eq = i.useCallback(() => {
            let e = M.current;
            j && !Y && null != e && F(e.scrollHeight > e.clientHeight ? e.scrollHeight - e.clientHeight : 0);
        }, [j, Y]);
    ((0, ei.g)(M, eq, [R, ep, ey], { enabled: j, fireOnMount: !0, fireOnDepsChange: !0 }),
        i.useEffect(() => {
            if (j)
                return (
                    document.fonts.addEventListener("loadingdone", eq),
                    () => document.fonts.removeEventListener("loadingdone", eq)
                );
        }, [j, eq]));
    let ew = (0, a.bG)([el.Ay], () => el.Ay.useReducedMotion);
    return (0, s.jsxs)("div", {
        "data-description-expanded": (!!j && !!Y) || void 0,
        className: r()(eG.kL, { [eG.A8]: j, [eG.wF]: j && !z, [eG.Bt]: j && Y }),
        ref: S,
        children: [
            (0, s.jsx)(eE.A, { visible: q, glow: !0 }),
            (0, s.jsxs)(m.animated.div, {
                style: { maxHeight: ee, height: j ? ee : void 0 },
                className: eG.z,
                children: [
                    (0, s.jsx)("div", {
                        className: eG.c6,
                        children: (0, s.jsxs)(G, {
                            showPlaceholder: !d,
                            width: I,
                            height: I,
                            children: [
                                !eg && et && (0, s.jsx)("div", { className: eG.Nz }),
                                Q
                                    ? (0, s.jsxs)("div", {
                                          className: eG.Tr,
                                          children: [
                                              et &&
                                                  (0, s.jsx)(en.a, {
                                                      importData: eB,
                                                      className: eG.t_,
                                                      loop: !1,
                                                      autoplay: !1,
                                                      shouldAnimate: !ew,
                                                  }),
                                              (0, s.jsx)(eh.A, {
                                                  size: I - 4,
                                                  percentComplete: eN,
                                                  overlayText: l && !(0, _.Ic)(t) ? eS : void 0,
                                                  children: (0, s.jsx)(ef.A, {
                                                      quest: t,
                                                      useGameIcon: g && eA,
                                                      location: eD.rE.QUEST_HOME_DESKTOP,
                                                      questContent: n,
                                                      autoplay: l,
                                                      onLoadComplete: W,
                                                      lazyLoad: !0,
                                                      fullWidth: !0,
                                                      sourceQuestContent: x,
                                                  }),
                                              }),
                                          ],
                                      })
                                    : (0, s.jsx)(ef.A, {
                                          quest: t,
                                          useGameIcon: g && eA,
                                          location: eD.rE.QUEST_HOME_DESKTOP,
                                          autoplay: l,
                                          questContent: n,
                                          className: eG.eB,
                                          onLoadComplete: W,
                                          lazyLoad: !0,
                                          sourceQuestContent: x,
                                      }),
                            ],
                        }),
                    }),
                    (0, s.jsxs)("div", {
                        ref: U,
                        className: r()(eG.FS, { [eG.wq]: !X }),
                        children: [
                            C &&
                                (0, s.jsx)(es.D, {
                                    id: E,
                                    variant: "body-sm/medium",
                                    color: "text-brand",
                                    className: eG.G$,
                                    children: ep,
                                }),
                            O
                                ? (0, s.jsxs)("div", {
                                      className: eG.xv,
                                      children: [
                                          (0, s.jsx)(A.E, {
                                              variant: eO,
                                              color: "text-strong",
                                              className: eG.wx,
                                              children: ey,
                                          }),
                                          !y && (0, s.jsx)(eC.e, { questId: t.id, orbMultiplierEligibility: p }),
                                      ],
                                  })
                                : (0, s.jsx)(A.E, {
                                      variant: eO,
                                      color: "text-strong",
                                      className: eG.wx,
                                      children: ey,
                                  }),
                            eT,
                            y &&
                                (0, s.jsx)("div", {
                                    className: eG.i9,
                                    children: (0, s.jsx)(ez.f, { questId: t.id, orbMultiplierEligibility: p }),
                                }),
                        ],
                    }),
                    (j ? z : X) &&
                        (0, s.jsx)(m.animated.div, {
                            style: { opacity: (0, H.a)(Z.to([0, 1], [1, 0])) },
                            className: eG.hS,
                        }),
                ],
            }),
            (0, s.jsx)(eK, { quest: t, questContent: n, contentPosition: o, rowIndex: u, sourceQuestContent: x }),
        ],
    });
}
function eX(e) {
    return e ? "heading-md/semibold" : "body-md/semibold";
}
let eW = i.memo(function (e) {
    let { questId: t, children: n, large: i = !1 } = e;
    return (0, s.jsx)(
        A.E,
        { variant: eX(i), color: "text-strong", tag: "span", className: eG.wx, children: n },
        `${t}_reward`,
    );
});
var e$ = n(18437),
    eY = n(203879),
    eJ = n(989673);
function eZ(e, t) {
    return null == t ? `quest-tile-${e}` : `quest-tile-${e}-${t}`;
}
function e0(e) {
    let {
            quest: t,
            className: n,
            sectionIdentifier: l,
            isInFeaturedSection: a,
            questContent: o,
            contentPosition: u,
            rowIndex: d,
            eagerLoadAssets: m,
            impressionRef: E,
            sourceQuestContent: h,
        } = e,
        C = i.useId(),
        [f, g] = i.useState(!1),
        A = (0, c.aC)(t),
        {
            handleHoverStart: v,
            handleHoverEnd: j,
            isEventWithinParent: I,
        } = (function (e) {
            let { quest: t, questContent: n, contentPosition: s, rowIndex: l, sourceQuestContent: r } = e,
                a = (0, e$.u0)(),
                o = i.useMemo(() => (0, b.vv)(t), [t]),
                u = i.useCallback(() => {
                    (a({
                        questId: t.id,
                        event: Y.HAw.QUEST_HOVER,
                        properties: { content_id: n, content_name: (0, Q.jO)(n), content_position: s, row_index: l },
                        sourceQuestContent: r,
                    }),
                        o && (0, F.l9)());
                }, [a, t.id, n, o, r, s, l]);
            return {
                handleHoverStart: u,
                handleHoverEnd: i.useCallback(() => {
                    a({
                        questId: t.id,
                        event: Y.HAw.QUEST_HOVER_OFF,
                        properties: { content_id: n, content_name: (0, Q.jO)(n), content_position: s, row_index: l },
                        sourceQuestContent: r,
                    });
                }, [a, t.id, n, r, s, l]),
                isEventWithinParent: i.useCallback((e) => e.currentTarget.contains(e.relatedTarget), []),
            };
        })({ quest: t, questContent: o, contentPosition: u, rowIndex: d, sourceQuestContent: h }),
        N = i.useContext(x.X),
        { visibilityElementRef: S, almostVisibleInViewport: p } = (function (e, t) {
            let [n, s] = i.useState(t),
                l = i.useCallback((e) => {
                    e.isIntersecting && s(!0);
                }, []),
                r = i.useMemo(() => ({ root: e ?? null, threshold: 0, rootMargin: "900px 900px 900px 900px" }), [e]),
                a = i.useMemo(() => !n && null != e, [n, e]);
            return { visibilityElementRef: (0, eY.B)(l, r, a), almostVisibleInViewport: n };
        })(N?.current?.getScrollerNode() ?? null, m ?? !1),
        O = (0, B.V)();
    return (0, s.jsx)(B.f.Provider, {
        value: O,
        children: (0, s.jsxs)("article", {
            id: eZ(t.id, l),
            ref: (e) => {
                ((E.current = e), (S.current = e));
            },
            "aria-labelledby": O.showQuestTitle ? C : void 0,
            "aria-label": O.showQuestTitle ? void 0 : t.config.messages.questName,
            className: r()(eJ.k, n, { [eJ.A]: O.shorterHeight }),
            onMouseEnter: () => {
                (g(!0), v());
            },
            onMouseLeave: () => {
                (g(!1), j());
            },
            onFocus: (e) => {
                I(e) || (g(!0), v());
            },
            onBlur: (e) => {
                I(e) || (g(!1), j());
            },
            children: [
                (0, s.jsx)(et, {
                    quest: t,
                    isInFeaturedSection: a,
                    isHovering: f,
                    warningHints: A,
                    isVisibleInViewport: p,
                    sourceQuestContent: h,
                }),
                (0, s.jsx)(eV, {
                    quest: t,
                    questContent: o,
                    isHovering: f,
                    contentPosition: u,
                    rowIndex: d,
                    isVisibleInViewport: p,
                    sourceQuestContent: h,
                    questNameHeadingId: C,
                }),
            ],
        }),
    });
}
let e1 = i.memo(function (e) {
    let t = (0, a.bG)([o.A], () => (null != e.questId ? o.A.getQuest(e.questId) : void 0), [e.questId]),
        n = i.useMemo(() => (null != e.quest ? e.quest : t), [t, e.quest]);
    return null == n
        ? null
        : (0, s.jsx)(d.R, {
              questOrQuests: n,
              questContent: e.questContent,
              questContentPosition: e.contentPosition,
              questContentRowIndex: e.rowIndex,
              trackGuildAndChannelMetadata: e.questContent === u.uF.QUESTS_EMBED,
              sourceQuestContent: e.sourceQuestContent,
              children: (t) => (0, s.jsx)(e0, { ...e, quest: n, impressionRef: t }),
          });
});

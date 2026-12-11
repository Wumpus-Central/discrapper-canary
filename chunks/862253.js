n.d(t, { Ay: () => e7, sT: () => e1 });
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
    j = n(123292),
    I = n(331322),
    v = n(805251),
    N = n(866665),
    S = n(939249),
    p = n(782134),
    O = n(365199),
    y = n(820081),
    q = n(765671),
    T = n(736653),
    w = n(152578),
    L = n(178540),
    D = n(561844),
    Q = n(590202),
    U = n(977416),
    b = n(792620),
    _ = n(988436),
    R = n(918338),
    P = n(270045),
    M = n(201805),
    k = n(57718),
    H = n(398025),
    F = n(321538),
    K = n(516226),
    z = n(541769);
function V(e) {
    let { width: t, height: n, showPlaceholder: i, children: l, className: a } = e;
    return i ? (0, s.jsx)("div", { className: r()(z.s, a), style: { width: t, height: n } }) : l;
}
var G = n(947079),
    B = n(742070),
    X = n(662940),
    W = n(535618),
    $ = n(419367),
    Y = n(652215),
    J = n(146587),
    Z = n(322335);
function ee(e) {
    let { quest: t, warningHints: n, isDarkTheme: l, sourceQuestContent: r } = e,
        { shorterHeight: a } = i.useContext(G.f),
        o = !l && !a,
        u = (0, L.O)((e) => e.getErrorHints(t.id)),
        { ref: d, height: x = 0 } = (0, q.Ay)([u]),
        E = t.userStatus?.completedAt != null,
        I = (0, c.Vn)(t),
        { type: v, hints: N } = i.useMemo(
            () =>
                E || I
                    ? { type: 2, hints: [] }
                    : u.length > 0
                      ? { type: 0, hints: u.map((e) => e.message) }
                      : n.length > 0
                        ? { type: 1, hints: n }
                        : { type: 2, hints: [] },
            [u, E, I, n],
        ),
        S = 2 !== v,
        p = (0, h.z)({ opacity: +!!S, height: S ? x : 0, config: $.N }),
        O = 0 === v ? C.CircleErrorIcon : f.CircleInformationIcon,
        y = a ? g.A.colors.ICON_FEEDBACK_CRITICAL : g.A.unsafe_rawColors.RED_345.css,
        T = 0 === v ? y : o ? g.A.colors.WHITE : g.A.colors.TEXT_DEFAULT;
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
                        (0, s.jsx)(O, { size: "xs", color: T }),
                        (0, s.jsx)(A.E, {
                            variant: "body-xs/medium",
                            color: o ? "text-overlay-light" : "text-muted",
                            children: N.at(0),
                        }),
                    ],
                }),
                0 === v &&
                    (0, s.jsx)(j.Q, {
                        text: J.intl.string(J.t["yKJi+/"]),
                        onClick: () => (0, _.i)({ quest: t, sourceQuestContent: r }),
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
        { shorterHeight: C } = i.useContext(G.f),
        f = (0, b.IO)(t),
        j = (0, T.Ay)(),
        q = (0, E.M)(j) ? Y.NJ8.DARK : Y.NJ8.LIGHT,
        L = q === Y.NJ8.DARK,
        _ = (0, c.LS)(t),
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
        { showGameLogo: eu, badge: ec } = i.useContext(G.f),
        ed = (0, W.A)(t, ec.countdown),
        ex = ec.countdown && null != ed,
        em = ex ? ed : ec.new && !et && !_ && !$ && (0, X.Bq)(t.config) ? J.intl.string(J.t.X6ziWN) : null;
    return (0, s.jsxs)("div", {
        className: r()(Z.kL, { [Z.A8]: C }),
        children: [
            (0, s.jsx)("div", {
                className: Z.IC,
                children: (0, s.jsx)(R.A, {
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
                                        (0, s.jsxs)(I.B, {
                                            className: Z.Bv,
                                            direction: "horizontal",
                                            fullWidth: !1,
                                            gap: 8,
                                            children: [
                                                ea &&
                                                    !(0, U.Ic)(t) &&
                                                    (0, s.jsx)(v.E, {
                                                        type: { text: J.intl.string(J.t.Jt6u7B) },
                                                        variant: "expressive",
                                                    }),
                                                t.preview &&
                                                    (0, s.jsx)(v.E, {
                                                        type: { text: J.intl.string(J.t.SKNnqq) },
                                                        variant: "primary",
                                                    }),
                                                (null != em || ec.duration) &&
                                                    (0, s.jsx)(B.Q, {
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
                                                  : (0, U.Ic)(t)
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
                            (0, s.jsx)(V, {
                                showPlaceholder: !o,
                                width: 100,
                                height: 30,
                                className: r()(Z.Iu, { [Z.OM]: !eu }),
                                children: (0, s.jsx)(k.Ay, {
                                    className: r()(Z.Iu, { [Z.OM]: !eu }),
                                    logotypeClassName: Z.ND,
                                    quest: t,
                                    theme: C ? q : Y.NJ8.DARK,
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
                                    _ || H || ex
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
    ej = n(687966),
    eI = n(825484),
    ev = n(43990),
    eN = n(414499),
    eS = n(408278),
    ep = n(743368),
    eO = n(143133),
    ey = n(971649),
    eq = n(651892),
    eT = n(574112),
    ew = n(814793),
    eL = n(452411),
    eD = n(79545),
    eQ = n(577090),
    eU = n(290782),
    eb = n(336779);
let e_ = [
    {
        value: eQ.fO.DESKTOP,
        get label() {
            return J.intl.string((0, eO.dU)(J.t["QXc01+"], eU.default["gqnb+V"]));
        },
    },
    {
        value: eQ.fO.CONSOLE,
        get label() {
            return J.intl.string((0, eO.dU)(J.t["8lAfuB"], eU.default.juIFtM));
        },
    },
];
function eR(e) {
    let t,
        n,
        { value: i } = e;
    switch (i) {
        case eQ.fO.DESKTOP:
            ((n = (0, s.jsx)(eA.ScreenIcon, {})), (t = J.intl.string((0, eO.dU)(J.t["QXc01+"], eU.default["gqnb+V"]))));
            break;
        case eQ.fO.CONSOLE:
            ((n = (0, s.jsx)(ej.GameControllerIcon, {})),
                (t = J.intl.string((0, eO.dU)(J.t["8lAfuB"], eU.default.juIFtM))));
            break;
        default:
            return null;
    }
    return (0, s.jsxs)("div", { className: eb.FL, children: [n, t] });
}
function eP(e) {
    let t, n;
    if (0 === e.length) return null;
    switch (e[0].value) {
        case eQ.fO.DESKTOP:
            ((n = (0, s.jsx)(eA.ScreenIcon, {})), (t = J.intl.string(J.t.g6Dr44)));
            break;
        case eQ.fO.CONSOLE:
            ((n = (0, s.jsx)(ej.GameControllerIcon, {})), (t = J.intl.string(J.t.iyNbj5)));
            break;
        default:
            return null;
    }
    return (0, s.jsxs)("span", { className: eb.FL, children: [n, t] });
}
function eM(e) {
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
        className: eb.qz,
        children: (0, s.jsxs)(eI.e, {
            direction: "horizontal",
            fullWidth: !0,
            wrap: !1,
            children: [
                (0, s.jsx)(ev.$, {
                    variant: "secondary",
                    icon: t.config.features.includes(eQ.Li.CLOUD_GAMING_ACTIVITY)
                        ? eN.CloudIcon
                        : ej.GameControllerIcon,
                    text: o,
                    onClick: a,
                }),
                (0, s.jsx)(eL.A, {
                    quest: t,
                    surface: eD.V3.QUEST_HOME_TILE_FOOTER,
                    analyticsCtxQuestContent: n,
                    analyticsCtxSourceQuestContent: i,
                    analyticsCtxQuestContentPosition: l,
                    analyticsCtxQuestContentRowIndex: r,
                }),
            ],
        }),
    });
}
function ek(e) {
    let { quest: t, content: n, sourceQuestContent: l, fullWidth: r } = e,
        { externalLinkCta: a, handleOpenExternalLink: o } = (function (e) {
            let { quest: t, content: n, sourceQuestContent: s } = e,
                l = (0, ey.wW)();
            return {
                externalLinkCta: (0, eq.wr)(t),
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
        { iconOnlyCTA: u } = i.useContext(G.f);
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
        : (0, s.jsx)(ev.$, { variant: "secondary", text: a, onClick: o, fullWidth: r });
}
function eH(e) {
    let { quest: t, content: n, sourceQuestContent: i } = e;
    return (0, s.jsx)("div", {
        className: eb.qz,
        children: (0, s.jsx)(ek, { quest: t, content: n, sourceQuestContent: i, fullWidth: !0 }),
    });
}
function eF(e) {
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
                case eD.UA.EXPIRED_CLAIMABLE:
                case eD.UA.EXPIRED:
                case eD.UA.EXPIRED_CLAIMED:
                    return !0;
                case eD.UA.CLAIMED:
                case eD.UA.COMPLETED:
                    return (0, b.vv)(t) || (0, ew.vA)(t);
                case eD.UA.INCOMPLETE:
                case eD.UA.ENROLLED:
                    return (0, b.vv)(t) || (0, ew.vA)(t) || (0, b.I6)(t);
                case eD.UA.UNENROLLED:
                    return !0;
                default:
                    return !1;
            }
        })(n, t);
    return (0, s.jsx)("div", {
        className: eb.qz,
        children: (0, s.jsxs)(eI.e, {
            direction: "horizontal",
            fullWidth: !0,
            wrap: !1,
            children: [
                o && (0, s.jsx)(ek, { quest: t, content: i, sourceQuestContent: l }),
                (0, s.jsx)(eL.A, {
                    quest: t,
                    surface: eD.V3.QUEST_HOME_TILE_FOOTER,
                    analyticsCtxQuestContent: i,
                    analyticsCtxSourceQuestContent: l,
                    analyticsCtxQuestContentPosition: r,
                    analyticsCtxQuestContentRowIndex: a,
                }),
            ],
        }),
    });
}
function eK(e) {
    let { quest: t, analyticsCtxQuestContent: n, analyticsCtxSourceQuestContent: i } = e;
    return (0, s.jsx)("div", {
        className: eb.qz,
        children: (0, s.jsxs)(eI.e, {
            direction: "horizontal",
            fullWidth: !0,
            wrap: !1,
            children: [
                (0, s.jsx)(ev.$, { variant: "secondary", disabled: !0, text: J.intl.string(J.t["8LKchl"]) }),
                (0, s.jsx)(ev.$, {
                    variant: "primary",
                    onClick: () => (0, F.m6)(t, n, i),
                    text: J.intl.string(J.t.vY9GgG),
                }),
            ],
        }),
    });
}
function ez(e) {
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
                (E(e), e === eQ.fO.DESKTOP && d(t.id));
            },
            [E, d, t.id],
        );
    return x === u.X0.SELECT
        ? (0, s.jsx)(eg.Pw, {
              className: eb.dd,
              isSelected: () => !1,
              options: e_,
              placeholder: J.intl.string(J.t.drVw4T),
              renderOptionLabel: eR,
              renderOptionValue: eP,
              select: h,
              serialize: (e) => {
                  switch (e) {
                      case eQ.fO.DESKTOP:
                          return J.intl.string((0, eO.dU)(J.t["QXc01+"], eU.default["gqnb+V"]));
                      case eQ.fO.CONSOLE:
                          return J.intl.string((0, eO.dU)(J.t["8lAfuB"], eU.default.juIFtM));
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
                        className: eb.qz,
                        children: (0, s.jsx)(eL.A, {
                            quest: t,
                            surface: eD.V3.QUEST_HOME_TILE_FOOTER,
                            analyticsCtxQuestContent: n,
                            analyticsCtxSourceQuestContent: l,
                            analyticsCtxQuestContentPosition: r,
                            analyticsCtxQuestContentRowIndex: a,
                        }),
                    }),
                    (0, s.jsx)("div", {
                        className: eb.qz,
                        children: (0, s.jsx)(eg.Pw, {
                            className: eb.xZ,
                            isSelected: (e) => {
                                switch (x) {
                                    case u.X0.DESKTOP:
                                        return e === eQ.fO.DESKTOP;
                                    case u.X0.CONSOLE:
                                        return e === eQ.fO.CONSOLE;
                                    default:
                                        return !1;
                                }
                            },
                            options: e_,
                            placeholder: J.intl.string(J.t.drVw4T),
                            renderOptionLabel: eR,
                            renderOptionValue: eP,
                            select: h,
                            serialize: (e) => {
                                switch (e) {
                                    case eQ.fO.DESKTOP:
                                        return J.intl.string((0, eO.dU)(J.t["QXc01+"], eU.default["gqnb+V"]));
                                    case eQ.fO.CONSOLE:
                                        return J.intl.string((0, eO.dU)(J.t["8lAfuB"], eU.default.juIFtM));
                                }
                            },
                            size: "sm",
                            "data-migration-pending": !0,
                        }),
                    }),
                ],
            })
          : (0, s.jsx)(eF, {
                quest: t,
                ctaQuestState: eD.UA.ENROLLED,
                analyticsCtxQuestContent: n,
                analyticsCtxSourceQuestContent: l,
                analyticsCtxQuestContentPosition: r,
                analyticsCtxQuestContentRowIndex: a,
            });
}
function eV(e) {
    let { quest: t, questContent: n, contentPosition: l, rowIndex: u, sourceQuestContent: c } = e,
        { shorterHeight: d } = i.useContext(G.f),
        x = (0, eD.Pd)(t),
        { isQuestEnrollmentBlocked: m } = (0, a.cf)([o.A], () => ({
            isQuestEnrollmentBlocked: null != o.A.questEnrollmentBlockedUntil,
        }));
    return x === eD.UA.UNENROLLED && m
        ? (0, s.jsx)("div", {
              className: r()(eb.kL, { [eb.bc]: d }),
              children: (0, s.jsx)(eK, { quest: t, analyticsCtxQuestContent: n, analyticsCtxSourceQuestContent: c }),
          })
        : x === eD.UA.ENROLLED && (0, b.g5)(t)
          ? (0, s.jsx)("div", {
                className: r()(eb.kL, { [eb.bc]: d }),
                children: (0, s.jsx)(ez, {
                    quest: t,
                    analyticsCtxQuestContentPosition: l,
                    analyticsCtxQuestContentRowIndex: u,
                    analyticsCtxQuestContent: n,
                    analyticsCtxSourceQuestContent: c,
                }),
            })
          : (x === eD.UA.ENROLLED || x === eD.UA.INCOMPLETE) && (0, b.no)(t)
            ? (0, s.jsx)("div", {
                  className: r()(eb.kL, { [eb.bc]: d }),
                  children: (0, s.jsx)(eH, { quest: t, content: n, sourceQuestContent: c }),
              })
            : (x === eD.UA.COMPLETED || x === eD.UA.CLAIMED) && (0, ew.vA)(t)
              ? (0, s.jsx)("div", {
                    className: r()(eb.kL, { [eb.bc]: d }),
                    children: (0, s.jsx)(eM, {
                        quest: t,
                        analyticsCtxQuestContent: n,
                        analyticsCtxSourceQuestContent: c,
                        analyticsCtxQuestContentPosition: l,
                        analyticsCtxQuestContentRowIndex: u,
                    }),
                })
              : (0, s.jsx)("div", {
                    className: r()(eb.kL, { [eb.bc]: d }),
                    children: (0, s.jsx)(eF, {
                        quest: t,
                        ctaQuestState: x,
                        analyticsCtxQuestContent: n,
                        analyticsCtxSourceQuestContent: c,
                        analyticsCtxQuestContentPosition: l,
                        analyticsCtxQuestContentRowIndex: u,
                    }),
                });
}
var eG = n(443541),
    eB = n(503666);
async function eX() {
    return await n.e(40119).then(n.t.bind(n, 718698, 19));
}
function eW(e) {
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
            underlinedMultiplier: j,
            shorterHeight: I,
        } = i.useContext(G.f),
        v = I ? 58 : 80,
        N = v + 24,
        S = i.useRef(null),
        p = (0, ed.z)(),
        O = (0, c.SD)(t, p),
        y = j && O,
        T = p === ex.MA.NITRO && O,
        w = (0, a.bG)([eo.default], () => eo.default.getCurrentUser()),
        L = (0, em.mq)(t.config, w),
        D = (0, em.mH)(t.config, w),
        Q = t.userStatus?.enrolledAt != null,
        _ = (0, ec.A9)(t, x, eQ.rE.QUEST_HOME_DESKTOP, er.GameProfileSources.QuestHome, S),
        { ref: R, scrollHeight: P } = (0, q.wR)(),
        M = i.useRef(null),
        [k, F] = i.useState(0),
        z = k > 0,
        B = I ? N + k : (P ?? 0) + 12,
        X = null != P && P > N,
        { onAssetLoadComplete: W } = i.useContext(K.M),
        Y = l && (!I || (null != _ && z)),
        { expansionSpring: Z } = (0, h.z)({ expansionSpring: +!!Y, config: { ...$.N, clamp: !0 } }),
        ee = Z.to([0, 1], [N, B]),
        et = t.userStatus?.completedAt != null,
        eg = t.userStatus?.claimedAt != null,
        eA = (0, em.ks)(t.config),
        ej = t.userStatus?.orbQuantityClaimed ?? (0, em._Z)(t.config),
        eI = (0, em.wo)(t.config, w),
        ev = (0, b.I6)(t),
        { completedRatio: eN, completedRatioDisplay: eS } = (0, c.O9)(t, ev),
        ep = (function (e, t) {
            let { variant: n } = eu.Mk.useConfig({ location: t });
            return n === eu.d.REPLACE_QUEST_NAME_WITH_GAME_PUBLISHER
                ? e.messages.gamePublisher
                : n === eu.d.REMOVE_QUEST_TITLE_SUFFIX
                  ? e.messages.questName
                  : J.intl.format(J.t.EAYZAr, { questName: e.messages.questName });
        })(t.config, eQ.rE.QUEST_HOME_DESKTOP),
        eO = e$(!C),
        ey = i.useMemo(
            () =>
                f && eA
                    ? (0, s.jsxs)(eY, {
                          questId: t.id,
                          large: !C,
                          children: [
                              (0, s.jsx)(ea.A, { shouldUseThemeColor: !0, className: eB.Kq, customSize: 14 }),
                              J.intl.data.formatNumber((eg ? ej : eI) ?? 0),
                          ],
                      })
                    : eg && eA
                      ? (0, s.jsxs)(
                            eY,
                            {
                                questId: t.id,
                                large: !C,
                                children: [
                                    (0, s.jsx)(ea.A, { shouldUseThemeColor: !0, className: eB.Kq, customSize: 14 }),
                                    J.intl.format(J.t["nLXlh+"], { orbAmount: ej ?? 0 }),
                                ],
                            },
                            t.id,
                        )
                      : eg || f
                        ? (0, s.jsx)(eY, { questId: t.id, large: !C, children: L })
                        : eA
                          ? J.intl.format(J.t["0IUT4Y"], {
                                rewardWithArticleHook: () =>
                                    (0, s.jsxs)(
                                        eY,
                                        {
                                            questId: t.id,
                                            large: !C,
                                            children: [
                                                (0, s.jsx)(ea.A, {
                                                    shouldUseThemeColor: !0,
                                                    className: eB.Kq,
                                                    customSize: 14,
                                                }),
                                                J.intl.format(J.t["nLXlh+"], { orbAmount: eI ?? 0 }),
                                            ],
                                        },
                                        t.id,
                                    ),
                            })
                          : J.intl.format(J.t["0IUT4Y"], {
                                rewardWithArticleHook: () =>
                                    (0, s.jsx)(eY, { questId: t.id, large: !C, children: D }, t.id),
                            }),
            [L, eg, D, t.id, eI, ej, eA, f, C],
        ),
        eq = i.useMemo(() => {
            if (null != _)
                return (0, s.jsx)(A.E, {
                    ref: M,
                    variant: "body-sm/medium",
                    color: "text-muted",
                    className: eB.h_,
                    children: _,
                });
        }, [_]),
        eT = i.useCallback(() => {
            let e = M.current;
            I && !Y && null != e && F(e.scrollHeight > e.clientHeight ? e.scrollHeight - e.clientHeight : 0);
        }, [I, Y]);
    ((0, ei.g)(M, eT, [_, ep, ey], { enabled: I, fireOnMount: !0, fireOnDepsChange: !0 }),
        i.useEffect(() => {
            if (I)
                return (
                    document.fonts.addEventListener("loadingdone", eT),
                    () => document.fonts.removeEventListener("loadingdone", eT)
                );
        }, [I, eT]));
    let ew = (0, a.bG)([el.Ay], () => el.Ay.useReducedMotion);
    return (0, s.jsxs)("div", {
        "data-description-expanded": (!!I && !!Y) || void 0,
        className: r()(eB.kL, { [eB.A8]: I, [eB.wF]: I && !z, [eB.Bt]: I && Y }),
        ref: S,
        children: [
            (0, s.jsx)(eE.A, { visible: T, glow: !0 }),
            (0, s.jsxs)(m.animated.div, {
                style: { maxHeight: ee, height: I ? ee : void 0 },
                className: eB.z,
                children: [
                    (0, s.jsx)("div", {
                        className: eB.c6,
                        children: (0, s.jsxs)(V, {
                            showPlaceholder: !d,
                            width: v,
                            height: v,
                            children: [
                                !eg && et && (0, s.jsx)("div", { className: eB.Nz }),
                                Q
                                    ? (0, s.jsxs)("div", {
                                          className: eB.Tr,
                                          children: [
                                              et &&
                                                  (0, s.jsx)(en.a, {
                                                      importData: eX,
                                                      className: eB.t_,
                                                      loop: !1,
                                                      autoplay: !1,
                                                      shouldAnimate: !ew,
                                                  }),
                                              (0, s.jsx)(eh.A, {
                                                  size: v - 4,
                                                  percentComplete: eN,
                                                  overlayText: l && !(0, U.Ic)(t) ? eS : void 0,
                                                  children: (0, s.jsx)(ef.A, {
                                                      quest: t,
                                                      useGameIcon: g && eA,
                                                      location: eQ.rE.QUEST_HOME_DESKTOP,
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
                                          location: eQ.rE.QUEST_HOME_DESKTOP,
                                          autoplay: l,
                                          questContent: n,
                                          className: eB.eB,
                                          onLoadComplete: W,
                                          lazyLoad: !0,
                                          sourceQuestContent: x,
                                      }),
                            ],
                        }),
                    }),
                    (0, s.jsxs)("div", {
                        ref: R,
                        className: r()(eB.FS, { [eB.wq]: !X }),
                        children: [
                            C &&
                                (0, s.jsx)(es.D, {
                                    id: E,
                                    variant: "body-sm/medium",
                                    color: "text-brand",
                                    className: eB.G$,
                                    children: ep,
                                }),
                            O
                                ? (0, s.jsxs)("div", {
                                      className: eB.xv,
                                      children: [
                                          (0, s.jsx)(A.E, {
                                              variant: eO,
                                              color: "text-strong",
                                              className: eB.wx,
                                              children: ey,
                                          }),
                                          !y && (0, s.jsx)(eC.e, { questId: t.id, orbMultiplierEligibility: p }),
                                      ],
                                  })
                                : (0, s.jsx)(A.E, {
                                      variant: eO,
                                      color: "text-strong",
                                      className: eB.wx,
                                      children: ey,
                                  }),
                            eq,
                            y &&
                                (0, s.jsx)("div", {
                                    className: eB.i9,
                                    children: (0, s.jsx)(eG.f, { questId: t.id, orbMultiplierEligibility: p }),
                                }),
                        ],
                    }),
                    (I ? z : X) &&
                        (0, s.jsx)(m.animated.div, {
                            style: { opacity: (0, H.a)(Z.to([0, 1], [1, 0])) },
                            className: eB.hS,
                        }),
                ],
            }),
            (0, s.jsx)(eV, { quest: t, questContent: n, contentPosition: o, rowIndex: u, sourceQuestContent: x }),
        ],
    });
}
function e$(e) {
    return e ? "heading-md/semibold" : "body-md/semibold";
}
let eY = i.memo(function (e) {
    let { questId: t, children: n, large: i = !1 } = e;
    return (0, s.jsx)(
        A.E,
        { variant: e$(i), color: "text-strong", tag: "span", className: eB.wx, children: n },
        `${t}_reward`,
    );
});
var eJ = n(18437),
    eZ = n(203879),
    e0 = n(989673);
function e1(e, t) {
    return null == t ? `quest-tile-${e}` : `quest-tile-${e}-${t}`;
}
function e4(e) {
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
            handleHoverStart: j,
            handleHoverEnd: I,
            isEventWithinParent: v,
        } = (function (e) {
            let { quest: t, questContent: n, contentPosition: s, rowIndex: l, sourceQuestContent: r } = e,
                a = (0, eJ.u0)(),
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
            return { visibilityElementRef: (0, eZ.B)(l, r, a), almostVisibleInViewport: n };
        })(N?.current?.getScrollerNode() ?? null, m ?? !1),
        O = (0, G.V)();
    return (0, s.jsx)(G.f.Provider, {
        value: O,
        children: (0, s.jsxs)("article", {
            id: e1(t.id, l),
            ref: (e) => {
                ((E.current = e), (S.current = e));
            },
            "aria-labelledby": O.showQuestTitle ? C : void 0,
            "aria-label": O.showQuestTitle ? void 0 : t.config.messages.questName,
            className: r()(e0.k, n, { [e0.A]: O.shorterHeight }),
            onMouseEnter: () => {
                (g(!0), j());
            },
            onMouseLeave: () => {
                (g(!1), I());
            },
            onFocus: (e) => {
                v(e) || (g(!0), j());
            },
            onBlur: (e) => {
                v(e) || (g(!1), I());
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
                (0, s.jsx)(eW, {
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
let e7 = i.memo(function (e) {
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
              children: (t) => (0, s.jsx)(e4, { ...e, quest: n, impressionRef: t }),
          });
});

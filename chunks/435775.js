t.d(a, { SS: () => ec, cP: () => en });
var s = t(477900),
    l = t(582128),
    r = t(503698),
    n = t.n(r),
    c = t(82495),
    i = t(793574),
    o = t(892227),
    d = t(492462),
    u = t(855986),
    _ = t(195118),
    m = t(916845),
    E = t(834730),
    x = t(821609),
    A = t(43990),
    R = t(38021),
    h = t(633861),
    f = t(303136),
    N = t(622886),
    p = t(976860),
    C = t(309954),
    v = t(587244),
    b = t(287809),
    j = t(403362),
    k = t(975571),
    O = t(474090),
    g = t(286348),
    T = t(923079),
    w = t(920050),
    D = t(646514),
    L = t(403581),
    M = t(318254),
    S = t(914410),
    B = t(921894),
    I = t(903080);
let P = {
        churning: { start: D.A.unsafe_rawColors.OPACITY_RED_80.css, end: D.A.unsafe_rawColors.RED_NEW_30.css },
        active: { start: D.A.unsafe_rawColors.OPACITY_GREEN_80.css, end: D.A.unsafe_rawColors.GREEN_NEW_30.css },
    },
    U = function (e) {
        let { className: a } = e,
            { passesProgressBarInvariant: t, programReward: l, totalDays: r } = (0, N.F)();
        if (!t || null == l || null == r) return null;
        let c = (0, o.default)(new Date(l.next_reward_date), new Date()),
            i = l.program_current_state === B.L.PREMIUM_CHURNING,
            d = i ? P.churning.start : P.active.start,
            u = i ? P.churning.end : P.active.end;
        return (0, s.jsxs)("div", {
            className: n()(I.k, a),
            children: [
                (0, s.jsx)(S.Ay, {
                    variant: S.qP.UNSET,
                    progress: r - c,
                    maximum: r,
                    override: { default: { gradientStart: d, gradientEnd: u } },
                }),
                i
                    ? (0, s.jsx)(L.NitroWheelIcon, { size: "sm", color: "currentColor", className: I.K })
                    : (0, s.jsx)(M.OrbsIcon, { size: "sm", color: "currentColor", className: I.K }),
            ],
        });
    };
(t(831259), t(688810));
var y = t(129230);
(t(241524), t(736653), t(780964), t(766075), t(872725));
var W = t(652215);
function F(e, a) {
    y.default.track(W.HAw.PREMIUM_TENURE_REWARDS_ORBS_CTA_CLICKED, { cta_type: e, program_state: a });
}
t(758836);
var K = t(901123),
    V = t(777462),
    H = t(146587);
(t(46788), k.A.getArticleURL(W.MVz.ORBS_REWARDS_FAQ), t(762493));
var X = t(682901),
    z = t(735980),
    G = t(226068),
    J = t(268920),
    q = t(633217);
function Y() {
    return (0, s.jsx)("div", {
        className: G.s,
        children: (0, s.jsx)(f.A, { src: q.A, fallbackImage: J.A, className: G.Cb }),
    });
}
function Q() {
    (F("balance_popover_helpdesk"), window.open(k.A.getArticleURL(W.MVz.ORBS_FAQ), "_blank"));
}
function $(e) {
    let { targetElementRef: a, shouldShow: t, onRequestClose: r, onNavigate: c, ctaText: i, ctaOnClick: k } = e,
        { passesGeneralUIInvariant: D, programReward: L } = (0, N.F)(),
        M = (0, T.A)({ location: "PremiumTenureRewardsOrbsBalancePopover" }),
        S = (0, u.bG)([b.default], () => b.default.getCurrentUser()),
        { balance: B } = (0, C.W)(),
        I = !(0, O.ki)(S),
        P = l.useCallback(() => {
            (F("balance_popover_next_drop"),
                r(),
                null != c && c(),
                (0, p.pX)(K.BV.NITRO_HOME, { search: (0, d.As)({ perk: w.NITRO_ORBS_REWARDS_CARD_ID }) }));
        }, [r, c]),
        y = l.useCallback(() => {
            (F("balance_popover_upsell"),
                r(),
                null != c && c(),
                (0, p.pX)(K.BV.NITRO_HOME, { search: (0, d.As)({ section: "orbs" }) }));
        }, [r, c]),
        J = l.useMemo(() => {
            let e = (0, O.YE)(S, X.PremiumTypes.TIER_2);
            if (!D || I) return null;
            if (e && null != L) {
                let e = (0, o.default)(new Date(L.next_reward_date), new Date());
                switch (M) {
                    case T.m.DEFAULT:
                        return (0, s.jsxs)(s.Fragment, {
                            children: [
                                (0, s.jsx)(E.E, {
                                    variant: "body-xs/normal",
                                    color: "text-default",
                                    children: H.intl.format(V.default["AvL/At"], {
                                        days: Math.max(1, e),
                                        deepLinkToNitroOrbs: P,
                                    }),
                                }),
                                (0, s.jsx)(U, {}),
                            ],
                        });
                    case T.m.DEPRECATED:
                        if ((0, g.Au)(L.next_reward_date)) break;
                        return (0, s.jsxs)(s.Fragment, {
                            children: [
                                (0, s.jsx)("div", {
                                    className: G.iY,
                                    children: (0, s.jsx)(v.B$, {
                                        text: H.intl.format(z.default.bkU5si, {
                                            orbAmount: L.reward_amount,
                                            days: Math.max(1, e),
                                        }),
                                    }),
                                }),
                                (0, s.jsx)(U, {}),
                            ],
                        });
                    case T.m.DEPRECATED_XBOX:
                    case T.m.REMOVED:
                    case T.m.REMOVED_XBOX:
                        break;
                    default:
                        return (0, j.xb)(M);
                }
            }
            return null;
        }, [S, I, L, D, P, M]),
        q = (B ?? 0) >= 4100,
        { theme: $ } = (0, R.wR)(),
        Z = l.useContext(h.N),
        ee = q && (Z ?? $) === W.NJ8.LIGHT ? W.NJ8.ASH : Z,
        ea = (0, s.jsx)(_.x0, {
            targetElementRef: a,
            shouldShow: t,
            onRequestClose: r,
            position: "bottom",
            gradientColor: "blue",
            modal: !0,
            closeOnClickOutside: !0,
            children: (0, s.jsx)(x.N, {
                theme: q ? W.NJ8.DARK : void 0,
                children: (e) =>
                    (0, s.jsxs)("div", {
                        className: n()(e, G.j),
                        children: [
                            q &&
                                (0, s.jsx)(f.A, {
                                    src: "https://cdn.discordapp.com/assets/content/62447672d679c7ceb5756dc07350a3145081a671a026fe96876d8742b73f3a82.mp4",
                                    className: G.yG,
                                }),
                            (0, s.jsxs)("div", {
                                className: G.Qs,
                                children: [
                                    (0, s.jsx)(m.q, { onClick: r }),
                                    (0, s.jsxs)("div", {
                                        className: G.hQ,
                                        children: [
                                            (0, s.jsx)(Y, {}),
                                            (0, s.jsxs)("div", {
                                                className: G.y$,
                                                children: [
                                                    (B ?? 0) > 0 &&
                                                        (0, s.jsxs)("div", {
                                                            className: G.E2,
                                                            children: [
                                                                (0, s.jsx)(E.E, {
                                                                    variant: "display-lg",
                                                                    className: G.K,
                                                                    children: B ?? 0,
                                                                }),
                                                                (0, s.jsx)(E.E, {
                                                                    variant: "body-xs/normal",
                                                                    color: "text-muted",
                                                                    children: H.intl.string(V.default.KclK9z),
                                                                }),
                                                            ],
                                                        }),
                                                    J,
                                                ],
                                            }),
                                            (0, s.jsx)(A.$, {
                                                text: i,
                                                variant: "primary",
                                                size: "sm",
                                                onClick: k,
                                                fullWidth: !0,
                                            }),
                                            (0, s.jsx)(E.E, {
                                                variant: "body-xs/normal",
                                                color: I ? "text-default" : "text-muted",
                                                className: G.CU,
                                                children: I
                                                    ? H.intl.format(V.default.juvXqj, { deepLinkToNitroOrbs: y })
                                                    : H.intl.format(V.default.fhAVek, { helpdeskArticle: Q }),
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
            }),
        });
    return (0, s.jsx)(h.N.Provider, { value: ee, children: ea });
}
var Z = t(318346),
    ee = t(362862),
    ea = t(923138),
    et = t(305003),
    es = t(219980),
    el = t(489422),
    er = t(226346);
let en = { START: er.Vl, END: er.Wk };
function ec(e) {
    let {
            showNotificationBadge: a,
            ctaText: t,
            ctaOnClick: r,
            onNavigate: o,
            analyticsPage: d,
            className: u,
            pillVariant: _,
            themeOverride: m,
        } = e,
        { balance: E } = (0, C.W)(),
        [x, A] = l.useState(et.k.DEFAULT),
        [R, h] = l.useState(!1),
        [f, N] = l.useState(!1),
        p = l.useRef(null),
        v = l.useRef(null),
        b = (0, ee.Hy)({ location: "BalanceWidgetMenu" }),
        j = l.useCallback(() => {
            let e = !R;
            (e &&
                null != d &&
                (0, Z.Y)({
                    pageType: d,
                    sectionType: b ? i.A.ORB_WALLET : W.JJy.ORBS_BALANCE_MENU,
                    ctaObject: b ? i.A.ORB_WALLET_OPEN_FROM_BALANCE_PILL : W.ZSU.OPEN_ORB_BALANCE_MENU_FROM_PILL,
                }),
                A(e ? et.k.SELECTED : et.k.DEFAULT),
                h(e));
        }, [R, d, b]),
        k = l.useCallback(() => {
            R && j();
        }, [R, j]),
        O = (0, c.A)(null, k),
        { hasUnreadUpdate: g } = (0, ea.I)({ enabled: b }),
        T = a ?? g,
        w = l.useMemo(
            () =>
                (0, s.jsx)(es.J, {
                    pillRef: p,
                    clickableRef: v,
                    ariaExpanded: R,
                    balance: E,
                    balanceWidgetMode: x,
                    onMouseDown: (e) => {
                        e.stopPropagation();
                    },
                    onClick: j,
                    variant: _,
                    themeOverride: m,
                    showNotificationBadge: T,
                }),
            [E, x, _, m, T, j, R],
        ),
        D = l.useCallback(
            (e) =>
                b
                    ? e
                        ? (0, s.jsx)(el.EA, {
                              cardRef: O,
                              returnRef: v,
                              targetElementRef: p,
                              shouldShow: e,
                              analyticsPage: d,
                              onCloseWallet: (e) => {
                                  (j(), "navigation" === e && null != o && o());
                              },
                          })
                        : null
                    : (0, s.jsx)($, {
                          targetElementRef: p,
                          shouldShow: e,
                          onRequestClose: j,
                          ctaText: t,
                          onNavigate: o,
                          ctaOnClick: () => {
                              (j(), r());
                          },
                      }),
            [b, O, p, j, t, r, d, o],
        );
    return (0, s.jsxs)("div", { className: n()(er.kL, u, { [er.R]: f, [er.RK]: !f }), children: [w, D(R)] });
}
ec.CardAlignment = en;

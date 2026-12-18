n.d(e, { default: () => tn });
var i,
    s = n(477900),
    l = n(582128),
    r = n(935462),
    a = n(123292),
    o = n(534514),
    T = n(95362),
    c = n(430690),
    S = n(235986),
    d = n(278941),
    u = n(665909),
    _ = n(858899),
    E = n(834730),
    A = n(43990),
    x = n(939249),
    g = n(143133),
    m = n(780964),
    O = n(766075),
    b = n(975571),
    h = n(544231),
    j = n(110168),
    C = n(503698),
    R = n.n(C),
    L = n(524785);
let p = function (t) {
    let { children: e, style: n } = t;
    return (0, s.jsx)(r.$m, { "data-migration-pending": !0, className: R()(L.j, n), children: e });
};
var I = n(652215),
    y = n(146587),
    F = n(290782),
    U = n(367699);
let N = function (t) {
    let { onClose: e, channelId: n } = t,
        [i, r] = l.useState(!1),
        a = l.useCallback(() => {
            ((0, O.openUserSettings)(m.WebUserSettings.DM_SAFETY_ALERTS_SETTING), e());
        }, [e]),
        o = l.useCallback(() => {
            i ||
                (r(!0),
                (0, h.XR)(n)
                    .then(() => {
                        (e(), (0, j.r)({ text: y.intl.string(y.t.FhgVWi), id: "safety-tools-report-false-positive" }));
                    })
                    .catch(() => {
                        (r(!1),
                            (0, _.P0)({
                                text: y.intl.string((0, g.dU)(y.t.R0RpRX, F.default.cS8bw3)),
                                variant: "critical",
                            }));
                    }));
        }, [n, e, i]);
    return (0, s.jsxs)(p, {
        style: U.T1,
        children: [
            (0, s.jsx)(E.E, {
                variant: "body-md/normal",
                color: "text-default",
                children: y.intl.format(y.t["njJ/Cg"], { learnMoreLink: b.A.getArticleURL(I.MVz.SAFETY_ALERTS) }),
            }),
            (0, s.jsxs)("div", {
                children: [
                    (0, s.jsx)(A.$, { onClick: a, fullWidth: !0, text: y.intl.string(y.t.qpWnyC) }),
                    (0, s.jsx)(E.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        className: U._B,
                        children: y.intl.format(y.t["2uYViD"], {
                            reportFalsePositiveHook: (t, e) =>
                                (0, s.jsx)(x.D, { className: U.l_, tag: "span", onClick: o, children: t }, e),
                        }),
                    }),
                ],
            }),
        ],
    });
};
var Y = n(855986),
    k = n(646514),
    v = n(320448),
    f = n(192308),
    P = n(492366),
    W = n(975807),
    B = n(928658),
    M = n(426190),
    w = n(440121),
    D = n(994500),
    K = n(192311),
    z = n(674272),
    G = n(327337),
    V = n(431804),
    q =
        (((i = {}).ACTIONS = "ACTIONS"),
        (i.SAFETY_TIPS = "SAFETY_TIPS"),
        (i.ABOUT_SAFETY_ALERTS = "ABOUT_SAFETY_ALERTS"),
        i),
    Z = n(514646);
function H(t) {
    let { children: e } = t;
    return (0, s.jsx)("div", { className: Z.mH, children: e });
}
function J(t) {
    let { title: e, subTitle: n, buttonText: i, variant: l = "secondary", onPress: r, disabled: a } = t;
    return (0, s.jsxs)("div", {
        className: Z.$l,
        children: [
            (0, s.jsxs)("div", {
                className: Z.zk,
                children: [
                    (0, s.jsx)(E.E, { variant: "body-md/semibold", color: "text-strong", children: e }),
                    (0, s.jsx)(E.E, { variant: "body-xs/medium", color: "text-default", children: n }),
                ],
            }),
            (0, s.jsx)(A.$, { size: "sm", variant: l, text: i, onClick: r, disabled: a }),
        ],
    });
}
function X(t) {
    let { title: e, subTitle: n, onPress: i } = t;
    return (0, s.jsxs)(x.D, {
        className: R()(Z.$l, Z.lx),
        onClick: i,
        children: [
            (0, s.jsxs)("div", {
                className: Z.zk,
                children: [
                    (0, s.jsx)(E.E, { variant: "body-md/semibold", color: "text-strong", children: e }),
                    null != n
                        ? (0, s.jsx)(E.E, { variant: "body-xs/medium", color: "text-default", children: n })
                        : null,
                ],
            }),
            (0, s.jsx)(v.ChevronSmallRightIcon, { size: "md", color: k.A.colors.INTERACTIVE_TEXT_DEFAULT }),
        ],
    });
}
let $ = function (t) {
    let { otherUserId: e, channelId: i, warningId: r, warningType: a, transitionToSlide: o } = t,
        T = (0, M.N)(),
        c = (0, M.z)(),
        S = (0, K.W)(i),
        _ = null != (0, d.e)(i),
        E = (0, Y.bG)([D.A], () => D.A.isIgnored(e), [e]),
        A = (0, Y.bG)([D.A], () => D.A.isBlocked(e), [e]),
        x = l.useCallback(
            (t) => {
                (0, u._$)({ channelId: i, warningId: r, senderId: e, warningType: a, cta: t, isNudgeWarning: _ });
            },
            [i, r, e, a, _],
        ),
        g = l.useCallback(() => {
            ((0, f.Oo)(G.V), x(u.Wm.USER_SAFETY_TOOLS_BLOCK_CONFIRM));
        }, [x]),
        m = l.useCallback(() => {
            (P.A.unblockUser(e, { location: G.Ht }, i, {
                onSuccess: () => w.A.showUnblockSuccessToast(e, i),
                onError: () => w.A.showFailedToast(),
            }),
                x(u.Wm.USER_SAFETY_TOOLS_UNBLOCK));
        }, [e, i, x]),
        O = l.useCallback(() => {
            ((0, f.Oo)(G.V), x(u.Wm.USER_SAFETY_TOOLS_BLOCK_AND_REPORT_CONFIRM));
        }, [x]),
        b = l.useMemo(
            () => [
                {
                    type: 0,
                    title: y.intl.string(y.t.B7ZT06),
                    subTitle: y.intl.string(y.t.fCfp49),
                    buttonText: E ? y.intl.string(y.t["9e0wLn"]) : y.intl.string(y.t.B7ZT06),
                    disabled: A,
                    onPress: () => {
                        E
                            ? (P.A.unignoreUser(e, G.cb, i), x(u.Wm.USER_SAFETY_TOOLS_UNIGNORE))
                            : (P.A.ignoreUser(e, G.cb, i), x(u.Wm.USER_SAFETY_TOOLS_IGNORE));
                    },
                },
                {
                    type: 0,
                    title: y.intl.string(y.t.oDxaKy),
                    subTitle: y.intl.string(y.t.Lj37az),
                    buttonText: A ? y.intl.string(y.t.Hro40y) : y.intl.string(y.t.oDxaKy),
                    variant: "primary",
                    onPress: () => {
                        A
                            ? m()
                            : (0, f.mM)(async () => {
                                  let { default: t } = await n.e(784938).then(n.bind(n, 371185));
                                  return (n) => {
                                      let { transitionState: l, onClose: r } = n;
                                      return (0, s.jsx)(t, {
                                          transitionState: l,
                                          onBlock: g,
                                          onBlockAndReport: O,
                                          onCancel: () => {
                                              (r?.(), x(u.Wm.USER_SAFETY_TOOLS_BLOCK_CANCEL));
                                          },
                                          onClose: r,
                                          userId: e,
                                          channelId: i,
                                      });
                                  };
                              });
                    },
                },
                {
                    type: 0,
                    title: y.intl.string(y.t.X27yhD),
                    subTitle: y.intl.string(y.t["0tydOa"]),
                    buttonText: y.intl.string(y.t.X27yhD),
                    onPress: () => {
                        ((0, f.Oo)(G.V), (0, B.jJ)(S), x(u.Wm.USER_SAFETY_TOOLS_REPORT));
                    },
                },
            ],
            [E, A, x, m, g, O, e, i, S],
        ),
        h = l.useMemo(() => {
            let t = {
                    title: y.intl.string(y.t.ZSbbMJ),
                    subTitle: y.intl.string(y.t.iNcsrW),
                    buttonText: y.intl.string(y.t.rK4Gqv),
                    onPress: () => {
                        ((0, W.A)(G.x7), x(u.Wm.USER_SAFETY_TOOLS_CTL));
                    },
                },
                e = {
                    title: y.intl.string(y.t.ZSbbMJ),
                    subTitle: y.intl.string(y.t.g5uwC5),
                    buttonText: y.intl.string(y.t.rK4Gqv),
                    onPress: () => {
                        ((0, W.A)(G.jR), x(u.Wm.USER_SAFETY_TOOLS_NO_FILTR));
                    },
                },
                n = {
                    title: y.intl.string(y.t.ZSbbMJ),
                    subTitle: y.intl.string(y.t.S9O1ZZ),
                    buttonText: y.intl.string(y.t.rK4Gqv),
                    onPress: () => {
                        ((0, W.A)(G.CL), x(u.Wm.USER_SAFETY_TOOLS_THROUGHLINE));
                    },
                };
            return [
                {
                    type: 0,
                    title: y.intl.string(y.t.syuaPI),
                    subTitle: y.intl.string(y.t.LLBnNk),
                    buttonText: y.intl.string(y.t.rzvzyZ),
                    onPress: () => {
                        ((0, z.A)({ source: V.y.KEYBIND, onClose: f.s7 }), x(u.Wm.USER_SAFETY_TOOLS_VIBING_WUMPUS));
                    },
                },
                {
                    type: 1,
                    title: y.intl.string(y.t["7LgVmt"]),
                    subTitle: y.intl.string(y.t.pwoRjc),
                    onPress: () => {
                        (o(q.SAFETY_TIPS), x(u.Wm.USER_SAFETY_TOOLS_SAFETY_TIPS));
                    },
                },
                { type: 0, ...(T ? t : c ? n : e) },
            ];
        }, [T, c, o, x]),
        j = l.useMemo(
            () => [
                {
                    type: 1,
                    title: y.intl.string(y.t.otdt24),
                    onPress: () => {
                        (o(q.ABOUT_SAFETY_ALERTS), x(u.Wm.USER_SAFETY_TOOLS_ABOUT_SAFETY_ALERTS));
                    },
                },
            ],
            [o, x],
        );
    function C(t) {
        switch (t.type) {
            case 0: {
                let { type: e, title: n, subTitle: i, buttonText: l, onPress: r, disabled: a, variant: o } = t;
                return (0, s.jsx)(
                    J,
                    { type: e, title: n, subTitle: i, buttonText: l, variant: o, onPress: r, disabled: a },
                    n,
                );
            }
            case 1: {
                let { type: e, title: n, subTitle: i, onPress: l } = t;
                return (0, s.jsx)(X, { type: e, title: n, subTitle: i, onPress: l }, n);
            }
            default:
                return (t.type, null);
        }
    }
    return (0, s.jsxs)(p, {
        children: [
            (0, s.jsx)(H, { children: b.map((t) => C(t)) }),
            (0, s.jsx)(H, { children: h.map((t) => C(t)) }),
            (0, s.jsx)(H, { children: j.map((t) => C(t)) }),
        ],
    });
};
var Q = n(889229);
let tt = function () {
    let t = (0, G.RU)();
    return (0, s.jsx)(p, { children: (0, s.jsx)(Q.A, { tips: t, headerText: y.intl.string(y.t["0QSL1C"]) }) });
};
var te = n(102097);
let tn = (t) => {
    let { onClose: e, channelId: n, warningId: i, warningType: _, otherUserId: E, transitionState: A } = t,
        x = null != (0, d.e)(n),
        [g, m] = l.useState(q.ACTIONS),
        O = l.useCallback(
            (t) => {
                (0, u._$)({ channelId: n, warningId: i, warningType: _, senderId: E, cta: t, isNudgeWarning: x });
            },
            [n, i, _, E, x],
        ),
        b = l.useCallback((t) => {
            let { text: e, onClick: n } = t;
            return (0, s.jsx)(a.Q, { onClick: n, text: e, variant: "secondary", textVariant: "body-sm/normal" });
        }, []),
        h = l.useCallback(() => {
            switch (g) {
                case q.SAFETY_TIPS:
                case q.ABOUT_SAFETY_ALERTS:
                    return (0, s.jsx)(b, { text: y.intl.string(y.t["13/7kX"]), onClick: () => m(q.ACTIONS) });
                default:
                    return null;
            }
        }, [g, b]),
        j = l.useCallback(() => {
            switch (g) {
                case q.SAFETY_TIPS:
                    return y.intl.string(y.t.EtNxi6);
                case q.ABOUT_SAFETY_ALERTS:
                    return y.intl.string(y.t.qI14KM);
                default:
                    return y.intl.string(y.t.MAhAp6);
            }
        }, [g]),
        C = l.useCallback(
            (t) => {
                m(t);
            },
            [m],
        );
    return (0, s.jsxs)(r.EO, {
        "data-migration-pending": !0,
        transitionState: A,
        "aria-label": y.intl.string(y.t.eXlt01),
        size: r.rI.SMALL,
        parentComponent: "SafetyToolsModal",
        children: [
            (0, s.jsx)(r.rQ, {
                "data-migration-pending": !0,
                separator: !1,
                className: te.H,
                justify: S.A.Justify.CENTER,
                children: (0, s.jsx)(o.D, { variant: "heading-xl/semibold", children: j() }),
            }),
            (0, s.jsx)(T.Ip, {
                children: (0, s.jsxs)(c.t, {
                    activeSlide: g,
                    width: 440,
                    children: [
                        (0, s.jsx)(c.q, {
                            id: q.ACTIONS,
                            children: (0, s.jsx)($, {
                                otherUserId: E,
                                channelId: n,
                                warningId: i,
                                warningType: _,
                                transitionToSlide: C,
                            }),
                        }),
                        (0, s.jsx)(c.q, {
                            id: q.ABOUT_SAFETY_ALERTS,
                            children: (0, s.jsx)(N, {
                                channelId: n,
                                onClose: () => {
                                    (e(), O(u.Wm.USER_SAFETY_TOOLS_ABOUT_SAFETY_ALERTS_DISMISS));
                                },
                            }),
                        }),
                        (0, s.jsx)(c.q, { id: q.SAFETY_TIPS, children: (0, s.jsx)(tt, {}) }),
                    ],
                }),
            }),
            (0, s.jsxs)(r.jl, {
                "data-migration-pending": !0,
                justify: S.A.Justify.BETWEEN,
                children: [
                    (0, s.jsx)(b, {
                        text: y.intl.string(y.t.cpT0Cq),
                        onClick: () => {
                            (e(), O(u.Wm.USER_SAFETY_TOOLS_DISMISS));
                        },
                    }),
                    h(),
                ],
            }),
        ],
    });
};

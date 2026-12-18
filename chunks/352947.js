i.d(n, { default: () => H });
var e,
    s = i(477900),
    a = i(582128),
    r = i(935462),
    l = i(430690),
    c = i(123292),
    o = i(544231),
    d = i(665909),
    u = i(62617),
    m = i(117816);
function A(t) {
    let { alt: n, ariaLabel: i, ariaHidden: e, role: r, width: l, height: c, className: o, style: d } = t,
        A = a.useMemo(
            () => (0, u.H)({ width: l, height: c, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [l, c, d],
        );
    return (0, s.jsx)("img", {
        style: A,
        src: m.A,
        className: (0, u.Z)(o),
        alt: n,
        "aria-label": i,
        "aria-hidden": e,
        role: r ?? "img",
    });
}
var h = i(43990),
    x = i(855986),
    E = i(287809),
    T = i(427262),
    g = i(534514),
    _ = i(834730),
    S = i(512967);
function O(t) {
    let { heroImage: n, children: i, header: e, description: a } = t;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            void 0 !== n && (0, s.jsx)("div", { className: S.c8, children: n }),
            (0, s.jsxs)(r.$m, {
                "data-migration-pending": !0,
                className: S.rf,
                children: [
                    (0, s.jsxs)("div", {
                        className: S.FS,
                        children: [
                            (0, s.jsx)(g.D, { variant: "heading-xl/semibold", color: "text-strong", children: e }),
                            null != a &&
                                (0, s.jsx)(_.E, {
                                    variant: "body-md/medium",
                                    color: "text-default",
                                    className: S.h_,
                                    children: a,
                                }),
                        ],
                    }),
                    i,
                ],
            }),
        ],
    });
}
var j =
        (((e = {})[(e.INTRO = 0)] = "INTRO"),
        (e[(e.SAFETY_TIPS = 1)] = "SAFETY_TIPS"),
        (e[(e.TAKE_ACTION = 2)] = "TAKE_ACTION"),
        e),
    R = i(146587);
function v(t) {
    let { senderId: n, trackAnalyticsEvent: i, onNavigate: e } = t,
        a = (0, x.bG)([E.default], () => {
            let t = E.default.getUser(n);
            return T.Ay.getName(t);
        });
    return (0, s.jsx)(O, {
        header: R.intl.string(R.t.sSMgC6),
        description: R.intl.formatToPlainString(R.t.q2QrTY, { username: a }),
        heroImage: (0, s.jsx)(A, { alt: R.intl.string(R.t["3QhxXJ"]) }),
        children: (0, s.jsxs)("div", {
            className: S.UD,
            children: [
                (0, s.jsx)(h.$, {
                    text: R.intl.string(R.t["+o4Q7e"]),
                    variant: "primary",
                    fullWidth: !0,
                    onClick: () => {
                        (e(j.TAKE_ACTION), i(d.Wm.USER_TAKEOVER_MODAL_TAKE_ACTION));
                    },
                }),
                (0, s.jsx)(h.$, {
                    text: R.intl.string(R.t.xLkGzP),
                    variant: "secondary",
                    fullWidth: !0,
                    onClick: () => {
                        (e(j.SAFETY_TIPS), i(d.Wm.USER_TAKEOVER_MODAL_SAFETY_TIPS));
                    },
                }),
            ],
        }),
    });
}
var I = i(546);
function f(t) {
    let { alt: n, ariaLabel: i, ariaHidden: e, role: r, width: l, height: c, className: o, style: d } = t,
        m = a.useMemo(
            () => (0, u.H)({ width: l, height: c, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [l, c, d],
        );
    return (0, s.jsx)("img", {
        style: m,
        src: I.A,
        className: (0, u.Z)(o),
        alt: n,
        "aria-label": i,
        "aria-hidden": e,
        role: r ?? "img",
    });
}
var N = i(889229),
    y = i(327337);
function C(t) {
    let {} = t,
        n = (0, y.RU)();
    return (0, s.jsx)(O, {
        heroImage: (0, s.jsx)(f, { alt: R.intl.string(R.t["2mJo21"]) }),
        header: R.intl.string(R.t.eAbVfS),
        children: (0, s.jsx)("div", {
            className: S.lG,
            children: (0, s.jsx)(N.A, { tips: n, headerText: R.intl.string(R.t["0QSL1C"]) }),
        }),
    });
}
var p = i(285796),
    k = i(138134),
    K = i(534890),
    L = i(492366),
    W = i(975807),
    M = i(928658),
    U = i(426190),
    b = i(440121),
    w = i(994500),
    D = i(192311);
function F(t) {
    let { senderId: n, channelId: i, hasReported: e, onReport: r, trackAnalyticsEvent: l } = t,
        c = (0, x.bG)([w.A], () => w.A.isBlocked(n)),
        [o, u] = a.useState(c),
        [m, A] = a.useState(!1),
        E = (0, U.N)(),
        T = (0, U.z)(),
        [g, _] = a.useState(!1),
        j = (0, D.W)(i),
        v = a.useMemo(() => (E ? 0 : T ? 2 : 1), [E, T]),
        I = a.useMemo(() => {
            switch (v) {
                case 0:
                    return R.intl.string(R.t.sZf6cz);
                case 2:
                    return R.intl.string(R.t.HQ2nKl);
                default:
                    return R.intl.string(R.t["65XQar"]);
            }
        }, [v]);
    return (0, s.jsx)(O, {
        header: R.intl.string(R.t["mWO+ys"]),
        description: R.intl.string(R.t.S0XtKF),
        children: (0, s.jsxs)("div", {
            className: S.UD,
            children: [
                (0, s.jsx)(h.$, {
                    text: o ? R.intl.string(R.t.XyHpKH) : R.intl.string(R.t.l4Emac),
                    variant: "primary",
                    fullWidth: !0,
                    icon: p.CircleXIcon,
                    loading: m,
                    onClick: () => {
                        o
                            ? (A(!0),
                              L.A.unblockUser(n, { location: y.Ht }, i, {
                                  onSuccess: () => {
                                      (A(!1), u(!1), b.A.showUnblockSuccessToast(n, i));
                                  },
                                  onError: () => {
                                      (A(!1), b.A.showFailedToast());
                                  },
                              }),
                              l(d.Wm.USER_TAKEOVER_MODAL_UNBLOCK))
                            : (async function () {
                                  (A(!0), l(d.Wm.USER_TAKEOVER_MODAL_BLOCK));
                                  try {
                                      (await L.A.blockUser(n, { location: y.Ht }, i),
                                          u(!0),
                                          b.A.showBlockSuccessToast(n, i));
                                  } catch {
                                  } finally {
                                      A(!1);
                                  }
                              })();
                    },
                }),
                (0, s.jsx)(h.$, {
                    text: e ? R.intl.string(R.t.QvwOJ6) : R.intl.string(R.t["7fHyE6"]),
                    variant: "secondary",
                    fullWidth: !0,
                    icon: k.FlagIcon,
                    onClick: async function () {
                        null != j &&
                            (_(!0),
                            await (0, M.LF)(
                                j,
                                () => {
                                    (b.A.showReportSuccessToast(n, i), r());
                                },
                                () => {
                                    b.A.showFailedToast();
                                },
                            ),
                            _(!1),
                            l(d.Wm.USER_TAKEOVER_MODAL_REPORT));
                    },
                    loading: g,
                    disabled: e,
                }),
                (0, s.jsx)(h.$, {
                    text: I,
                    variant: "secondary",
                    fullWidth: !0,
                    icon: K.ChatIcon,
                    onClick: () => {
                        0 === v
                            ? ((0, W.A)(y.x7), l(d.Wm.USER_TAKEOVER_MODAL_CTL))
                            : 2 === v
                              ? ((0, W.A)(y.CL), l(d.Wm.USER_TAKEOVER_MODAL_THROUGHLINE))
                              : ((0, W.A)(y.jR), l(d.Wm.USER_TAKEOVER_MODAL_NO_FILTR));
                    },
                }),
            ],
        }),
    });
}
var V = i(715918);
let H = (t) => {
    let { warningId: n, warningType: i, senderId: e, modalProps: u, channelId: m } = t,
        [A, h] = a.useState(j.INTRO),
        x = a.useMemo(
            () => ({ channelId: m, senderId: e, warningId: n, warningType: i, isNudgeWarning: !1 }),
            [m, e, n, i],
        );
    a.useEffect(() => {
        (0, d.QF)({ ...x, viewName: d.gN.SAFETY_TAKEOVER_MODAL });
    }, [x]);
    let E = a.useCallback(
            (t) => {
                (0, d._$)({ ...x, cta: t });
            },
            [x],
        ),
        [T, g] = a.useState(!1);
    function _(t) {
        h(t);
    }
    return (0, s.jsxs)(r.EO, {
        "data-migration-pending": !0,
        transitionState: u.transitionState,
        parentComponent: "InappropriateConversationModal",
        children: [
            (0, s.jsx)("div", {
                className: V.kL,
                children: (0, s.jsxs)(l.t, {
                    width: 440,
                    activeSlide: A,
                    centered: !1,
                    overflow: "visible",
                    contentDisplay: "flex",
                    children: [
                        (0, s.jsx)(l.q, {
                            id: j.INTRO,
                            children: (0, s.jsx)(v, {
                                warningId: n,
                                senderId: e,
                                trackAnalyticsEvent: E,
                                onNavigate: _,
                            }),
                        }),
                        (0, s.jsx)(l.q, {
                            id: j.SAFETY_TIPS,
                            children: (0, s.jsx)(C, { warningId: n, senderId: e, trackAnalyticsEvent: E }),
                        }),
                        (0, s.jsx)(l.q, {
                            id: j.TAKE_ACTION,
                            children: (0, s.jsx)(F, {
                                warningId: n,
                                senderId: e,
                                trackAnalyticsEvent: E,
                                channelId: m,
                                hasReported: T,
                                onReport: function () {
                                    g(!0);
                                },
                            }),
                        }),
                    ],
                }),
            }),
            (0, s.jsxs)(r.jl, {
                "data-migration-pending": !0,
                className: V.qr,
                children: [
                    (0, s.jsx)(c.Q, {
                        variant: "secondary",
                        size: "sm",
                        text: R.intl.string(R.t.cpT0Cq),
                        onClick: function () {
                            (u.onClose(), (0, o.xi)(m, [n]), E(d.Wm.USER_TAKEOVER_MODAL_DISMISS));
                        },
                        textVariant: "body-sm/normal",
                    }),
                    A !== j.INTRO &&
                        (0, s.jsx)(c.Q, {
                            variant: "secondary",
                            size: "sm",
                            text: R.intl.string(R.t["13/7kX"]),
                            textVariant: "body-sm/normal",
                            onClick: () => _(j.INTRO),
                        }),
                ],
            }),
        ],
    });
};

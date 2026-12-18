n.d(i, { default: () => H });
var e,
    s = n(477900),
    a = n(582128),
    r = n(935462),
    l = n(430690),
    c = n(123292),
    o = n(544231),
    d = n(665909),
    h = n(62617),
    u = n(117816);
function m(t) {
    let { alt: i, ariaLabel: n, ariaHidden: e, role: r, width: l, height: c, className: o, style: d } = t,
        m = a.useMemo(
            () => (0, h.H)({ width: l, height: c, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [l, c, d],
        );
    return (0, s.jsx)("img", {
        style: m,
        src: u.A,
        className: (0, h.Z)(o),
        alt: i,
        "aria-label": n,
        "aria-hidden": e,
        role: r ?? "img",
    });
}
m.asset = { kind: "illustration", width: 288, height: 162 };
var A = n(43990),
    x = n(855986),
    g = n(287809),
    E = n(427262),
    T = n(534514),
    _ = n(834730),
    S = n(512967);
function O(t) {
    let { heroImage: i, children: n, header: e, description: a } = t;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            void 0 !== i && (0, s.jsx)("div", { className: S.c8, children: i }),
            (0, s.jsxs)(r.$m, {
                "data-migration-pending": !0,
                className: S.rf,
                children: [
                    (0, s.jsxs)("div", {
                        className: S.FS,
                        children: [
                            (0, s.jsx)(T.D, { variant: "heading-xl/semibold", color: "text-strong", children: e }),
                            null != a &&
                                (0, s.jsx)(_.E, {
                                    variant: "body-md/medium",
                                    color: "text-default",
                                    className: S.h_,
                                    children: a,
                                }),
                        ],
                    }),
                    n,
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
    R = n(146587);
function v(t) {
    let { senderId: i, trackAnalyticsEvent: n, onNavigate: e } = t,
        a = (0, x.bG)([g.default], () => {
            let t = g.default.getUser(i);
            return E.Ay.getName(t);
        });
    return (0, s.jsx)(O, {
        header: R.intl.string(R.t.sSMgC6),
        description: R.intl.formatToPlainString(R.t.q2QrTY, { username: a }),
        heroImage: (0, s.jsx)(m, { alt: R.intl.string(R.t["3QhxXJ"]) }),
        children: (0, s.jsxs)("div", {
            className: S.UD,
            children: [
                (0, s.jsx)(A.$, {
                    text: R.intl.string(R.t["+o4Q7e"]),
                    variant: "primary",
                    fullWidth: !0,
                    onClick: () => {
                        (e(j.TAKE_ACTION), n(d.Wm.USER_TAKEOVER_MODAL_TAKE_ACTION));
                    },
                }),
                (0, s.jsx)(A.$, {
                    text: R.intl.string(R.t.xLkGzP),
                    variant: "secondary",
                    fullWidth: !0,
                    onClick: () => {
                        (e(j.SAFETY_TIPS), n(d.Wm.USER_TAKEOVER_MODAL_SAFETY_TIPS));
                    },
                }),
            ],
        }),
    });
}
var I = n(546);
function f(t) {
    let { alt: i, ariaLabel: n, ariaHidden: e, role: r, width: l, height: c, className: o, style: d } = t,
        u = a.useMemo(
            () => (0, h.H)({ width: l, height: c, intrinsicWidth: 288, intrinsicHeight: 162, style: d }),
            [l, c, d],
        );
    return (0, s.jsx)("img", {
        style: u,
        src: I.A,
        className: (0, h.Z)(o),
        alt: i,
        "aria-label": n,
        "aria-hidden": e,
        role: r ?? "img",
    });
}
f.asset = { kind: "illustration", width: 288, height: 162 };
var N = n(889229),
    y = n(327337);
function C(t) {
    let {} = t,
        i = (0, y.RU)();
    return (0, s.jsx)(O, {
        heroImage: (0, s.jsx)(f, { alt: R.intl.string(R.t["2mJo21"]) }),
        header: R.intl.string(R.t.eAbVfS),
        children: (0, s.jsx)("div", {
            className: S.lG,
            children: (0, s.jsx)(N.A, { tips: i, headerText: R.intl.string(R.t["0QSL1C"]) }),
        }),
    });
}
var p = n(285796),
    k = n(138134),
    K = n(534890),
    L = n(492366),
    w = n(975807),
    W = n(928658),
    M = n(426190),
    U = n(440121),
    b = n(994500),
    D = n(192311);
function F(t) {
    let { senderId: i, channelId: n, hasReported: e, onReport: r, trackAnalyticsEvent: l } = t,
        c = (0, x.bG)([b.A], () => b.A.isBlocked(i)),
        [o, h] = a.useState(c),
        [u, m] = a.useState(!1),
        g = (0, M.N)(),
        E = (0, M.z)(),
        [T, _] = a.useState(!1),
        j = (0, D.W)(n),
        v = a.useMemo(() => (g ? 0 : E ? 2 : 1), [g, E]),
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
                (0, s.jsx)(A.$, {
                    text: o ? R.intl.string(R.t.XyHpKH) : R.intl.string(R.t.l4Emac),
                    variant: "primary",
                    fullWidth: !0,
                    icon: p.CircleXIcon,
                    loading: u,
                    onClick: () => {
                        o
                            ? (m(!0),
                              L.A.unblockUser(i, { location: y.Ht }, n, {
                                  onSuccess: () => {
                                      (m(!1), h(!1), U.A.showUnblockSuccessToast(i, n));
                                  },
                                  onError: () => {
                                      (m(!1), U.A.showFailedToast());
                                  },
                              }),
                              l(d.Wm.USER_TAKEOVER_MODAL_UNBLOCK))
                            : (async function () {
                                  (m(!0), l(d.Wm.USER_TAKEOVER_MODAL_BLOCK));
                                  try {
                                      (await L.A.blockUser(i, { location: y.Ht }, n),
                                          h(!0),
                                          U.A.showBlockSuccessToast(i, n));
                                  } catch {
                                  } finally {
                                      m(!1);
                                  }
                              })();
                    },
                }),
                (0, s.jsx)(A.$, {
                    text: e ? R.intl.string(R.t.QvwOJ6) : R.intl.string(R.t["7fHyE6"]),
                    variant: "secondary",
                    fullWidth: !0,
                    icon: k.FlagIcon,
                    onClick: async function () {
                        null != j &&
                            (_(!0),
                            await (0, W.LF)(
                                j,
                                () => {
                                    (U.A.showReportSuccessToast(i, n), r());
                                },
                                () => {
                                    U.A.showFailedToast();
                                },
                            ),
                            _(!1),
                            l(d.Wm.USER_TAKEOVER_MODAL_REPORT));
                    },
                    loading: T,
                    disabled: e,
                }),
                (0, s.jsx)(A.$, {
                    text: I,
                    variant: "secondary",
                    fullWidth: !0,
                    icon: K.ChatIcon,
                    onClick: () => {
                        0 === v
                            ? ((0, w.A)(y.x7), l(d.Wm.USER_TAKEOVER_MODAL_CTL))
                            : 2 === v
                              ? ((0, w.A)(y.CL), l(d.Wm.USER_TAKEOVER_MODAL_THROUGHLINE))
                              : ((0, w.A)(y.jR), l(d.Wm.USER_TAKEOVER_MODAL_NO_FILTR));
                    },
                }),
            ],
        }),
    });
}
var V = n(715918);
let H = (t) => {
    let { warningId: i, warningType: n, senderId: e, modalProps: h, channelId: u } = t,
        [m, A] = a.useState(j.INTRO),
        x = a.useMemo(
            () => ({ channelId: u, senderId: e, warningId: i, warningType: n, isNudgeWarning: !1 }),
            [u, e, i, n],
        );
    a.useEffect(() => {
        (0, d.QF)({ ...x, viewName: d.gN.SAFETY_TAKEOVER_MODAL });
    }, [x]);
    let g = a.useCallback(
            (t) => {
                (0, d._$)({ ...x, cta: t });
            },
            [x],
        ),
        [E, T] = a.useState(!1);
    function _(t) {
        A(t);
    }
    return (0, s.jsxs)(r.EO, {
        "data-migration-pending": !0,
        transitionState: h.transitionState,
        parentComponent: "InappropriateConversationModal",
        children: [
            (0, s.jsx)("div", {
                className: V.kL,
                children: (0, s.jsxs)(l.t, {
                    width: 440,
                    activeSlide: m,
                    centered: !1,
                    overflow: "visible",
                    contentDisplay: "flex",
                    children: [
                        (0, s.jsx)(l.q, {
                            id: j.INTRO,
                            children: (0, s.jsx)(v, {
                                warningId: i,
                                senderId: e,
                                trackAnalyticsEvent: g,
                                onNavigate: _,
                            }),
                        }),
                        (0, s.jsx)(l.q, {
                            id: j.SAFETY_TIPS,
                            children: (0, s.jsx)(C, { warningId: i, senderId: e, trackAnalyticsEvent: g }),
                        }),
                        (0, s.jsx)(l.q, {
                            id: j.TAKE_ACTION,
                            children: (0, s.jsx)(F, {
                                warningId: i,
                                senderId: e,
                                trackAnalyticsEvent: g,
                                channelId: u,
                                hasReported: E,
                                onReport: function () {
                                    T(!0);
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
                            (h.onClose(), (0, o.xi)(u, [i]), g(d.Wm.USER_TAKEOVER_MODAL_DISMISS));
                        },
                        textVariant: "body-sm/normal",
                    }),
                    m !== j.INTRO &&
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

var n = t(477900),
    r = t(582128),
    s = t(935462),
    i = t(834730),
    l = t(534514),
    c = t(43990),
    o = t(811893),
    d = t(73153),
    m = t(235986),
    u = t(626584),
    N = t(129230),
    x = t(936525),
    h = t(277657),
    p = t(52643),
    C = t(652215),
    j = t(146587),
    g = t(844768);
let b = new u.A("TwoWayLink");
t.d(
    e,
    {},
    {
        b: function (a) {
            let {
                    platformType: e,
                    isWaitingForConnection: t,
                    onWaitingForConnection: u,
                    expectedCallbackState: E,
                    onAuthToken: v,
                    onError: _,
                    onClose: A,
                    img: f,
                    title: k,
                    body: w,
                    redirectDestination: I,
                } = a,
                T = r.useCallback(async () => {
                    let a;
                    try {
                        a = await (0, h.V)(e);
                    } catch (a) {
                        (b.error("Error opening provider authorize page", a),
                            N.default.track(C.HAw.ACCOUNT_LINK_FAILED, {
                                current_step: t ? p.N.PRE_CONNECT_WAITING : p.N.PRE_CONNECT,
                                platform_type: e,
                                status_code: a.status?.toString(),
                                error_code: a.body?.code,
                            }),
                            _());
                        return;
                    }
                    u?.(a);
                }, [e, t, _, u]),
                y = r.useCallback(
                    (a) => {
                        let { callbackCode: t, callbackState: n } = a;
                        n !== E
                            ? b.warn(`${e} link: received mismatching callback state!`)
                            : v({ callbackCode: t, callbackState: n });
                    },
                    [e, E, v],
                );
            return (
                r.useEffect(
                    () => (
                        d.h.subscribe("USER_CONNECTIONS_LINK_CALLBACK", y),
                        () => {
                            d.h.unsubscribe("USER_CONNECTIONS_LINK_CALLBACK", y);
                        }
                    ),
                    [y],
                ),
                (0, n.jsxs)(x.A, {
                    children: [
                        (0, n.jsxs)(s.rQ, {
                            "data-migration-pending": !0,
                            direction: m.A.Direction.VERTICAL,
                            className: g.wx,
                            separator: !1,
                            children: [
                                (0, n.jsx)(i.E, {
                                    className: g.u1,
                                    variant: "body-xs/semibold",
                                    color: "text-default",
                                    children: j.intl.format(j.t.fHz6eR, { number: 1, total: 2 }),
                                }),
                                (0, n.jsxs)("div", { className: g.bm, children: [f, " "] }),
                                (0, n.jsx)(l.D, { className: g.DD, variant: "heading-xl/semibold", children: k }),
                                null != A &&
                                    (0, n.jsx)(s.s_, { "data-migration-pending": !0, className: g.b, onClick: A }),
                            ],
                        }),
                        (0, n.jsxs)(s.$m, {
                            "data-migration-pending": !0,
                            className: g.rf,
                            scrollbarGutter: !1,
                            children: [
                                (0, n.jsx)(i.E, {
                                    tag: "p",
                                    variant: "body-md/normal",
                                    color: "text-default",
                                    children: w,
                                }),
                                !t &&
                                    null != I &&
                                    (0, n.jsx)(i.E, {
                                        tag: "p",
                                        variant: "body-sm/normal",
                                        color: "text-default",
                                        children: j.intl.format(j.t.XhlYYn, { redirectUrl: I }),
                                    }),
                            ],
                        }),
                        (0, n.jsx)(s.jl, {
                            "data-migration-pending": !0,
                            className: g.qr,
                            children: (0, n.jsx)(c.$, {
                                variant: t ? "secondary" : "primary",
                                text: j.intl.format(t ? j.t["8Laby+"] : j.t["6623tt"], {
                                    popoutWindowIcon: {},
                                    popoutWindowIconHook: () =>
                                        (0, n.jsx)(o.WindowLaunchIcon, {
                                            color: "currentColor",
                                            className: g.LE,
                                            size: "xs",
                                        }),
                                }),
                                onClick: T,
                                fullWidth: !0,
                            }),
                        }),
                    ],
                })
            );
        },
    },
);

var n = t(477900),
    r = t(582128),
    s = t(284009),
    i = t.n(s),
    l = t(935462),
    c = t(834730),
    o = t(43990),
    d = t(77468),
    m = t(235986),
    u = t(626584),
    N = t(610056),
    x = t(129230),
    h = t(936525),
    p = t(52643),
    C = t(652215),
    j = t(792996),
    g = t(844768);
let b = new u.A("TwoWayLinkDiscordConsentWeb");
t.d(
    e,
    {},
    {
        W: function (a) {
            let {
                    platformType: e,
                    clientId: t,
                    scopes: s,
                    authToken: u,
                    onContinue: E,
                    onError: v,
                    onClose: _,
                    redirectUri: A,
                } = a,
                [f, k] = r.useState(!1),
                w = r.useCallback(
                    async (a) => {
                        let t,
                            n,
                            r,
                            { location: s } = a,
                            { callbackCode: i, callbackState: l } = u;
                        try {
                            t = await d.A.completeTwoWayLink(e, s, i, l);
                        } catch (a) {
                            (b.error(`${e} link error:`, a), (n = a.body?.code), (r = a.status));
                        }
                        null != t
                            ? E()
                            : (x.default.track(C.HAw.ACCOUNT_LINK_FAILED, {
                                  current_step: p.N.DISCORD_CONSENT,
                                  platform_type: e,
                                  status_code: r?.toString(),
                                  error_code: n,
                              }),
                              v(n));
                    },
                    [e, u, E, v],
                ),
                {
                    header: I,
                    body: T,
                    appDetails: y,
                    sendAuthorize: D,
                } = (0, N.A)({
                    clientId: t,
                    scopes: s,
                    responseType: "code",
                    callback: w,
                    isTrustedName: !0,
                    isEmbeddedFlow: !0,
                    redirectUri: A,
                    isTwoWayLinkDiscordConsent: !0,
                }),
                L = r.useCallback(() => {
                    (i()(null != D, "sendAuthorize not available"), k(!0), D(!0));
                }, [D]);
            return (0, n.jsxs)(h.A, {
                children: [
                    (0, n.jsxs)(l.rQ, {
                        "data-migration-pending": !0,
                        direction: m.A.Direction.VERTICAL,
                        className: g.wx,
                        separator: !1,
                        children: [
                            (0, n.jsx)(c.E, {
                                className: g.u1,
                                variant: "body-xs/semibold",
                                color: "text-default",
                                children: j.intl.format(j.t.fHz6eR, { number: 2, total: 2 }),
                            }),
                            null != _ && (0, n.jsx)(l.s_, { "data-migration-pending": !0, className: g.b, onClick: _ }),
                        ],
                    }),
                    (0, n.jsxs)(l.$m, {
                        "data-migration-pending": !0,
                        className: g.mB,
                        scrollbarGutter: !1,
                        children: [(0, n.jsx)("div", { className: g.a8, children: I }), T, y],
                    }),
                    (0, n.jsx)(l.jl, {
                        "data-migration-pending": !0,
                        className: g.qr,
                        children: (0, n.jsx)("div", {
                            "data-button-hoisted-classname-wrapper": !0,
                            className: g.wC,
                            children: (0, n.jsx)(o.$, {
                                variant: "primary",
                                text: j.intl.string(j.t.ZN4hkc),
                                loading: f,
                                onClick: L,
                            }),
                        }),
                    }),
                ],
            });
        },
    },
);

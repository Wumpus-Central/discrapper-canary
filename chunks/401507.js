n.d(t, { A: () => L });
var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(935462),
    o = n(462824),
    c = n(315629),
    u = n(305866),
    d = n(566345),
    m = n(805251),
    f = n(534514),
    g = n(834730),
    E = n(43990),
    h = n(398590),
    I = n(523527),
    p = n(976860),
    A = n(129230),
    x = n(676279),
    y = n(463057),
    _ = n(694080),
    j = n(82498),
    N = n(77528),
    C = n(369805),
    S = n(792656),
    b = n(682901),
    v = n(652215),
    O = n(792996),
    T = n(237790),
    R = n(592551);
function L(e) {
    let t,
        {
            title: n,
            description: l,
            analyticsLocationSection: L,
            upsellViewedTrackingData: P,
            onClose: k,
            onDisplay: M,
            onUpsellClicked: w,
            isEmojiPickerOverlay: D = !1,
            graphic: U,
            useNitroGradient: G = !1,
        } = e;
    s.useEffect(() => {
        (A.default.track(v.HAw.PREMIUM_UPSELL_VIEWED, P),
            (0, _.sq)(v.U7l.PREMIUM_UPSELL_VIEWED, P.location_stack, () =>
                (0, j.uq)(P.type, P.has_premium_stream_fps, P.has_premium_stream_resolution),
            ),
            M?.());
    }, [M, P]);
    let F = (0, N.V)(),
        K = s.useCallback(() => (0, y.LE)(F, b.pe.TIER_2) ?? O.intl.string(O.t.pj0XBN), [F]),
        J = (0, C.A)(b.pe.TIER_2);
    return (
        (t = D
            ? (0, x.TM)()
                ? "https://cdn.discordapp.com/assets/content/c0f100da7d39f5e84ae361150c05077f9ca94ea62d0f7dd086ba1aa8fe17ae68.mov"
                : "https://cdn.discordapp.com/assets/content/75e94ffcd07b3b84cdd4305c93b43b3c94bf3ae56ace551f59b8dba7f3616c1c.webm"
            : (0, x.TM)()
              ? "https://cdn.discordapp.com/assets/content/f1a56c8da8561a47006a76435c179b24321640c79e997c64a71ef7a84c960829.mov"
              : "https://cdn.discordapp.com/assets/content/c6188b952b5f1901da6986f4f06d690db24c805dfed5df35db3537ed5efb35a5.webm"),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(o.p, { onClick: k, isVisible: !0 }),
                (0, i.jsx)(c.h, {
                    color: D || G ? "nitro-pink" : "green",
                    className: T.kL,
                    children: (0, i.jsxs)(u.l, {
                        "aria-label": n,
                        className: T.r3,
                        children: [
                            (0, i.jsxs)("div", {
                                className: T.Qs,
                                children: [
                                    (0, i.jsx)(a.s_, { "data-migration-pending": !0, onClick: k, className: T.b }),
                                    (0, i.jsxs)("div", {
                                        className: T.hQ,
                                        children: [
                                            (0, i.jsx)("div", {
                                                className: R.headerGraphic,
                                                children:
                                                    U ??
                                                    (0, i.jsx)(d.v, { type: "video", src: t, loop: !0, loopAt: 5 }),
                                            }),
                                            null != J && (0, i.jsx)(m.E, { type: { text: J }, variant: "primary" }),
                                            (0, i.jsx)(f.D, {
                                                className: r()(T.DD, { [T.GU]: null != J }),
                                                variant: "heading-xl/semibold",
                                                color: "text-strong",
                                                children: n,
                                            }),
                                            (0, i.jsx)(g.E, {
                                                variant: "body-md/medium",
                                                color: "text-subtle",
                                                className: T.rf,
                                                children: l,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, i.jsx)("div", {
                                className: T.qr,
                                children: (0, i.jsxs)("div", {
                                    className: T.UD,
                                    children: [
                                        (0, i.jsx)(E.$, {
                                            variant: "secondary",
                                            onClick: function () {
                                                (A.default.track(v.HAw.PREMIUM_PROMOTION_OPENED, {
                                                    location_section: L,
                                                    location_object: v.ZSU.NAVIGATION_LINK,
                                                }),
                                                    w?.(),
                                                    (0, I.A)(),
                                                    k(),
                                                    (0, h.jH)(),
                                                    (0, p.pX)(v.BVt.APPLICATION_STORE));
                                            },
                                            text: O.intl.string(O.t.ZnqyZ2),
                                            fullWidth: !0,
                                        }),
                                        (0, i.jsx)(S.A, {
                                            premiumModalAnalyticsLocation: { section: L, object: v.ZSU.BUTTON_CTA },
                                            subscriptionTier: b.pe.TIER_2,
                                            onClick: () => {
                                                (k(), w?.());
                                            },
                                            defaultTextOverride: K(),
                                            fullWidth: !0,
                                        }),
                                    ],
                                }),
                            }),
                        ],
                    }),
                }),
            ],
        })
    );
}

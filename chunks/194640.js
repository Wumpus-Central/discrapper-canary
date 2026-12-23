n.d(t, { A: () => W });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(14877),
    o = n(855986),
    u = n(866665),
    c = n(403581),
    d = n(123292),
    h = n(834730),
    f = n(140735),
    m = n(793574),
    p = n(688810),
    g = n(135621),
    x = n(968969),
    S = n(287809),
    E = n(927578),
    y = n(192308),
    A = n(939249),
    C = n(404374),
    I = n(694080),
    b = n(82498),
    N = n(734057),
    v = n(309010),
    T = n(129230),
    k = n(331322),
    _ = n(465794),
    j = n(326616),
    R = n(652215),
    O = n(682901),
    P = n(146587),
    L = n(38134);
function w(e) {
    let { className: t, onLearnMore: n } = e,
        i = (0, j.A)({ location: "message_length_banner_cta", fallback: P.intl.string(P.t.pj0XBN) });
    return (0, l.jsx)("div", {
        className: s()(L.v, t),
        children: (0, l.jsxs)(k.B, {
            direction: "horizontal",
            align: "center",
            gap: 16,
            children: [
                (0, l.jsx)(h.E, {
                    variant: "body-sm/normal",
                    className: L.Q,
                    children: P.intl.format(P.t.dDIU0a, { onLearnMore: n }),
                }),
                (0, l.jsx)(_.A, {
                    size: "sm",
                    subscriptionTier: O.pe.TIER_2,
                    premiumModalAnalyticsLocation: { section: R.JJy.CHANNEL_TEXT_AREA },
                    buttonTextOverride: i,
                }),
            ],
        }),
    });
}
var D = n(845210);
function M() {
    (0, y.mM)(async () => {
        let { default: e } = await Promise.all([n.e(235257), n.e(66920)]).then(n.bind(n, 220763));
        return (t) => (0, l.jsx)(e, { ...t });
    });
}
function U(e) {
    let { className: t, iconOnly: n } = e,
        r = x.at.useConfig({ location: "message_length_composer_banner" }, { autoTrackExposure: !n }),
        a = (0, o.bG)([v.Ay, N.A], () => {
            let e = N.A.getChannel(v.Ay.getChannelId());
            return e?.isPrivate() ? R.liQ.DM_CHANNEL : R.liQ.GUILD_CHANNEL;
        }),
        { analyticsLocations: d } = (0, p.Ay)(m.A.PREMIUM_UPSELL);
    return (i.useEffect(() => {
        (T.default.track(R.HAw.PREMIUM_UPSELL_VIEWED, {
            type: "longer messages inline",
            location: { location_page: a, location_section: R.JJy.CHANNEL_TEXT_AREA },
            location_stack: d,
        }),
            (0, I.sq)(R.U7l.PREMIUM_UPSELL_VIEWED, d, () => (0, b.uq)("longer messages inline")));
    }, [a, d]),
    r && !n)
        ? (0, l.jsx)(w, { className: t, onLearnMore: M })
        : n
          ? (0, l.jsx)(A.D, {
                className: D.e7,
                onClick: () => M(),
                children: (0, l.jsx)(u.m, {
                    text: P.intl.string(P.t["+eFIjX"]),
                    position: "top",
                    children: (0, l.jsx)(c.NitroWheelIcon, { size: "md", color: "currentColor", className: D.M2 }),
                }),
            })
          : (0, l.jsxs)("div", {
                className: s()(D.zr, t),
                children: [
                    (0, l.jsx)(c.NitroWheelIcon, { size: "md", className: D.M2, color: C.k0.PREMIUM_TIER_2 }),
                    (0, l.jsx)(h.E, {
                        className: D.Qq,
                        variant: "body-sm/normal",
                        children: P.intl.format(P.t.BNAIBU, { onLearnMore: M }),
                    }),
                ],
            });
}
var V = n(263582),
    F = n(412028);
function W(e) {
    let {
            type: t,
            textValue: n,
            maxCharacterCount: i,
            showRemainingCharsAfterCount: r,
            className: y,
            onSelectOverflow: A,
        } = e,
        C = x.at.useConfig({ location: "message_length_composer_layout" }, { autoTrackExposure: !1 }),
        I = (0, o.bG)([S.default], () => E.Ay.canUseIncreasedMessageLength(S.default.getCurrentUser())),
        b = (0, g.A)(),
        N = i ?? b,
        v = r ?? i ?? b / 10,
        T = n.length,
        k = null != t.upsellLongMessages && (T ?? 0) > 2e3 && I,
        _ = null != t.upsellLongMessages && !I,
        j = N - T,
        R = j > v;
    (0, a.$)({ currentLength: T, maxLength: N, message: P.intl.string(P.t.c2Jqed) });
    let O =
            0 === j
                ? P.intl.string(P.t.tU6YQ7)
                : j > 0
                  ? P.intl.formatToPlainString(P.t.qH8uFW, { count: j })
                  : P.intl.string(P.t.YSRIqa),
        { analyticsLocations: L } = (0, p.Ay)(m.A.CHARACTER_COUNT),
        { isVisible: w } = (0, V.A)({ type: t, textValue: n, maxCharacterCount: i, showRemainingCharsAfterCount: r });
    if (!w) return null;
    let D = j >= 0;
    return (0, l.jsx)(p.f5, {
        value: L,
        children: (0, l.jsxs)("div", {
            className: s()(y, F.Dq, { [F.N4]: C && _ && !R && !t.upsellLongMessages?.iconOnly }),
            children: [
                (0, l.jsxs)("div", {
                    className: F.SW,
                    children: [
                        k && D
                            ? (0, l.jsx)(u.m, {
                                  text: P.intl.formatToPlainString(P.t.vcvHa0, { maxLength: N }),
                                  position: "top",
                                  children: (0, l.jsx)(c.NitroWheelIcon, {
                                      size: "md",
                                      color: "currentColor",
                                      className: F.y,
                                  }),
                              })
                            : null,
                        R
                            ? null
                            : (0, l.jsx)(u.m, {
                                  text: O,
                                  position: "top",
                                  children:
                                      D || null == A
                                          ? (0, l.jsx)(h.E, {
                                                variant: "body-sm/semibold",
                                                tabularNumbers: !0,
                                                "aria-hidden": !0,
                                                color: D ? "text-default" : "text-feedback-critical",
                                                children: j,
                                            })
                                          : (0, l.jsx)(d.Q, {
                                                variant: "critical",
                                                textVariant: "body-sm/semibold",
                                                text: String(j),
                                                "aria-label": P.intl.formatToPlainString(P.t.t3256f, { count: j }),
                                                onClick: A,
                                            }),
                              }),
                    ],
                }),
                (0, l.jsx)(f.A, { "aria-live": "polite", children: P.intl.format(P.t.qH8uFW, { count: j }) }),
                _ && !R
                    ? (0, l.jsx)(U, { className: F.UX, iconOnly: t.upsellLongMessages?.iconOnly || !1, remaining: j })
                    : null,
            ],
        }),
    });
}

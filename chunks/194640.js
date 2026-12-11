n.d(t, { A: () => F });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(14877),
    o = n(855986),
    u = n(866665),
    c = n(403581),
    d = n(834730),
    h = n(140735),
    f = n(793574),
    m = n(688810),
    p = n(135621),
    g = n(968969),
    x = n(287809),
    S = n(927578),
    E = n(192308),
    y = n(939249),
    A = n(404374),
    C = n(694080),
    I = n(82498),
    b = n(734057),
    v = n(309010),
    N = n(129230),
    k = n(331322),
    T = n(465794),
    j = n(326616),
    _ = n(652215),
    R = n(682901),
    O = n(146587),
    P = n(38134);
function w(e) {
    let { className: t, onLearnMore: n } = e,
        i = (0, j.A)({ location: "message_length_banner_cta", fallback: O.intl.string(O.t.pj0XBN) });
    return (0, l.jsx)("div", {
        className: s()(P.v, t),
        children: (0, l.jsxs)(k.B, {
            direction: "horizontal",
            align: "center",
            gap: 16,
            children: [
                (0, l.jsx)(d.E, {
                    variant: "body-sm/normal",
                    className: P.Q,
                    children: O.intl.format(O.t.dDIU0a, { onLearnMore: n }),
                }),
                (0, l.jsx)(T.A, {
                    size: "sm",
                    subscriptionTier: R.pe.TIER_2,
                    premiumModalAnalyticsLocation: { section: _.JJy.CHANNEL_TEXT_AREA },
                    buttonTextOverride: i,
                }),
            ],
        }),
    });
}
var L = n(845210);
function D() {
    (0, E.mM)(async () => {
        let { default: e } = await Promise.all([n.e(235257), n.e(66920)]).then(n.bind(n, 220763));
        return (t) => (0, l.jsx)(e, { ...t });
    });
}
function M(e) {
    let { className: t, iconOnly: n } = e,
        r = g.at.useConfig({ location: "message_length_composer_banner" }, { autoTrackExposure: !n }),
        a = (0, o.bG)([v.Ay, b.A], () => {
            let e = b.A.getChannel(v.Ay.getChannelId());
            return e?.isPrivate() ? _.liQ.DM_CHANNEL : _.liQ.GUILD_CHANNEL;
        }),
        { analyticsLocations: h } = (0, m.Ay)(f.A.PREMIUM_UPSELL);
    return (i.useEffect(() => {
        (N.default.track(_.HAw.PREMIUM_UPSELL_VIEWED, {
            type: "longer messages inline",
            location: { location_page: a, location_section: _.JJy.CHANNEL_TEXT_AREA },
            location_stack: h,
        }),
            (0, C.sq)(_.U7l.PREMIUM_UPSELL_VIEWED, h, () => (0, I.uq)("longer messages inline")));
    }, [a, h]),
    r && !n)
        ? (0, l.jsx)(w, { className: t, onLearnMore: D })
        : n
          ? (0, l.jsx)(y.D, {
                className: L.e7,
                onClick: () => D(),
                children: (0, l.jsx)(u.m, {
                    text: O.intl.string(O.t["+eFIjX"]),
                    position: "top",
                    children: (0, l.jsx)(c.NitroWheelIcon, { size: "md", color: "currentColor", className: L.M2 }),
                }),
            })
          : (0, l.jsxs)("div", {
                className: s()(L.zr, t),
                children: [
                    (0, l.jsx)(c.NitroWheelIcon, { size: "md", className: L.M2, color: A.k0.PREMIUM_TIER_2 }),
                    (0, l.jsx)(d.E, {
                        className: L.Qq,
                        variant: "body-sm/normal",
                        children: O.intl.format(O.t.BNAIBU, { onLearnMore: D }),
                    }),
                ],
            });
}
var U = n(263582),
    V = n(412028);
function F(e) {
    let { type: t, textValue: n, maxCharacterCount: i, showRemainingCharsAfterCount: r, className: E } = e,
        y = g.at.useConfig({ location: "message_length_composer_layout" }, { autoTrackExposure: !1 }),
        A = (0, o.bG)([x.default], () => S.Ay.canUseIncreasedMessageLength(x.default.getCurrentUser())),
        C = (0, p.A)(),
        I = i ?? C,
        b = r ?? i ?? C / 10,
        v = n.length,
        N = null != t.upsellLongMessages && (v ?? 0) > 2e3 && A,
        k = null != t.upsellLongMessages && !A,
        T = I - v,
        j = T > b;
    (0, a.$)({ currentLength: v, maxLength: I, message: O.intl.string(O.t.c2Jqed) });
    let _ =
            0 === T
                ? O.intl.string(O.t.tU6YQ7)
                : T > 0
                  ? O.intl.formatToPlainString(O.t.qH8uFW, { count: T })
                  : O.intl.string(O.t.YSRIqa),
        { analyticsLocations: R } = (0, m.Ay)(f.A.CHARACTER_COUNT),
        { isVisible: P } = (0, U.A)({ type: t, textValue: n, maxCharacterCount: i, showRemainingCharsAfterCount: r });
    if (!P) return null;
    let w = T >= 0;
    return (0, l.jsx)(m.f5, {
        value: R,
        children: (0, l.jsxs)("div", {
            className: s()(E, V.Dq, { [V.N4]: y && k && !j && !t.upsellLongMessages?.iconOnly }),
            children: [
                (0, l.jsxs)("div", {
                    className: V.SW,
                    children: [
                        N && w
                            ? (0, l.jsx)(u.m, {
                                  text: O.intl.formatToPlainString(O.t.vcvHa0, { maxLength: I }),
                                  position: "top",
                                  children: (0, l.jsx)(c.NitroWheelIcon, {
                                      size: "md",
                                      color: "currentColor",
                                      className: V.y,
                                  }),
                              })
                            : null,
                        j
                            ? null
                            : (0, l.jsx)(u.m, {
                                  text: _,
                                  position: "top",
                                  children: (0, l.jsx)(d.E, {
                                      variant: "body-sm/semibold",
                                      tabularNumbers: !0,
                                      "aria-hidden": !0,
                                      color: w ? "text-default" : "text-feedback-critical",
                                      children: T,
                                  }),
                              }),
                    ],
                }),
                (0, l.jsx)(h.A, { "aria-live": "polite", children: O.intl.format(O.t.qH8uFW, { count: T }) }),
                k && !j
                    ? (0, l.jsx)(M, { className: V.UX, iconOnly: t.upsellLongMessages?.iconOnly || !1, remaining: T })
                    : null,
            ],
        }),
    });
}

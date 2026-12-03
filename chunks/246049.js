n.d(t, { A: () => O });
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
    m = n(793574),
    f = n(688810),
    p = n(135621),
    g = n(287809),
    x = n(463057),
    S = n(192308),
    E = n(939249),
    y = n(404374),
    C = n(694080),
    A = n(82498),
    I = n(734057),
    b = n(309010),
    v = n(129230),
    N = n(652215),
    k = n(792996),
    T = n(845210);
function j() {
    (0, S.mM)(async () => {
        let { default: e } = await Promise.all([n.e(235257), n.e(66920)]).then(n.bind(n, 220763));
        return (t) => (0, l.jsx)(e, { ...t });
    });
}
function _(e) {
    let { className: t, iconOnly: n } = e,
        r = (0, o.bG)([b.Ay, I.A], () => {
            let e = I.A.getChannel(b.Ay.getChannelId());
            return e?.isPrivate() ? N.liQ.DM_CHANNEL : N.liQ.GUILD_CHANNEL;
        }),
        { analyticsLocations: a } = (0, f.Ay)(m.A.PREMIUM_UPSELL);
    return (
        i.useEffect(() => {
            (v.default.track(N.HAw.PREMIUM_UPSELL_VIEWED, {
                type: "longer messages inline",
                location: { location_page: r, location_section: N.JJy.CHANNEL_TEXT_AREA },
                location_stack: a,
            }),
                (0, C.sq)(N.U7l.PREMIUM_UPSELL_VIEWED, a, () => (0, A.uq)("longer messages inline")));
        }, [r, a]),
        n
            ? (0, l.jsx)(E.D, {
                  className: T.e7,
                  onClick: () => j(),
                  children: (0, l.jsx)(u.m, {
                      text: k.intl.string(k.t["+eFIjX"]),
                      position: "top",
                      children: (0, l.jsx)(c.NitroWheelIcon, { size: "md", color: "currentColor", className: T.M2 }),
                  }),
              })
            : (0, l.jsxs)("div", {
                  className: s()(T.zr, t),
                  children: [
                      (0, l.jsx)(c.NitroWheelIcon, { size: "md", className: T.M2, color: y.k0.PREMIUM_TIER_2 }),
                      (0, l.jsx)(d.E, {
                          className: T.Qq,
                          variant: "body-sm/normal",
                          children: k.intl.format(k.t.BNAIBU, { onLearnMore: j }),
                      }),
                  ],
              })
    );
}
var R = n(263582),
    w = n(412028);
function O(e) {
    let { type: t, textValue: n, maxCharacterCount: i, showRemainingCharsAfterCount: r, className: S } = e,
        E = (0, o.bG)([g.default], () => x.Ay.canUseIncreasedMessageLength(g.default.getCurrentUser())),
        y = (0, p.A)(),
        C = i ?? y,
        A = r ?? i ?? y / 10,
        I = n.length,
        b = null != t.upsellLongMessages && (I ?? 0) > 2e3 && E,
        v = null != t.upsellLongMessages && !E,
        N = C - I,
        T = N > A;
    (0, a.$)({ currentLength: I, maxLength: C, message: k.intl.string(k.t.c2Jqed) });
    let j =
            0 === N
                ? k.intl.string(k.t.tU6YQ7)
                : N > 0
                  ? k.intl.formatToPlainString(k.t.qH8uFW, { count: N })
                  : k.intl.string(k.t.YSRIqa),
        { analyticsLocations: O } = (0, f.Ay)(m.A.CHARACTER_COUNT),
        { isVisible: P } = (0, R.A)({ type: t, textValue: n, maxCharacterCount: i, showRemainingCharsAfterCount: r });
    if (!P) return null;
    let M = N >= 0;
    return (0, l.jsx)(f.f5, {
        value: O,
        children: (0, l.jsxs)("div", {
            className: s()(S, w.Dq),
            children: [
                (0, l.jsxs)("div", {
                    className: w.SW,
                    children: [
                        b && M
                            ? (0, l.jsx)(u.m, {
                                  text: k.intl.formatToPlainString(k.t.vcvHa0, { maxLength: C }),
                                  position: "top",
                                  children: (0, l.jsx)(c.NitroWheelIcon, {
                                      size: "md",
                                      color: "currentColor",
                                      className: w.y,
                                  }),
                              })
                            : null,
                        T
                            ? null
                            : (0, l.jsx)(u.m, {
                                  text: j,
                                  position: "top",
                                  children: (0, l.jsx)(d.E, {
                                      variant: "body-sm/semibold",
                                      tabularNumbers: !0,
                                      "aria-hidden": !0,
                                      color: M ? "text-default" : "text-feedback-critical",
                                      children: N,
                                  }),
                              }),
                    ],
                }),
                (0, l.jsx)(h.A, { "aria-live": "polite", children: k.intl.format(k.t.qH8uFW, { count: N }) }),
                v && !T
                    ? (0, l.jsx)(_, { className: w.UX, iconOnly: t.upsellLongMessages?.iconOnly || !1, remaining: N })
                    : null,
            ],
        }),
    });
}

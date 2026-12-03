n.d(t, { m: () => k });
var i = n(477900);
n(582128);
var r = n(855986),
    s = n(862482),
    l = n(939249),
    a = n(789645),
    o = n(403581),
    c = n(534514),
    d = n(834730),
    u = n(43990),
    h = n(725807),
    C = n(212168),
    A = n(780964),
    E = n(766075),
    _ = n(287809),
    g = n(463057),
    m = n(24181),
    p = n(503698),
    T = n.n(p),
    N = n(38021),
    f = n(366010),
    I = n(866665),
    x = n(408278),
    S = n(465794),
    O = n(326616),
    v = n(652215),
    U = n(49999),
    L = n(682901),
    R = n(792996),
    j = n(591888);
function D(e) {
    let { markAsDismissed: t } = e,
        { theme: n } = (0, N.wR)(),
        r = (0, O.A)({ location: "custom_call_sound_cta", fallback: R.intl.string(R.t.pj0XBN) });
    return (0, i.jsx)(S.A, {
        size: "sm",
        variantOverride: (0, f.q)(n) ? "primary" : "overlay-primary",
        subscriptionTier: L.pe.TIER_2,
        buttonTextOverride: r,
        premiumModalAnalyticsLocation: { section: v.JJy.SOUNDBOARD_SOUND_PICKER, object: v.ZSU.BUTTON_CTA },
        onSubscribeModalClose: () => t?.(U.i.PRIMARY),
    });
}
function b(e) {
    let { description: t, canUseCustomCallSounds: n, onNavigateToFeature: r, markAsDismissed: s } = e,
        { theme: l } = (0, N.wR)();
    return (0, i.jsxs)("div", {
        className: T()(j.Du, { [j.BB]: (0, f.q)(l), [j.Zt]: null != s }),
        children: [
            null != s
                ? (0, i.jsx)("div", {
                      className: j.VN,
                      children: (0, i.jsx)(I.m, {
                          text: R.intl.string(R.t.cpT0Cq),
                          children: (0, i.jsx)(x.K, {
                              icon: a.XSmallIcon,
                              "aria-label": R.intl.string(R.t.cpT0Cq),
                              size: "sm",
                              variant: "icon-only",
                              onClick: () => s(U.i.DISMISS),
                          }),
                      }),
                  })
                : null,
            (0, i.jsxs)("div", {
                className: j.rd,
                children: [
                    (0, i.jsx)(o.NitroWheelIcon, { size: "xs", color: "currentColor", className: j.ax }),
                    (0, i.jsx)(c.D, {
                        variant: "heading-xs/semibold",
                        color: "text-strong",
                        children: R.intl.string(R.t.dTbAxx),
                    }),
                ],
            }),
            (0, i.jsx)(d.E, { variant: "body-sm/normal", color: "none", className: j.h_, children: t }),
            (0, i.jsx)("div", {
                className: j.lO,
                children: n
                    ? (0, i.jsx)(u.$, { size: "sm", onClick: r, text: R.intl.string(R.t.RzWDqY) })
                    : (0, i.jsx)("div", { className: j.xF, children: (0, i.jsx)(D, { markAsDismissed: s }) }),
            }),
        ],
    });
}
var y = n(316632);
function k(e) {
    var t;
    let { onClose: n, markAsDismissed: p } = e,
        T = m.H.useConfig({ location: "entrance_sound_picker_upsell" }),
        N = (0, r.bG)([_.default], () => _.default.getCurrentUser()),
        f =
            (t = N?.premiumType) === L.PremiumTypes.TIER_2
                ? R.intl.string(R.t.jqO5Qn)
                : null == t
                  ? R.intl.string(R.t.f2qjw5)
                  : R.intl.string(R.t.SblICW),
        I = g.Ay.canUseCustomCallSounds(N);
    function x() {
        ((0, E.openUserSettings)(A.X.SOUNDBOARD_CATEGORY), n?.(), p?.(U.i.PRIMARY));
    }
    return T
        ? (0, i.jsx)(b, { description: f, canUseCustomCallSounds: I, onNavigateToFeature: x, markAsDismissed: p })
        : (0, i.jsxs)(C.A, {
              isShown: !0,
              type: C.i.PREMIUM,
              className: y.ne,
              backgroundClassName: y.u4,
              children: [
                  null != p
                      ? (0, i.jsx)(l.D, {
                            className: y.VN,
                            onClick: () => p?.(U.i.DISMISS),
                            "aria-label": R.intl.string(R.t.cpT0Cq),
                            children: (0, i.jsx)(a.XSmallIcon, { size: "xs", color: "currentColor", className: y.ut }),
                        })
                      : null,
                  (0, i.jsxs)("div", {
                      className: y.ex,
                      children: [
                          (0, i.jsx)(o.NitroWheelIcon, { size: "sm", color: "currentColor", className: y.ax }),
                          (0, i.jsx)(c.D, { variant: "heading-xs/semibold", children: R.intl.string(R.t.dTbAxx) }),
                      ],
                  }),
                  (0, i.jsx)(d.E, { variant: "body-sm/normal", children: f }),
                  I
                      ? (0, i.jsx)(u.$, { onClick: x, text: R.intl.string(R.t.RzWDqY), fullWidth: !0 })
                      : (0, i.jsx)(h.A, {
                            textOptions: { textOverride: R.intl.string(R.t.pj0XBN) },
                            subscriptionTier: L.pe.TIER_2,
                            premiumModalAnalyticsLocation: {
                                section: v.JJy.SOUNDBOARD_SOUND_PICKER,
                                object: v.ZSU.BUTTON_CTA,
                            },
                            color: s.$n.Colors.GREEN,
                            onSubscribeModalClose: () => p?.(U.i.PRIMARY),
                        }),
              ],
          });
}

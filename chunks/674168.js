var i = n(477900),
    r = n(582128),
    s = n(503698),
    l = n.n(s),
    a = n(855986),
    o = n(315629),
    c = n(38021),
    d = n(366010),
    u = n(866665),
    h = n(408278),
    C = n(789645),
    A = n(403581),
    _ = n(534514),
    E = n(834730),
    p = n(43990),
    T = n(465794),
    g = n(326616),
    m = n(780964),
    N = n(766075),
    f = n(287809),
    I = n(927578),
    S = n(652215),
    O = n(49999),
    x = n(682901),
    v = n(792996),
    L = n(316632);
let U = (0, i.jsx)(o.h, { color: "nitro-pink", offsetBottom: -1.25, className: L.D7, "aria-hidden": !0 });
function R(e) {
    let { markAsDismissed: t } = e,
        { theme: n } = (0, c.wR)(),
        r = (0, g.A)({ location: "custom_call_sound_cta", fallback: v.intl.string(v.t.pj0XBN) });
    return (0, i.jsx)(T.A, {
        size: "sm",
        variantOverride: (0, d.q)(n) ? "primary" : "overlay-primary",
        subscriptionTier: x.pe.TIER_2,
        buttonTextOverride: r,
        premiumModalAnalyticsLocation: { section: S.JJy.SOUNDBOARD_SOUND_PICKER, object: S.ZSU.BUTTON_CTA },
        onSubscribeModalClose: () => t?.(O.i.PRIMARY),
    });
}
let D = r.memo(function (e) {
    var t;
    let { onClose: n, markAsDismissed: r } = e,
        { theme: s } = (0, c.wR)(),
        o = (0, a.bG)([f.default], () => f.default.getCurrentUser()),
        T =
            (t = o?.premiumType) === x.PremiumTypes.TIER_2
                ? v.intl.string(v.t.jqO5Qn)
                : null == t
                  ? v.intl.string(v.t.f2qjw5)
                  : v.intl.string(v.t.SblICW),
        g = I.Ay.canUseCustomCallSounds(o);
    return (0, i.jsxs)("div", {
        className: l()(L.Sp, { [L.BB]: (0, d.q)(s), [L.Zt]: null != r }),
        children: [
            U,
            null != r
                ? (0, i.jsx)("div", {
                      className: L.VN,
                      children: (0, i.jsx)(u.m, {
                          text: v.intl.string(v.t.cpT0Cq),
                          children: (0, i.jsx)(h.K, {
                              icon: C.XSmallIcon,
                              "aria-label": v.intl.string(v.t.cpT0Cq),
                              size: "sm",
                              variant: "icon-only",
                              onClick: () => r(O.i.DISMISS),
                          }),
                      }),
                  })
                : null,
            (0, i.jsxs)("div", {
                className: L.ex,
                children: [
                    (0, i.jsx)(A.NitroWheelIcon, { size: "xs", color: "currentColor", className: L.ax }),
                    (0, i.jsx)(_.D, {
                        variant: "heading-xs/semibold",
                        color: "text-strong",
                        children: v.intl.string(v.t.dTbAxx),
                    }),
                ],
            }),
            (0, i.jsx)(E.E, { variant: "body-sm/normal", color: "none", className: L.h_, children: T }),
            (0, i.jsx)("div", {
                className: L.lO,
                children: g
                    ? (0, i.jsx)(p.$, {
                          size: "sm",
                          onClick: function () {
                              ((0, N.openUserSettings)(m.X.SOUNDBOARD_CATEGORY), n?.(), r?.(O.i.PRIMARY));
                          },
                          text: v.intl.string(v.t.RzWDqY),
                      })
                    : (0, i.jsx)("div", { className: L.xF, children: (0, i.jsx)(R, { markAsDismissed: r }) }),
            }),
        ],
    });
});
n.d(t, {}, { m: D });

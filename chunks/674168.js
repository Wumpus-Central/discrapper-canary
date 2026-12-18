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
    E = n(403581),
    A = n(534514),
    _ = n(834730),
    T = n(43990),
    g = n(465794),
    p = n(326616),
    f = n(780964),
    m = n(766075),
    N = n(287809),
    I = n(927578),
    S = n(652215),
    O = n(49999),
    L = n(682901),
    U = n(146587),
    x = n(316632);
let v = (0, i.jsx)(o.h, { color: "nitro-pink", offsetBottom: -1.25, className: x.D7, "aria-hidden": !0 });
function R(e) {
    let { markAsDismissed: t } = e,
        { theme: n } = (0, c.wR)(),
        r = (0, p.A)({ location: "custom_call_sound_cta", fallback: U.intl.string(U.t.pj0XBN) });
    return (0, i.jsx)(g.A, {
        size: "sm",
        variantOverride: (0, d.q)(n) ? "primary" : "overlay-primary",
        subscriptionTier: L.pe.TIER_2,
        buttonTextOverride: r,
        premiumModalAnalyticsLocation: { section: S.JJy.SOUNDBOARD_SOUND_PICKER, object: S.ZSU.BUTTON_CTA },
        onSubscribeModalClose: () => t?.(O.i.PRIMARY),
    });
}
let b = r.memo(function (e) {
    var t;
    let { onClose: n, markAsDismissed: r } = e,
        { theme: s } = (0, c.wR)(),
        o = (0, a.bG)([N.default], () => N.default.getCurrentUser()),
        g =
            (t = o?.premiumType) === L.PremiumTypes.TIER_2
                ? U.intl.string(U.t.jqO5Qn)
                : null == t
                  ? U.intl.string(U.t.f2qjw5)
                  : U.intl.string(U.t.SblICW),
        p = I.Ay.canUseCustomCallSounds(o);
    return (0, i.jsxs)("div", {
        className: l()(x.Sp, { [x.BB]: (0, d.q)(s), [x.Zt]: null != r }),
        children: [
            v,
            null != r
                ? (0, i.jsx)("div", {
                      className: x.VN,
                      children: (0, i.jsx)(u.m, {
                          text: U.intl.string(U.t.cpT0Cq),
                          children: (0, i.jsx)(h.K, {
                              icon: C.XSmallIcon,
                              "aria-label": U.intl.string(U.t.cpT0Cq),
                              size: "sm",
                              variant: "icon-only",
                              onClick: () => r(O.i.DISMISS),
                          }),
                      }),
                  })
                : null,
            (0, i.jsxs)("div", {
                className: x.ex,
                children: [
                    (0, i.jsx)(E.NitroWheelIcon, { size: "xs", color: "currentColor", className: x.ax }),
                    (0, i.jsx)(A.D, {
                        variant: "heading-xs/semibold",
                        color: "text-strong",
                        children: U.intl.string(U.t.dTbAxx),
                    }),
                ],
            }),
            (0, i.jsx)(_.E, { variant: "body-sm/normal", color: "none", className: x.h_, children: g }),
            (0, i.jsx)("div", {
                className: x.lO,
                children: p
                    ? (0, i.jsx)(T.$, {
                          size: "sm",
                          onClick: function () {
                              ((0, m.openUserSettings)(f.WebUserSettings.SOUNDBOARD_CATEGORY), n?.(), r?.(O.i.PRIMARY));
                          },
                          text: U.intl.string(U.t.RzWDqY),
                      })
                    : (0, i.jsx)("div", { className: x.xF, children: (0, i.jsx)(R, { markAsDismissed: r }) }),
            }),
        ],
    });
});
n.d(t, {}, { m: b });

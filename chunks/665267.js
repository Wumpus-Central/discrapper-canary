var i = n(477900),
    s = n(582128),
    l = n(855986),
    r = n(43990),
    a = n(38021),
    o = n(366010),
    u = n(315629),
    c = n(331322),
    d = n(793574),
    g = n(688810),
    m = n(47671),
    A = n(292413),
    h = n(332132),
    E = n(793943),
    S = n(340479),
    f = n(248797),
    p = n(694080),
    b = n(82498),
    x = n(620295),
    T = n(423814),
    I = n(77528),
    _ = n(792656),
    y = n(511484),
    N = n(811611),
    C = n(129230),
    v = n(830543),
    j = n(652215),
    O = n(385803),
    D = n(211824),
    P = n(682901),
    R = n(146587),
    L = n(510081);
function U() {
    ((0, E.nf)(E.HP.CLIENT_THEMES), (0, v.default)());
}
function G() {
    let e = x.R.useConfig({ location: "appearance_theme_trial_cta" }),
        t = (0, T.O)(),
        n = (0, y.U9)(t, P.pe.TIER_2)
            ? R.intl.formatToPlainString(R.t.bkQ4bH, { percent: t?.discount.amount })
            : R.intl.string(R.t.mr4K7D);
    return e
        ? (0, i.jsx)(A.P, { premiumModalAnalyticsLocation: { object: j.ZSU.BUTTON_CTA, objectType: j.btD.BUY } })
        : (0, i.jsx)(_.A, {
              subscriptionTier: P.pe.TIER_2,
              defaultTextOverride: n,
              premiumModalAnalyticsLocation: { object: j.ZSU.BUTTON_CTA, objectType: j.btD.BUY },
              fullWidth: !0,
          });
}
function M() {
    let e = x.R.useConfig({ location: "appearance_theme_trial_actions" }),
        t = (0, l.bG)([m.A], () => m.A.isPreview),
        n = (0, I.V)()?.subscriptionTrial?.skuId === P.pe.TIER_2;
    return t
        ? e
            ? (0, i.jsx)("div", { className: L.gY, children: (0, i.jsx)(G, {}) })
            : n
              ? null
              : (0, i.jsxs)("div", {
                    className: L.gY,
                    children: [
                        (0, i.jsx)(r.$, { variant: "secondary", text: R.intl.string(R.t["E+COuA"]), onClick: U }),
                        (0, i.jsx)(G, {}),
                    ],
                })
        : null;
}
function w(e) {
    let { children: t } = e,
        { theme: n } = (0, a.wR)(),
        r = x.R.useConfig({ location: "appearance_theme_trial_container" }),
        c = (0, l.bG)([m.A], () => m.A.isPreview),
        { analyticsLocations: A } = (0, g.Ay)(d.A.USER_SETTINGS);
    return (s.useEffect(() => {
        c &&
            (C.default.track(j.HAw.PREMIUM_UPSELL_VIEWED, {
                type: P.e.PREMIUM_CLIENT_THEME_TRY_IT_OUT,
                location_stack: A,
            }),
            (0, p.sq)(j.U7l.PREMIUM_UPSELL_VIEWED, A, () => (0, b.uq)(P.e.PREMIUM_CLIENT_THEME_TRY_IT_OUT)));
    }, [c, A]),
    c && r)
        ? (0, o.q)(n)
            ? (0, i.jsx)(u.h, { color: "nitro-pink", className: L.sU, children: t })
            : (0, i.jsx)("div", { className: L.OM, children: t })
        : c
          ? (0, i.jsx)("div", { className: L._$, children: t })
          : t;
}
function V() {
    let e = x.R.useConfig({ location: "appearance_theme_trial_upsell" }),
        t = (0, l.bG)([m.A], () => m.A.isPreview),
        n = (0, I.V)()?.subscriptionTrial?.skuId === P.pe.TIER_2;
    return t && n && !e
        ? (0, i.jsxs)("div", {
              children: [
                  (0, i.jsx)("div", {
                      className: L.c7,
                      children: (0, i.jsx)(r.$, {
                          variant: "secondary",
                          fullWidth: !0,
                          text: R.intl.string(R.t["E+COuA"]),
                          onClick: () => U(),
                      }),
                  }),
                  (0, i.jsx)("div", { className: L.BU }),
                  (0, i.jsx)(N.Ay, { type: P.e.PREMIUM_CLIENT_THEME_SETTINGS_UPSELL, subscriptionTier: P.pe.TIER_2 }),
              ],
          })
        : null;
}
function k() {
    return (0, f.R)() !== D.S9.LOCKED
        ? null
        : (0, i.jsx)(c.B, { padding: { top: 32 }, children: (0, i.jsx)(S.A, { type: h.v0.SETTINGS, isLocked: !0 }) });
}
n.d(
    t,
    {},
    {
        J3: U,
        sB: function () {
            return (0, i.jsx)(h.Ay, {
                type: h.v0.SETTINGS,
                children: (0, i.jsxs)(w, {
                    children: [
                        (0, i.jsx)(h.ew, {
                            renderCTAButtons: () => (0, i.jsx)(M, {}),
                            headingClassName: L.EK,
                            titleTextVariant: "body-md/semibold",
                            titleClassName: L.cI,
                            titleIconClassName: L.Hq,
                        }),
                        (0, i.jsx)(c.B, {
                            direction: "horizontal",
                            wrap: !0,
                            gap: 8,
                            padding: { top: 24 },
                            children: (0, i.jsx)(h.Zg, { disabled: !1, size: O.ni.SIZE_48 }),
                        }),
                        (0, i.jsx)(k, {}),
                        (0, i.jsx)(V, {}),
                    ],
                }),
            });
        },
    },
);

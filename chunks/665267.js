var i = n(477900),
    l = n(582128),
    s = n(855986),
    r = n(43990),
    a = n(38021),
    o = n(366010),
    u = n(315629),
    c = n(331322),
    d = n(793574),
    m = n(688810),
    g = n(47671),
    A = n(292413),
    E = n(270746),
    h = n(793943),
    f = n(340479),
    p = n(248797),
    S = n(694080),
    T = n(82498),
    x = n(620295),
    I = n(423814),
    _ = n(77528),
    b = n(792656),
    y = n(511484),
    N = n(811611),
    C = n(129230),
    v = n(830543),
    j = n(652215),
    O = n(385803),
    P = n(211824),
    D = n(682901),
    R = n(146587),
    L = n(510081);
function G() {
    ((0, h.nf)(h.HP.CLIENT_THEMES), (0, v.default)());
}
function M() {
    let e = x.R.useConfig({ location: "appearance_theme_trial_cta" }),
        t = (0, I.O)(),
        n = (0, y.U9)(t, D.pe.TIER_2)
            ? R.intl.formatToPlainString(R.t.bkQ4bH, { percent: t?.discount.amount })
            : R.intl.string(R.t.mr4K7D);
    return e
        ? (0, i.jsx)(A.P, { premiumModalAnalyticsLocation: { object: j.ZSU.BUTTON_CTA, objectType: j.btD.BUY } })
        : (0, i.jsx)(b.A, {
              subscriptionTier: D.pe.TIER_2,
              defaultTextOverride: n,
              premiumModalAnalyticsLocation: { object: j.ZSU.BUTTON_CTA, objectType: j.btD.BUY },
              fullWidth: !0,
          });
}
function U() {
    let e = x.R.useConfig({ location: "appearance_theme_trial_actions" }),
        t = (0, s.bG)([g.A], () => g.A.isPreview),
        n = (0, _.V)()?.subscriptionTrial?.skuId === D.pe.TIER_2;
    return t
        ? e
            ? (0, i.jsx)("div", { className: L.gY, children: (0, i.jsx)(M, {}) })
            : n
              ? null
              : (0, i.jsxs)("div", {
                    className: L.gY,
                    children: [
                        (0, i.jsx)(r.$, { variant: "secondary", text: R.intl.string(R.t["E+COuA"]), onClick: G }),
                        (0, i.jsx)(M, {}),
                    ],
                })
        : null;
}
function V(e) {
    let { children: t } = e,
        { theme: n } = (0, a.wR)(),
        r = x.R.useConfig({ location: "appearance_theme_trial_container" }),
        c = (0, s.bG)([g.A], () => g.A.isPreview),
        { analyticsLocations: A } = (0, m.Ay)(d.A.USER_SETTINGS);
    return (l.useEffect(() => {
        c &&
            (C.default.track(j.HAw.PREMIUM_UPSELL_VIEWED, {
                type: D.e.PREMIUM_CLIENT_THEME_TRY_IT_OUT,
                location_stack: A,
            }),
            (0, S.sq)(j.U7l.PREMIUM_UPSELL_VIEWED, A, () => (0, T.uq)(D.e.PREMIUM_CLIENT_THEME_TRY_IT_OUT)));
    }, [c, A]),
    c && r)
        ? (0, o.q)(n)
            ? (0, i.jsx)(u.h, { color: "nitro-pink", className: L.sU, children: t })
            : (0, i.jsx)("div", { className: L.OM, children: t })
        : c
          ? (0, i.jsx)("div", { className: L._$, children: t })
          : t;
}
function w() {
    let e = x.R.useConfig({ location: "appearance_theme_trial_upsell" }),
        t = (0, s.bG)([g.A], () => g.A.isPreview),
        n = (0, _.V)()?.subscriptionTrial?.skuId === D.pe.TIER_2;
    return t && n && !e
        ? (0, i.jsxs)("div", {
              children: [
                  (0, i.jsx)("div", {
                      className: L.c7,
                      children: (0, i.jsx)(r.$, {
                          variant: "secondary",
                          fullWidth: !0,
                          text: R.intl.string(R.t["E+COuA"]),
                          onClick: () => G(),
                      }),
                  }),
                  (0, i.jsx)("div", { className: L.BU }),
                  (0, i.jsx)(N.Ay, { type: D.e.PREMIUM_CLIENT_THEME_SETTINGS_UPSELL, subscriptionTier: D.pe.TIER_2 }),
              ],
          })
        : null;
}
function k() {
    return (0, p.R)() !== P.S9.LOCKED
        ? null
        : (0, i.jsx)(c.B, { padding: { top: 32 }, children: (0, i.jsx)(f.A, { type: E.v0.SETTINGS, isLocked: !0 }) });
}
n.d(
    t,
    {},
    {
        J3: G,
        sB: function () {
            return (0, i.jsx)(E.Ay, {
                type: E.v0.SETTINGS,
                children: (0, i.jsxs)(V, {
                    children: [
                        (0, i.jsx)(E.ew, {
                            isCoachmark: !1,
                            renderCTAButtons: () => (0, i.jsx)(U, {}),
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
                            children: (0, i.jsx)(E.Zg, { disabled: !1, size: O.ni.SIZE_48 }),
                        }),
                        (0, i.jsx)(k, {}),
                        (0, i.jsx)(w, {}),
                    ],
                }),
            });
        },
    },
);

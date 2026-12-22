(s.r(t), s.d(t, { default: () => eE }), s(801541));
var i = s(477900),
    n = s(582128),
    r = s(889137),
    a = s(855986),
    l = s(873298),
    c = s(43990),
    o = s(462887),
    E = s(939249),
    d = s(285796),
    u = s(534514),
    T = s(707554),
    _ = s(95362),
    m = s(817281),
    I = s(82495),
    A = s(793574),
    S = s(688810),
    h = s(340479),
    p = s(248797),
    f = s(996254),
    x = s(694080),
    N = s(82498),
    j = s(620295),
    v = s(77528),
    C = s(792656),
    M = s(521440),
    b = s(973654),
    P = s(780964),
    y = s(141343),
    R = s(766075),
    D = s(186111),
    g = s(287809),
    H = s(129230),
    L = s(927578),
    k = s(823459),
    U = s(47671),
    G = s(292413),
    O = s(11029),
    w = s(964404),
    V = s(617617),
    W = s(652215),
    z = s(682901),
    X = s(185928);
function Y() {
    let { previewPaneVariant: e } = (0, a.cf)([U.A], () => ({
            previewPaneVariant: U.A.isPreview ? z.tz.FREE : z.tz.PREMIUM_STANDARD,
        })),
        t = (0, a.bG)([V.A], () => {
            let e = V.A.settings.appearance?.theme;
            return `default ${e === l.Sx.LIGHT ? W.NJ8.LIGHT : W.NJ8.DARK}`;
        });
    return (0, n.useCallback)(
        (s) => {
            H.default.track(s, { preview_pane_variant: e, original_theme: t });
        },
        [e, t],
    );
}
var B = s(404598),
    $ = s(834730),
    q = s(139286),
    K = s(793943),
    F = s(738419),
    J = s(667978),
    Z = s(146587),
    Q = s(663635),
    ee = s(114149);
function et() {
    let { analyticsLocations: e } = (0, S.Ay)();
    return (
        (0, q.A)({
            name: B.ImpressionNames.CUSTOM_THEMES_PREVIEW_THEMES_BANNER,
            type: B.ImpressionTypes.VIEW,
            properties: { location_stack: e },
        }),
        (0, i.jsxs)("div", {
            className: Q.kL,
            children: [
                (0, i.jsxs)("div", {
                    className: Q.r$,
                    children: [
                        (0, i.jsx)("img", { src: ee.A, className: Q._e, alt: "" }),
                        (0, i.jsxs)("div", {
                            className: Q.P_,
                            children: [
                                (0, i.jsx)($.E, {
                                    variant: "body-md/semibold",
                                    color: "text-strong",
                                    children: Z.intl.string(J.default.XP4jzJ),
                                }),
                                (0, i.jsx)($.E, {
                                    variant: "body-sm/medium",
                                    color: "text-muted",
                                    children: Z.intl.string(J.default.MJYvmG),
                                }),
                            ],
                        }),
                    ],
                }),
                (0, i.jsx)(c.$, {
                    variant: "secondary",
                    size: "sm",
                    text: Z.intl.string(J.default.eGxkmm),
                    onClick: function () {
                        ((0, F.b0)(F.G8.PREVIEW_THEMES),
                            (0, K.nf)(K.HP.CUSTOM_THEME, { from: K.xv.CLIENT_THEMES_EDITOR }));
                    },
                    fullWidth: !0,
                }),
            ],
        })
    );
}
var es = s(332132),
    ei = s(385803),
    en = s(211824),
    er = s(737440);
function ea(e) {
    let { iconSize: t } = e,
        s = (0, p.R)();
    return s === en.S9.HIDDEN
        ? null
        : (0, i.jsx)(h.A, { type: es.v0.EDITOR, isLocked: s === en.S9.LOCKED, iconSize: t, className: er.Gg });
}
function el() {
    let e = Y();
    return (0, i.jsxs)("div", {
        className: er.nV,
        children: [
            (0, i.jsx)(E.D, {
                className: er.VV,
                onClick: function () {
                    (e(W.HAw.CLIENT_THEME_PREVIEW_CLOSED), (0, O.DS)());
                },
                children: (0, i.jsx)(d.CircleXIcon, { size: "md", color: "currentColor", className: er.P0 }),
            }),
            (0, i.jsx)(u.D, { variant: "heading-lg/semibold", children: Z.intl.string(Z.t["xSR+a/"]) }),
        ],
    });
}
function ec(e) {
    let { onSubscribeSuccess: t } = e,
        { analyticsLocations: s } = (0, S.Ay)(A.A.CLIENT_THEMES_EDITOR),
        [n, r] = (0, a.yK)([g.default, U.A], () => [U.A.gradientPreset, L.Ay.isPremium(g.default.getCurrentUser())]),
        c = (0, y.V)(),
        E = (0, v.V)(),
        d = j.R.useConfig({ location: "theme_preview_trial_cta" }),
        u = (0, L.FY)({
            intervalType: E?.subscriptionTrial?.interval,
            intervalCount: E?.subscriptionTrial?.intervalCount,
        }),
        T = r ? Z.intl.string(Z.t.IJI7yk) : E?.subscriptionTrial?.skuId === z.pe.TIER_2 ? u : Z.intl.string(Z.t.mr4K7D);
    function _(e) {
        if (e && (t?.(), null != n)) {
            if (c) {
                let e = (0, o.M)(n.theme) ? X.Fc.DARK : X.Fc.LIGHT;
                ((0, es.X8)({ isPersisted: !0, themeName: `${e}-mode-${l.ju[n.id]}`, analyticsLocations: s }),
                    (0, b.NA)({ [e]: n.theme }),
                    (0, b.qX)(e, { backgroundGradientPresetId: n.id }),
                    (0, k.S8)(),
                    (0, O.DS)());
                return;
            }
            ((0, es.X8)({ isPersisted: !0, themeName: l.ju[n.id], analyticsLocations: s }),
                (0, m.u_)({ backgroundGradientPresetId: n.id, theme: n.theme }),
                (0, b.XG)());
        }
    }
    return d
        ? (0, i.jsx)(G.P, {
              premiumModalAnalyticsLocation: { object: W.ZSU.BUTTON_CTA, objectType: W.btD.BUY },
              onSubscribeModalClose: _,
          })
        : (0, i.jsx)(C.A, {
              subscriptionTier: z.pe.TIER_2,
              defaultTextOverride: T,
              premiumModalAnalyticsLocation: { object: W.ZSU.BUTTON_CTA, objectType: W.btD.BUY },
              onSubscribeModalClose: _,
              fullWidth: !0,
          });
}
function eo() {
    let { isPreview: e } = (0, a.cf)([U.A], () => ({ isPreview: U.A.isPreview })),
        [t, s] = n.useState(!1),
        l = Y(),
        o = (0, f.X)(
            { no: Z.t["3D5yo/"], "sv-SE": Z.t["3D5yo/"], uk: Z.t["3D5yo/"], de: Z.t["3D5yo/"] },
            Z.t["dqH+qr"],
        ),
        E = (0, r.YW)({ isPreview: e, forceShowCloseButton: t })
            .with({ forceShowCloseButton: !0 }, () => Z.intl.string(Z.t.cpT0Cq))
            .with({ isPreview: !0 }, () => o)
            .otherwise(() => Z.intl.string(Z.t.Olc2K3)),
        d = (0, i.jsx)(ec, {
            onSubscribeSuccess: () => {
                s(!0);
            },
        });
    return (0, i.jsxs)("div", {
        className: er.N3,
        children: [
            e &&
                (0, i.jsxs)("div", {
                    className: er.rV,
                    children: [
                        (0, i.jsx)(M.l, {
                            size: "md",
                            className: er.Tf,
                            location: A.A.PREMIUM_WISHLIST_CLIENT_THEMES_EDITOR,
                        }),
                        d,
                    ],
                }),
            (0, i.jsx)(c.$, {
                fullWidth: !0,
                onClick: function () {
                    (l(W.HAw.CLIENT_THEME_PREVIEW_CLOSED),
                        (0, O.DS)(),
                        (0, R.openUserSettings)(P.WebUserSettings.APPEARANCE_THEME_CATEGORY));
                },
                variant: "secondary",
                text: E,
            }),
        ],
    });
}
function eE(e) {
    let { iconSize: t = ei.ni.SIZE_60 } = e,
        { analyticsLocations: s } = (0, S.Ay)(A.A.CLIENT_THEMES_EDITOR),
        r = (0, a.bG)([D.A], () => D.A.hasLayers()),
        l = (0, a.bG)([U.A], () => U.A.isPreview),
        c = Y();
    (n.useEffect(() => c(W.HAw.CLIENT_THEME_PREVIEW_VIEWED), [c]),
        n.useEffect(() => {
            l &&
                (H.default.track(W.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: z.e.PREMIUM_CLIENT_THEME_TRY_IT_OUT,
                    location_stack: s,
                }),
                (0, x.sq)(W.U7l.PREMIUM_UPSELL_VIEWED, s, () => (0, N.uq)(z.e.PREMIUM_CLIENT_THEME_TRY_IT_OUT)));
        }, [l, s]));
    let o = (() => {
            let e = (0, a.bG)([U.A], () => U.A.gradientPreset),
                t = (0, a.bG)([w.Ay], () => w.Ay.useSystemTheme === X.Q_.ON),
                [s, i] = (0, n.useState)(t);
            return (
                (0, n.useEffect)(() => {
                    null == e && i(t);
                }, [e, t]),
                (0, n.useCallback)(() => {
                    null == e || ((0, k.S8)(), (0, b.XG)(), s && (0, b.k7)(X.Q_.ON));
                }, [e, s])
            );
        })(),
        E = (0, I.A)(null, l ? o : W.tEg),
        d = n.useMemo(
            () => ({
                "--custom-client-themes-editor-content-width": `${3 * t + 48}px`,
                "--custom-client-themes-editor-padding": "16px",
            }),
            [t],
        );
    return r
        ? null
        : (0, i.jsx)(S.f5, {
              value: s,
              children: (0, i.jsx)("div", {
                  ref: E,
                  "data-app-right-panel": !0,
                  className: er.HS,
                  style: d,
                  children: (0, i.jsxs)(T.F, {
                      children: [
                          (0, i.jsx)(el, {}),
                          (0, i.jsx)(et, {}),
                          (0, i.jsx)(_.Ip, {
                              className: er.sV,
                              children: (0, i.jsxs)(es.Ay, {
                                  type: es.v0.EDITOR,
                                  children: [
                                      !l && (0, i.jsx)(es.Ay.Basic, { className: er.Gg, iconSize: t }),
                                      (0, i.jsx)(ea, { iconSize: t }),
                                      (0, i.jsx)(es.Ay.Gradient, { className: er.Gg, iconSize: t }),
                                  ],
                              }),
                          }),
                          (0, i.jsx)(eo, {}),
                      ],
                  }),
              }),
          });
}

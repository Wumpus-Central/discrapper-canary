n.d(t, { S: () => G });
var s = n(477900),
    a = n(582128),
    i = n(503698),
    r = n.n(i),
    l = n(435558),
    d = n(613412),
    c = n(855986),
    o = n(43990),
    u = n(821609),
    m = n(462887),
    b = n(602853),
    f = n(646514),
    p = n(993077),
    h = n(834730),
    g = n(403581),
    E = n(534514),
    N = n(736653),
    x = n(139286),
    A = n(914410),
    R = n(287809),
    _ = n(129230),
    O = n(872725),
    v = n(721157),
    I = n(555393),
    C = n(51965),
    P = n(140735),
    M = n(496431),
    j = n(30838),
    T = n(792996),
    y = n(191740);
function U(e) {
    let { digit: t } = e;
    return (0, s.jsx)("div", {
        className: y.U2,
        children: (0, s.jsx)(h.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t }),
    });
}
function S() {
    return (0, s.jsxs)("svg", {
        className: y.kx,
        width: "2",
        height: "7",
        viewBox: "0 0 2 7",
        "aria-hidden": "true",
        children: [
            (0, s.jsx)("circle", { cx: "1", cy: "1", r: "1", fill: "currentColor" }),
            (0, s.jsx)("circle", { cx: "1", cy: "6", r: "1", fill: "currentColor" }),
        ],
    });
}
function L(e) {
    let { value: t, hasColon: n } = e,
        [a, i] = String(t).padStart(2, "0");
    return (0, s.jsxs)("div", {
        className: y.Os,
        children: [
            (0, s.jsx)("div", { className: y.Mc, children: (0, s.jsx)(U, { digit: a }) }),
            (0, s.jsx)(U, { digit: i }),
            n && (0, s.jsx)(S, {}),
        ],
    });
}
function k(e) {
    let { label: t } = e;
    return (0, s.jsx)(h.E, { variant: "body-xs/medium", color: "text-strong", children: t });
}
function B(e) {
    let { endsAt: t } = e,
        { days: n, hours: a, minutes: i } = (0, M.A)(t, 6e4);
    return (0, s.jsxs)("div", {
        role: "timer",
        children: [
            (0, s.jsxs)("div", {
                className: y.Vg,
                "aria-hidden": "true",
                children: [
                    (0, s.jsx)(L, { value: n, hasColon: !0 }),
                    (0, s.jsx)(L, { value: a, hasColon: !0 }),
                    (0, s.jsx)(L, { value: i, hasColon: !1 }),
                    (0, s.jsx)(k, { label: T.intl.string(j.default["7TxNKE"]) }),
                    (0, s.jsx)(k, { label: T.intl.string(j.default["7pATiR"]) }),
                    (0, s.jsx)(k, { label: T.intl.string(j.default.dXR9qI) }),
                ],
            }),
            (0, s.jsx)(P.A, { children: T.intl.format(T.t.j6IyVe, { days: n, hours: a, minutes: i }) }),
        ],
    });
}
var V = n(465794),
    Y = n(103271),
    w = n(652215),
    D = n(799544);
function G(e) {
    let {
            id: t,
            title: n,
            description: i,
            descriptionNote: P,
            caption: M,
            pillText: j,
            primaryAsset: y,
            primaryAssetClassName: U,
            backgroundAssetUrl: S,
            progress: L,
            ctaIcon: k,
            ctaIconPosition: G,
            ctaText: X,
            ctaVariant: W,
            ctaDisabled: z,
            ctaLoading: F,
            onCtaClick: K,
            subscriptionRequired: q,
            isThirdPartyPerk: $ = !1,
            glowing: J = !1,
            autoClickCta: Z = !1,
            progressGlowing: Q = !1,
            featured: ee = !1,
            phase: et = Y.L.DEFAULT,
            teaserEndsAt: en,
            className: es,
            containerClassName: ea,
            tabIndex: ei = 0,
            blurTint: er,
            footerContent: el,
            analyticsOptions: ed,
            onFocus: ec,
            listItemProps: eo,
        } = e,
        eu = (0, N.DP)(),
        em = (0, c.bG)([R.default], () => R.default.getCurrentUser()),
        eb = em?.isFractionalPremiumWithNoStandardSub() ?? !1,
        ef = (0, I.N)(),
        ep = { name: t };
    (ed?.thirdPartyPartner != null && (ep.third_party_partner = ed.thirdPartyPartner),
        (0, x.A)({ type: d.ImpressionTypes.VIEW, name: d.ImpressionNames.PERK_DISCOVERABILITY_CARD, properties: ep }));
    let eh = a.useMemo(
            () =>
                (0, l.debounce)(() => {
                    _.default.track(w.HAw.PREMIUM_MARKETING_WHAT_IS_NEW_CARD_HOVERED, {
                        card_type: (0, l.snakeCase)(n),
                        partner: ed?.thirdPartyPartner ?? null,
                    });
                }, 800),
            [ed?.thirdPartyPartner, n],
        ),
        eg = a.useCallback(() => {
            null != K &&
                (K(),
                _.default.track(w.HAw.PERK_DISCOVERABILITY_CARD_CTA_CLICKED, {
                    card_type: (0, l.snakeCase)(n),
                    function_name: (0, l.snakeCase)(K.name),
                }));
        }, [K, n]),
        eE = !0 === q && ($ ? ef?.state === v.zE.UPSELL : eb),
        eN = !$ || ef?.state === v.zE.CAN_CLAIM,
        ex = a.useRef(!1);
    a.useEffect(() => {
        !Z || ex.current || z || eE || !eN || ((ex.current = !0), eg());
    }, [Z, eN, z, eg, eE]);
    let eA = !(0, l.isEmpty)(S),
        eR = eA && (0, m.q)(eu),
        e_ = (0, b.r)(f.A.colors.BACKGROUND_BASE_LOW).hex(),
        eO = eE || !(0, l.isEmpty)(X),
        ev = W ?? (!eA && (0, m.q)(eu) ? "primary" : "overlay-primary"),
        eI = (0, l.isEmpty)(X)
            ? null
            : {
                  icon: k,
                  iconPosition: G,
                  text: X,
                  variant: ev,
                  size: ee ? "md" : void 0,
                  onClick: eg,
                  disabled: z,
                  loading: F,
                  tabIndex: eo?.tabIndex,
              },
        eC = (0, s.jsx)(V.A, {
            fullWidth: !ee,
            defaultTextOverride: T.intl.string(T.t.sEAnVH),
            tabIndex: eo?.tabIndex,
        }),
        eP = null == eI ? null : $ ? (0, s.jsx)(C.A, { ...eI }) : (0, s.jsx)(o.$, { ...eI });
    return (0, s.jsx)(u.N, {
        theme: eR ? w.NJ8.DARK : void 0,
        children: (e) =>
            (0, s.jsxs)(O.A, {
                id: t,
                tabIndex: ei,
                onMouseEnter: eh,
                onFocus: ec,
                listItemProps: eo,
                cardType: p.s.PRIMARY,
                glowing: J,
                hueRotate: 25,
                glowAmount: (0, m.M)(eu) ? 2 : 8,
                blurAmount: 10,
                className: r()(D.Ui, ea, { [D.Tn]: eA }),
                cardClassName: r()(D.Nr, e, es, { [D.j8]: ee, [D._7]: et === Y.L.EXPIRED }),
                cardStyle: {
                    backgroundImage: null != S ? `url(${S})` : void 0,
                    backgroundSize: "cover",
                    backgroundOrigin: "padding-box",
                    backgroundClip: "padding-box",
                },
                children: [
                    !(0, l.isEmpty)(j) &&
                        (0, s.jsx)(h.E, {
                            variant: "body-xs/semibold",
                            color: et === Y.L.EXPIRED ? "badge-secondary-text" : "badge-expressive-text",
                            className: D.Io,
                            children: j,
                        }),
                    (0, s.jsxs)("div", {
                        className: D.qh,
                        children: [
                            ee &&
                                (0, s.jsx)("div", {
                                    className: D.gW,
                                    "aria-hidden": "true",
                                    children: (0, s.jsx)(H, { asset: y, className: U }),
                                }),
                            (0, s.jsx)(H, { asset: y, className: U }),
                        ],
                    }),
                    ee &&
                        (0, s.jsxs)("div", {
                            className: D.iy,
                            style: { "--custom-tint-color": er ?? e_ },
                            "aria-hidden": !0,
                            children: [(0, s.jsx)("div", { className: D.u_ }), (0, s.jsx)("div", { className: D.G3 })],
                        }),
                    (0, s.jsxs)("div", {
                        className: D.hQ,
                        children: [
                            !ee &&
                                (0, s.jsx)("div", {
                                    className: D.u_,
                                    style: { "--custom-tint-color": er ?? e_ },
                                    "aria-hidden": !0,
                                }),
                            (0, s.jsxs)("div", {
                                className: D.P_,
                                children: [
                                    eE &&
                                        (0, s.jsxs)("div", {
                                            className: D.d_,
                                            children: [
                                                (0, s.jsx)(g.NitroWheelIcon, {
                                                    size: "sm",
                                                    color: f.A.colors.ICON_MUTED,
                                                }),
                                                (0, s.jsx)(h.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-muted",
                                                    children: T.intl.string(T.t.lHYDUu),
                                                }),
                                            ],
                                        }),
                                    !(0, l.isEmpty)(M) &&
                                        (0, s.jsx)("div", {
                                            className: D.OU,
                                            children:
                                                "string" == typeof M
                                                    ? (0, s.jsx)(h.E, {
                                                          variant: "body-sm/normal",
                                                          color: "text-muted",
                                                          children: M,
                                                      })
                                                    : M,
                                        }),
                                    (0, s.jsx)(E.D, {
                                        variant: ee ? "display-md" : "heading-lg/semibold",
                                        className: r()(ee && D.jC),
                                        children: n,
                                    }),
                                    !(0, l.isEmpty)(i) &&
                                        (0, s.jsxs)(h.E, {
                                            variant: "body-sm/normal",
                                            color: "text-default",
                                            className: D.h_,
                                            children: [
                                                i,
                                                !(0, l.isEmpty)(P) &&
                                                    (0, s.jsx)("div", { className: D.Ph, children: P }),
                                            ],
                                        }),
                                    null != L &&
                                        (0, s.jsx)("div", {
                                            className: D.oU,
                                            children: (0, s.jsx)(A.Ay, {
                                                variant: A.qP.BLUE,
                                                progress: (0, l.clamp)(L, 0, 1),
                                                maximum: 1,
                                                glowing: Q,
                                            }),
                                        }),
                                    et === Y.L.TEASER &&
                                        null != en &&
                                        (0, s.jsx)("div", { className: D.Gv, children: (0, s.jsx)(B, { endsAt: en }) }),
                                    null != el && (0, s.jsx)("div", { className: D.Gv, children: el }),
                                    eO && (0, s.jsx)("div", { className: D.Cj }),
                                ],
                            }),
                            eO && (0, s.jsx)("div", { className: D.yk, children: eE ? eC : eP }),
                        ],
                    }),
                ],
            }),
    });
}
function H(e) {
    let { asset: t, className: n } = e;
    return null == t || "" === t
        ? null
        : "string" == typeof t
          ? (0, s.jsx)("img", { src: t, alt: "", className: r()(D.eq, n), draggable: "false" })
          : t;
}

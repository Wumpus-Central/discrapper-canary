n.d(t, { S: () => K });
var a = n(477900),
    i = n(582128),
    s = n(503698),
    r = n.n(s),
    l = n(435558),
    c = n(404598),
    d = n(621466),
    o = n(855986),
    u = n(43990),
    f = n(821609),
    b = n(462887),
    m = n(602853),
    p = n(646514),
    g = n(993077),
    h = n(805251),
    E = n(478016),
    N = n(834730),
    x = n(403581),
    A = n(534514),
    R = n(736653),
    _ = n(688810),
    v = n(139286),
    O = n(914410),
    C = n(287809),
    I = n(129230),
    T = n(872725),
    P = n(721157),
    y = n(555393),
    j = n(51965),
    M = n(140735),
    S = n(496431),
    U = n(105442),
    L = n(146587),
    k = n(191740);
function B(e) {
    let { digit: t } = e;
    return (0, a.jsx)("div", {
        className: k.U2,
        children: (0, a.jsx)(N.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t }),
    });
}
function w() {
    return (0, a.jsxs)("svg", {
        className: k.kx,
        width: "2",
        height: "7",
        viewBox: "0 0 2 7",
        "aria-hidden": "true",
        children: [
            (0, a.jsx)("circle", { cx: "1", cy: "1", r: "1", fill: "currentColor" }),
            (0, a.jsx)("circle", { cx: "1", cy: "6", r: "1", fill: "currentColor" }),
        ],
    });
}
function V(e) {
    let { value: t, hasColon: n } = e,
        [i, s] = String(t).padStart(2, "0");
    return (0, a.jsxs)("div", {
        className: k.Os,
        children: [
            (0, a.jsx)("div", { className: k.Mc, children: (0, a.jsx)(B, { digit: i }) }),
            (0, a.jsx)(B, { digit: s }),
            n && (0, a.jsx)(w, {}),
        ],
    });
}
function Y(e) {
    let { label: t } = e;
    return (0, a.jsx)(N.E, { variant: "body-xs/medium", color: "text-strong", children: t });
}
function D(e) {
    let { endsAt: t } = e,
        { days: n, hours: i, minutes: s } = (0, S.A)(t, 6e4);
    return (0, a.jsxs)("div", {
        role: "timer",
        children: [
            (0, a.jsxs)("div", {
                className: k.Vg,
                "aria-hidden": "true",
                children: [
                    (0, a.jsx)(V, { value: n, hasColon: !0 }),
                    (0, a.jsx)(V, { value: i, hasColon: !0 }),
                    (0, a.jsx)(V, { value: s, hasColon: !1 }),
                    (0, a.jsx)(Y, { label: L.intl.string(U.default["7TxNKE"]) }),
                    (0, a.jsx)(Y, { label: L.intl.string(U.default["7pATiR"]) }),
                    (0, a.jsx)(Y, { label: L.intl.string(U.default.dXR9qI) }),
                ],
            }),
            (0, a.jsx)(M.A, { children: L.intl.format(L.t.j6IyVe, { days: n, hours: i, minutes: s }) }),
        ],
    });
}
var G = n(465794),
    H = n(103271),
    X = n(682901),
    W = n(652215),
    q = n(799544);
function K(e) {
    let {
            id: t,
            title: n,
            description: s,
            descriptionNote: M,
            caption: S,
            pillText: U,
            monthlyReward: k = !1,
            claimed: B = !1,
            primaryAsset: w,
            primaryAssetClassName: V,
            backgroundAssetUrl: Y,
            progress: K,
            ctaIcon: F,
            ctaIconPosition: Z,
            ctaText: $,
            ctaContent: J,
            ctaVariant: Q,
            ctaDisabled: ee,
            ctaLoading: et,
            onCtaClick: en,
            subscriptionRequired: ea,
            isThirdPartyPerk: ei = !1,
            glowing: es = !1,
            autoClickCta: er = !1,
            progressGlowing: el = !1,
            featured: ec = !1,
            phase: ed = H.L.DEFAULT,
            teaserEndsAt: eo,
            className: eu,
            containerClassName: ef,
            tabIndex: eb = 0,
            blurTint: em,
            footerContent: ep,
            analyticsOptions: eg,
            onFocus: eh,
            listItemProps: eE,
        } = e,
        eN = i.useRef(null),
        ex = (0, R.DP)(),
        eA = (0, o.bG)([C.default], () => C.default.getCurrentUser()),
        eR = eA?.isFractionalPremiumWithNoStandardSub() ?? !1,
        e_ = (0, y.N)(),
        ev = { name: t };
    (eg?.thirdPartyPartner != null && (ev.third_party_partner = eg.thirdPartyPartner),
        (0, v.A)({ type: c.ImpressionTypes.VIEW, name: c.ImpressionNames.PERK_DISCOVERABILITY_CARD, properties: ev }));
    let eO = i.useMemo(
            () =>
                (0, l.debounce)(() => {
                    I.default.track(W.HAw.PREMIUM_MARKETING_WHAT_IS_NEW_CARD_HOVERED, {
                        card_type: (0, l.snakeCase)(n),
                        partner: eg?.thirdPartyPartner ?? null,
                    });
                }, 800),
            [eg?.thirdPartyPartner, n],
        ),
        eC = i.useCallback(() => {
            null != en &&
                (en(),
                I.default.track(W.HAw.PERK_DISCOVERABILITY_CARD_CTA_CLICKED, {
                    card_type: eg?.ctaCardType ?? (0, l.snakeCase)(n),
                    function_name: (0, l.snakeCase)(en.name),
                }));
        }, [eg?.ctaCardType, en, n]),
        eI = eg?.ctaCardType,
        eT = i.useCallback(() => {
            null != eI &&
                I.default.track(W.HAw.PERK_DISCOVERABILITY_CARD_CTA_CLICKED, {
                    card_type: eI,
                    function_name: "subscribe",
                });
        }, [eI]),
        eP = !0 === ea && (ei ? e_?.state === P.zE.UPSELL : eR),
        ey = !ei || e_?.state === P.zE.CAN_CLAIM,
        ej = i.useRef(!1);
    i.useEffect(() => {
        !er || ej.current || ee || eP || !ey || ((ej.current = !0), eC());
    }, [er, ey, ee, eC, eP]);
    let eM = !(0, l.isEmpty)(Y),
        eS = eM && (0, b.q)(ex),
        eU = (0, m.r)(p.A.colors.BACKGROUND_BASE_LOW).hex(),
        eL = null != J || eP || !(0, l.isEmpty)($),
        ek = Q ?? (!eM && (0, b.q)(ex) ? "primary" : "overlay-primary");
    function eB(e) {
        if ((0, d.vq)(e.relatedTarget, Node) && e.currentTarget.contains(e.relatedTarget)) return;
        let t = eN.current;
        null != t && ((t.scrollTop = 0), (t.scrollLeft = 0));
    }
    let ew = (0, l.isEmpty)($)
            ? null
            : {
                  icon: F,
                  iconPosition: Z,
                  text: $,
                  variant: ek,
                  size: ec ? "md" : void 0,
                  onClick: eC,
                  disabled: ee,
                  loading: et,
                  tabIndex: eE?.tabIndex,
              },
        eV = (0, a.jsx)(G.A, {
            fullWidth: !ec,
            defaultTextOverride: L.intl.string(L.t.sEAnVH),
            text: k ? L.intl.string(L.t.sEAnVH) : void 0,
            subscriptionTier: k ? X.pe.TIER_2 : void 0,
            onClick: eg?.subscribeAnalyticsLocations != null ? eT : void 0,
            tabIndex: eE?.tabIndex,
        }),
        eY =
            eg?.subscribeAnalyticsLocations != null
                ? (0, a.jsx)(_.f5, { value: eg.subscribeAnalyticsLocations, children: eV })
                : eV,
        eD = null == ew ? null : ei ? (0, a.jsx)(j.A, { ...ew }) : (0, a.jsx)(u.$, { ...ew });
    return (0, a.jsx)(f.N, {
        theme: eS ? W.NJ8.DARK : void 0,
        children: (e) =>
            (0, a.jsxs)(T.A, {
                id: t,
                tabIndex: k ? -1 : eb,
                onMouseEnter: eO,
                onFocus: eh,
                listItemProps: eE,
                cardType: g.s.PRIMARY,
                glowing: es,
                hueRotate: 25,
                glowAmount: (0, b.M)(ex) ? 2 : 8,
                blurAmount: 10,
                className: r()(q.Ui, ef, { [q.Tn]: eM, [q.XN]: k }),
                cardClassName: r()(q.Nr, e, eu, { [q.j8]: ec, [q.Sf]: B, [q._7]: ed === H.L.EXPIRED }),
                cardStyle: {
                    backgroundImage: null != Y ? `url(${Y})` : void 0,
                    backgroundSize: "cover",
                    backgroundOrigin: "padding-box",
                    backgroundClip: "padding-box",
                },
                children: [
                    B &&
                        null != U &&
                        (0, a.jsx)("div", {
                            className: q.VI,
                            children: (0, a.jsx)(h.E, {
                                type: { text: U },
                                variant: "inverted",
                                icon: E.CheckmarkSmallIcon,
                            }),
                        }),
                    !B &&
                        !(0, l.isEmpty)(U) &&
                        (0, a.jsx)(N.E, {
                            variant: "body-xs/semibold",
                            color: ed === H.L.EXPIRED ? "badge-secondary-text" : "badge-expressive-text",
                            className: q.Io,
                            children: U,
                        }),
                    (0, a.jsxs)("div", {
                        className: q.qh,
                        children: [
                            ec &&
                                (0, a.jsx)("div", {
                                    className: q.gW,
                                    "aria-hidden": "true",
                                    children: (0, a.jsx)(z, { asset: w, className: V }),
                                }),
                            (0, a.jsx)(z, { asset: w, className: V }),
                        ],
                    }),
                    ec &&
                        (0, a.jsxs)("div", {
                            className: q.iy,
                            style: { "--custom-tint-color": em ?? eU },
                            "aria-hidden": !0,
                            children: [(0, a.jsx)("div", { className: q.u_ }), (0, a.jsx)("div", { className: q.G3 })],
                        }),
                    (0, a.jsxs)("div", {
                        className: q.hQ,
                        onBlur: k ? eB : void 0,
                        children: [
                            !ec &&
                                (0, a.jsx)("div", {
                                    className: q.u_,
                                    style: { "--custom-tint-color": em ?? eU },
                                    "aria-hidden": !0,
                                }),
                            (0, a.jsxs)("div", {
                                className: q.P_,
                                children: [
                                    eP &&
                                        (0, a.jsxs)("div", {
                                            className: q.d_,
                                            children: [
                                                (0, a.jsx)(x.NitroWheelIcon, {
                                                    size: "sm",
                                                    color: p.A.colors.ICON_MUTED,
                                                }),
                                                (0, a.jsx)(N.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-muted",
                                                    children: L.intl.string(L.t.lHYDUu),
                                                }),
                                            ],
                                        }),
                                    !(0, l.isEmpty)(S) &&
                                        (0, a.jsx)("div", {
                                            className: q.OU,
                                            children:
                                                "string" == typeof S
                                                    ? (0, a.jsx)(N.E, {
                                                          variant: "body-sm/normal",
                                                          color: "text-muted",
                                                          children: S,
                                                      })
                                                    : S,
                                        }),
                                    (0, a.jsx)(A.D, {
                                        variant: ec ? "display-md" : "heading-lg/semibold",
                                        className: r()(ec && q.jC),
                                        children: n,
                                    }),
                                    !(0, l.isEmpty)(s) &&
                                        (0, a.jsxs)(N.E, {
                                            ref: k ? eN : void 0,
                                            variant: "body-sm/normal",
                                            color: "text-default",
                                            className: q.h_,
                                            children: [
                                                s,
                                                !(0, l.isEmpty)(M) &&
                                                    (0, a.jsx)("div", { className: q.Ph, children: M }),
                                            ],
                                        }),
                                    null != K &&
                                        (0, a.jsx)("div", {
                                            className: q.oU,
                                            children: (0, a.jsx)(O.Ay, {
                                                variant: O.qP.BLUE,
                                                progress: (0, l.clamp)(K, 0, 1),
                                                maximum: 1,
                                                glowing: el,
                                            }),
                                        }),
                                    ed === H.L.TEASER &&
                                        null != eo &&
                                        (0, a.jsx)("div", { className: q.Gv, children: (0, a.jsx)(D, { endsAt: eo }) }),
                                    null != ep && (0, a.jsx)("div", { className: q.Gv, children: ep }),
                                    eL && (0, a.jsx)("div", { className: q.Cj }),
                                ],
                            }),
                            eL && (0, a.jsx)("div", { className: q.yk, children: J ?? (eP ? eY : eD) }),
                        ],
                    }),
                ],
            }),
    });
}
function z(e) {
    let { asset: t, className: n } = e;
    return null == t || "" === t
        ? null
        : "string" == typeof t
          ? (0, a.jsx)("img", { src: t, alt: "", className: r()(q.eq, n), draggable: "false" })
          : t;
}

n.d(t, { S: () => z });
var a = n(477900),
    s = n(582128),
    i = n(503698),
    r = n.n(i),
    l = n(435558),
    d = n(404598),
    c = n(621466),
    o = n(855986),
    u = n(43990),
    b = n(821609),
    m = n(462887),
    f = n(602853),
    p = n(646514),
    h = n(993077),
    g = n(805251),
    E = n(478016),
    N = n(834730),
    x = n(403581),
    A = n(534514),
    R = n(736653),
    _ = n(688810),
    v = n(139286),
    O = n(914410),
    I = n(287809),
    C = n(129230),
    P = n(872725),
    T = n(721157),
    M = n(555393),
    j = n(51965),
    y = n(140735),
    U = n(496431),
    L = n(105442),
    S = n(146587),
    k = n(191740);
function B(e) {
    let { digit: t } = e;
    return (0, a.jsx)("div", {
        className: k.U2,
        children: (0, a.jsx)(N.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t }),
    });
}
function V() {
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
function Y(e) {
    let { value: t, hasColon: n } = e,
        [s, i] = String(t).padStart(2, "0");
    return (0, a.jsxs)("div", {
        className: k.Os,
        children: [
            (0, a.jsx)("div", { className: k.Mc, children: (0, a.jsx)(B, { digit: s }) }),
            (0, a.jsx)(B, { digit: i }),
            n && (0, a.jsx)(V, {}),
        ],
    });
}
function w(e) {
    let { label: t } = e;
    return (0, a.jsx)(N.E, { variant: "body-xs/medium", color: "text-strong", children: t });
}
function D(e) {
    let { endsAt: t } = e,
        { days: n, hours: s, minutes: i } = (0, U.A)(t, 6e4);
    return (0, a.jsxs)("div", {
        role: "timer",
        children: [
            (0, a.jsxs)("div", {
                className: k.Vg,
                "aria-hidden": "true",
                children: [
                    (0, a.jsx)(Y, { value: n, hasColon: !0 }),
                    (0, a.jsx)(Y, { value: s, hasColon: !0 }),
                    (0, a.jsx)(Y, { value: i, hasColon: !1 }),
                    (0, a.jsx)(w, { label: S.intl.string(L.default["7TxNKE"]) }),
                    (0, a.jsx)(w, { label: S.intl.string(L.default["7pATiR"]) }),
                    (0, a.jsx)(w, { label: S.intl.string(L.default.dXR9qI) }),
                ],
            }),
            (0, a.jsx)(y.A, { children: S.intl.format(S.t.j6IyVe, { days: n, hours: s, minutes: i }) }),
        ],
    });
}
var H = n(465794),
    G = n(103271),
    X = n(682901),
    W = n(652215),
    K = n(799544);
function z(e) {
    let {
            id: t,
            title: n,
            description: i,
            descriptionNote: y,
            caption: U,
            pillText: L,
            monthlyReward: k = !1,
            claimed: B = !1,
            primaryAsset: V,
            primaryAssetClassName: Y,
            backgroundAssetUrl: w,
            progress: z,
            ctaIcon: q,
            ctaIconPosition: $,
            ctaText: J,
            ctaContent: Z,
            ctaVariant: Q,
            ctaDisabled: ee,
            ctaLoading: et,
            onCtaClick: en,
            subscriptionRequired: ea,
            isThirdPartyPerk: es = !1,
            glowing: ei = !1,
            autoClickCta: er = !1,
            progressGlowing: el = !1,
            featured: ed = !1,
            phase: ec = G.L.DEFAULT,
            teaserEndsAt: eo,
            className: eu,
            containerClassName: eb,
            tabIndex: em = 0,
            blurTint: ef,
            footerContent: ep,
            analyticsOptions: eh,
            onFocus: eg,
            listItemProps: eE,
        } = e,
        eN = s.useRef(null),
        ex = (0, R.DP)(),
        eA = (0, o.bG)([I.default], () => I.default.getCurrentUser()),
        eR = eA?.isFractionalPremiumWithNoStandardSub() ?? !1,
        e_ = (0, M.N)(),
        ev = { name: t };
    (eh?.thirdPartyPartner != null && (ev.third_party_partner = eh.thirdPartyPartner),
        (0, v.A)({ type: d.ImpressionTypes.VIEW, name: d.ImpressionNames.PERK_DISCOVERABILITY_CARD, properties: ev }));
    let eO = s.useMemo(
            () =>
                (0, l.debounce)(() => {
                    C.default.track(W.HAw.PREMIUM_MARKETING_WHAT_IS_NEW_CARD_HOVERED, {
                        card_type: (0, l.snakeCase)(n),
                        partner: eh?.thirdPartyPartner ?? null,
                    });
                }, 800),
            [eh?.thirdPartyPartner, n],
        ),
        eI = s.useCallback(() => {
            null != en &&
                (en(),
                C.default.track(W.HAw.PERK_DISCOVERABILITY_CARD_CTA_CLICKED, {
                    card_type: eh?.ctaCardType ?? (0, l.snakeCase)(n),
                    function_name: (0, l.snakeCase)(en.name),
                }));
        }, [eh?.ctaCardType, en, n]),
        eC = eh?.ctaCardType,
        eP = s.useCallback(() => {
            null != eC &&
                C.default.track(W.HAw.PERK_DISCOVERABILITY_CARD_CTA_CLICKED, {
                    card_type: eC,
                    function_name: "subscribe",
                });
        }, [eC]),
        eT = !0 === ea && (es ? e_?.state === T.zE.UPSELL : eR),
        eM = !es || e_?.state === T.zE.CAN_CLAIM,
        ej = s.useRef(!1);
    s.useEffect(() => {
        !er || ej.current || ee || eT || !eM || ((ej.current = !0), eI());
    }, [er, eM, ee, eI, eT]);
    let ey = !(0, l.isEmpty)(w),
        eU = ey && (0, m.q)(ex),
        eL = (0, f.r)(p.A.colors.BACKGROUND_BASE_LOW).hex(),
        eS = null != Z || eT || !(0, l.isEmpty)(J),
        ek = Q ?? (!ey && (0, m.q)(ex) ? "primary" : "overlay-primary");
    function eB(e) {
        if ((0, c.vq)(e.relatedTarget, Node) && e.currentTarget.contains(e.relatedTarget)) return;
        let t = eN.current;
        null != t && ((t.scrollTop = 0), (t.scrollLeft = 0));
    }
    let eV = (0, l.isEmpty)(J)
            ? null
            : {
                  icon: q,
                  iconPosition: $,
                  text: J,
                  variant: ek,
                  size: ed ? "md" : void 0,
                  onClick: eI,
                  disabled: ee,
                  loading: et,
                  tabIndex: eE?.tabIndex,
              },
        eY = (0, a.jsx)(H.A, {
            fullWidth: !ed,
            defaultTextOverride: S.intl.string(S.t.sEAnVH),
            text: k ? S.intl.string(S.t.sEAnVH) : void 0,
            subscriptionTier: k ? X.pe.TIER_2 : void 0,
            onClick: eh?.subscribeAnalyticsLocations != null ? eP : void 0,
            tabIndex: eE?.tabIndex,
        }),
        ew =
            eh?.subscribeAnalyticsLocations != null
                ? (0, a.jsx)(_.f5, { value: eh.subscribeAnalyticsLocations, children: eY })
                : eY,
        eD = null == eV ? null : es ? (0, a.jsx)(j.A, { ...eV }) : (0, a.jsx)(u.$, { ...eV });
    return (0, a.jsx)(b.N, {
        theme: eU ? W.NJ8.DARK : void 0,
        children: (e) =>
            (0, a.jsxs)(P.A, {
                id: t,
                tabIndex: k ? -1 : em,
                onMouseEnter: eO,
                onFocus: eg,
                listItemProps: eE,
                cardType: h.s.PRIMARY,
                glowing: ei,
                hueRotate: 25,
                glowAmount: (0, m.M)(ex) ? 2 : 8,
                blurAmount: 10,
                className: r()(K.Ui, eb, { [K.Tn]: ey, [K.XN]: k }),
                cardClassName: r()(K.Nr, e, eu, { [K.j8]: ed, [K.Sf]: B, [K._7]: ec === G.L.EXPIRED }),
                cardStyle: {
                    backgroundImage: null != w ? `url(${w})` : void 0,
                    backgroundSize: "cover",
                    backgroundOrigin: "padding-box",
                    backgroundClip: "padding-box",
                },
                children: [
                    B &&
                        null != L &&
                        (0, a.jsx)("div", {
                            className: K.VI,
                            children: (0, a.jsx)(g.E, {
                                type: { text: L },
                                variant: "inverted",
                                icon: E.CheckmarkSmallIcon,
                            }),
                        }),
                    !B &&
                        !(0, l.isEmpty)(L) &&
                        (0, a.jsx)(N.E, {
                            variant: "body-xs/semibold",
                            color: ec === G.L.EXPIRED ? "badge-secondary-text" : "badge-expressive-text",
                            className: K.Io,
                            children: L,
                        }),
                    (0, a.jsxs)("div", {
                        className: K.qh,
                        children: [
                            ed &&
                                (0, a.jsx)("div", {
                                    className: K.gW,
                                    "aria-hidden": "true",
                                    children: (0, a.jsx)(F, { asset: V, className: Y }),
                                }),
                            (0, a.jsx)(F, { asset: V, className: Y }),
                        ],
                    }),
                    ed &&
                        (0, a.jsxs)("div", {
                            className: K.iy,
                            style: { "--custom-tint-color": ef ?? eL },
                            "aria-hidden": !0,
                            children: [(0, a.jsx)("div", { className: K.u_ }), (0, a.jsx)("div", { className: K.G3 })],
                        }),
                    (0, a.jsxs)("div", {
                        className: K.hQ,
                        onBlur: k ? eB : void 0,
                        children: [
                            !ed &&
                                (0, a.jsx)("div", {
                                    className: K.u_,
                                    style: { "--custom-tint-color": ef ?? eL },
                                    "aria-hidden": !0,
                                }),
                            (0, a.jsxs)("div", {
                                className: K.P_,
                                children: [
                                    eT &&
                                        (0, a.jsxs)("div", {
                                            className: K.d_,
                                            children: [
                                                (0, a.jsx)(x.NitroWheelIcon, {
                                                    size: "sm",
                                                    color: p.A.colors.ICON_MUTED,
                                                }),
                                                (0, a.jsx)(N.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-muted",
                                                    children: S.intl.string(S.t.lHYDUu),
                                                }),
                                            ],
                                        }),
                                    !(0, l.isEmpty)(U) &&
                                        (0, a.jsx)("div", {
                                            className: K.OU,
                                            children:
                                                "string" == typeof U
                                                    ? (0, a.jsx)(N.E, {
                                                          variant: "body-sm/normal",
                                                          color: "text-muted",
                                                          children: U,
                                                      })
                                                    : U,
                                        }),
                                    (0, a.jsx)(A.D, {
                                        variant: ed ? "display-md" : "heading-lg/semibold",
                                        className: r()(ed && K.jC),
                                        children: n,
                                    }),
                                    !(0, l.isEmpty)(i) &&
                                        (0, a.jsxs)(N.E, {
                                            ref: k ? eN : void 0,
                                            variant: "body-sm/normal",
                                            color: "text-default",
                                            className: K.h_,
                                            children: [
                                                i,
                                                !(0, l.isEmpty)(y) &&
                                                    (0, a.jsx)("div", { className: K.Ph, children: y }),
                                            ],
                                        }),
                                    null != z &&
                                        (0, a.jsx)("div", {
                                            className: K.oU,
                                            children: (0, a.jsx)(O.Ay, {
                                                variant: O.qP.BLUE,
                                                progress: (0, l.clamp)(z, 0, 1),
                                                maximum: 1,
                                                glowing: el,
                                            }),
                                        }),
                                    ec === G.L.TEASER &&
                                        null != eo &&
                                        (0, a.jsx)("div", { className: K.Gv, children: (0, a.jsx)(D, { endsAt: eo }) }),
                                    null != ep && (0, a.jsx)("div", { className: K.Gv, children: ep }),
                                    eS && (0, a.jsx)("div", { className: K.Cj }),
                                ],
                            }),
                            eS && (0, a.jsx)("div", { className: K.yk, children: Z ?? (eT ? ew : eD) }),
                        ],
                    }),
                ],
            }),
    });
}
function F(e) {
    let { asset: t, className: n } = e;
    return null == t || "" === t
        ? null
        : "string" == typeof t
          ? (0, a.jsx)("img", { src: t, alt: "", className: r()(K.eq, n), draggable: "false" })
          : t;
}

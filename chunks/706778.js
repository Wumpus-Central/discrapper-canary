n.d(t, { S: () => w });
var a = n(477900),
    s = n(582128),
    i = n(503698),
    r = n.n(i),
    l = n(435558),
    d = n(613412),
    c = n(855986),
    o = n(821609),
    u = n(43990),
    m = n(462887),
    b = n(602853),
    f = n(646514),
    p = n(993077),
    h = n(834730),
    g = n(403581),
    N = n(534514),
    E = n(736653),
    x = n(139286),
    R = n(914410),
    A = n(287809),
    _ = n(129230),
    O = n(872725),
    v = n(721157),
    P = n(555393),
    I = n(51965),
    M = n(140735),
    C = n(496431),
    T = n(30838),
    U = n(792996),
    j = n(191740);
function y(e) {
    let { digit: t } = e;
    return (0, a.jsx)("div", {
        className: j.U2,
        children: (0, a.jsx)(h.E, { variant: "body-sm/semibold", color: "text-overlay-light", children: t }),
    });
}
function S() {
    return (0, a.jsxs)("svg", {
        className: j.kx,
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
function L(e) {
    let { value: t, hasColon: n } = e,
        [s, i] = String(t).padStart(2, "0");
    return (0, a.jsxs)("div", {
        className: j.Os,
        children: [
            (0, a.jsx)("div", { className: j.Mc, children: (0, a.jsx)(y, { digit: s }) }),
            (0, a.jsx)(y, { digit: i }),
            n && (0, a.jsx)(S, {}),
        ],
    });
}
function k(e) {
    let { label: t } = e;
    return (0, a.jsx)(h.E, { variant: "body-xs/medium", color: "text-strong", children: t });
}
function B(e) {
    let { endsAt: t } = e,
        { days: n, hours: s, minutes: i } = (0, C.A)(t, 6e4);
    return (0, a.jsxs)("div", {
        role: "timer",
        children: [
            (0, a.jsxs)("div", {
                className: j.Vg,
                "aria-hidden": "true",
                children: [
                    (0, a.jsx)(L, { value: n, hasColon: !0 }),
                    (0, a.jsx)(L, { value: s, hasColon: !0 }),
                    (0, a.jsx)(L, { value: i, hasColon: !1 }),
                    (0, a.jsx)(k, { label: U.intl.string(T.default["7TxNKE"]) }),
                    (0, a.jsx)(k, { label: U.intl.string(T.default["7pATiR"]) }),
                    (0, a.jsx)(k, { label: U.intl.string(T.default.dXR9qI) }),
                ],
            }),
            (0, a.jsx)(M.A, { children: U.intl.format(U.t.j6IyVe, { days: n, hours: s, minutes: i }) }),
        ],
    });
}
var G = n(465794),
    V = n(103271),
    D = n(652215),
    Y = n(799544);
function w(e) {
    let {
            id: t,
            title: n,
            description: i,
            descriptionNote: M,
            caption: C,
            pillText: T,
            primaryAsset: j,
            primaryAssetClassName: y,
            backgroundAssetUrl: S,
            progress: L,
            ctaIcon: k,
            ctaIconPosition: w,
            ctaText: X,
            ctaVariant: F,
            ctaDisabled: W,
            ctaLoading: z,
            onCtaClick: K,
            subscriptionRequired: q,
            isThirdPartyPerk: $ = !1,
            glowing: J = !1,
            autoClickCta: Z = !1,
            progressGlowing: Q = !1,
            featured: ee = !1,
            phase: et = V.L.DEFAULT,
            teaserEndsAt: en,
            className: ea,
            containerClassName: es,
            tabIndex: ei = 0,
            blurTint: er,
            footerContent: el,
            analyticsOptions: ed,
            onFocus: ec,
            listItemProps: eo,
        } = e,
        eu = (0, E.DP)(),
        em = (0, c.bG)([A.default], () => A.default.getCurrentUser()),
        eb = em?.isFractionalPremiumWithNoStandardSub() ?? !1,
        ef = (0, P.N)(),
        ep = { name: t };
    (ed?.thirdPartyPartner != null && (ep.third_party_partner = ed.thirdPartyPartner),
        (0, x.A)({ type: d.ImpressionTypes.VIEW, name: d.ImpressionNames.PERK_DISCOVERABILITY_CARD, properties: ep }));
    let eh = s.useMemo(
            () =>
                (0, l.debounce)(() => {
                    _.default.track(D.HAw.PREMIUM_MARKETING_WHAT_IS_NEW_CARD_HOVERED, {
                        card_type: (0, l.snakeCase)(n),
                        partner: ed?.thirdPartyPartner ?? null,
                    });
                }, 800),
            [ed?.thirdPartyPartner, n],
        ),
        eg = s.useCallback(() => {
            null != K &&
                (K(),
                _.default.track(D.HAw.PERK_DISCOVERABILITY_CARD_CTA_CLICKED, {
                    card_type: (0, l.snakeCase)(n),
                    function_name: (0, l.snakeCase)(K.name),
                }));
        }, [K, n]),
        eN = !0 === q && ($ ? ef?.state === v.zE.UPSELL : eb),
        eE = !$ || ef?.state === v.zE.CAN_CLAIM,
        ex = s.useRef(!1);
    s.useEffect(() => {
        !Z || ex.current || W || eN || !eE || ((ex.current = !0), eg());
    }, [Z, eE, W, eg, eN]);
    let eR = !(0, l.isEmpty)(S),
        eA = eR && (0, m.q)(eu),
        e_ = (0, b.r)(f.A.colors.BACKGROUND_BASE_LOW).hex(),
        eO = eN || !(0, l.isEmpty)(X),
        ev = F ?? (!eR && (0, m.q)(eu) ? "primary" : "overlay-primary"),
        eP = (0, l.isEmpty)(X)
            ? null
            : {
                  icon: k,
                  iconPosition: w,
                  text: X,
                  variant: ev,
                  size: ee ? "md" : void 0,
                  onClick: eg,
                  disabled: W,
                  loading: z,
                  tabIndex: eo?.tabIndex,
              },
        eI = (0, a.jsx)(G.A, {
            fullWidth: !ee,
            defaultTextOverride: U.intl.string(U.t.sEAnVH),
            tabIndex: eo?.tabIndex,
        }),
        eM = null == eP ? null : $ ? (0, a.jsx)(I.A, { ...eP }) : (0, a.jsx)(o.$, { ...eP });
    return (0, a.jsx)(u.N, {
        theme: eA ? D.NJ8.DARK : void 0,
        children: (e) =>
            (0, a.jsxs)(O.A, {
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
                className: r()(Y.Ui, es, { [Y.Tn]: eR }),
                cardClassName: r()(Y.Nr, e, ea, { [Y.j8]: ee, [Y._7]: et === V.L.EXPIRED }),
                cardStyle: {
                    backgroundImage: null != S ? `url(${S})` : void 0,
                    backgroundSize: "cover",
                    backgroundOrigin: "padding-box",
                    backgroundClip: "padding-box",
                },
                children: [
                    !(0, l.isEmpty)(T) &&
                        (0, a.jsx)(h.E, {
                            variant: "body-xs/semibold",
                            color: et === V.L.EXPIRED ? "badge-secondary-text" : "badge-expressive-text",
                            className: Y.Io,
                            children: T,
                        }),
                    (0, a.jsxs)("div", {
                        className: Y.qh,
                        children: [
                            ee &&
                                (0, a.jsx)("div", {
                                    className: Y.gW,
                                    "aria-hidden": "true",
                                    children: (0, a.jsx)(H, { asset: j, className: y }),
                                }),
                            (0, a.jsx)(H, { asset: j, className: y }),
                        ],
                    }),
                    ee &&
                        (0, a.jsxs)("div", {
                            className: Y.iy,
                            style: { "--custom-tint-color": er ?? e_ },
                            "aria-hidden": !0,
                            children: [(0, a.jsx)("div", { className: Y.u_ }), (0, a.jsx)("div", { className: Y.G3 })],
                        }),
                    (0, a.jsxs)("div", {
                        className: Y.hQ,
                        children: [
                            !ee &&
                                (0, a.jsx)("div", {
                                    className: Y.u_,
                                    style: { "--custom-tint-color": er ?? e_ },
                                    "aria-hidden": !0,
                                }),
                            (0, a.jsxs)("div", {
                                className: Y.P_,
                                children: [
                                    eN &&
                                        (0, a.jsxs)("div", {
                                            className: Y.d_,
                                            children: [
                                                (0, a.jsx)(g.NitroWheelIcon, {
                                                    size: "sm",
                                                    color: f.A.colors.ICON_MUTED,
                                                }),
                                                (0, a.jsx)(h.E, {
                                                    variant: "body-sm/normal",
                                                    color: "text-muted",
                                                    children: U.intl.string(U.t.lHYDUu),
                                                }),
                                            ],
                                        }),
                                    !(0, l.isEmpty)(C) &&
                                        (0, a.jsx)("div", {
                                            className: Y.OU,
                                            children:
                                                "string" == typeof C
                                                    ? (0, a.jsx)(h.E, {
                                                          variant: "body-sm/normal",
                                                          color: "text-muted",
                                                          children: C,
                                                      })
                                                    : C,
                                        }),
                                    (0, a.jsx)(N.D, {
                                        variant: ee ? "display-md" : "heading-lg/semibold",
                                        className: r()(ee && Y.jC),
                                        children: n,
                                    }),
                                    !(0, l.isEmpty)(i) &&
                                        (0, a.jsxs)(h.E, {
                                            variant: "body-sm/normal",
                                            color: "text-default",
                                            className: Y.h_,
                                            children: [
                                                i,
                                                !(0, l.isEmpty)(M) &&
                                                    (0, a.jsx)("div", { className: Y.Ph, children: M }),
                                            ],
                                        }),
                                    null != L &&
                                        (0, a.jsx)("div", {
                                            className: Y.oU,
                                            children: (0, a.jsx)(R.Ay, {
                                                variant: R.qP.BLUE,
                                                progress: (0, l.clamp)(L, 0, 1),
                                                maximum: 1,
                                                glowing: Q,
                                            }),
                                        }),
                                    et === V.L.TEASER &&
                                        null != en &&
                                        (0, a.jsx)("div", { className: Y.Gv, children: (0, a.jsx)(B, { endsAt: en }) }),
                                    null != el && (0, a.jsx)("div", { className: Y.Gv, children: el }),
                                    eO && (0, a.jsx)("div", { className: Y.Cj }),
                                ],
                            }),
                            eO && (0, a.jsx)("div", { className: Y.yk, children: eN ? eI : eM }),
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
          ? (0, a.jsx)("img", { src: t, alt: "", className: r()(Y.eq, n), draggable: "false" })
          : t;
}

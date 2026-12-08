n.d(t, { V: () => ez, Z: () => eW });
var l = n(477900),
    i = n(582128),
    r = n(503698),
    a = n.n(r),
    s = n(115560),
    o = n(494012);
n(270544);
var u = n(855986),
    c = n(113325),
    d = n(516521),
    m = n(331322),
    p = n(834730),
    g = n(534514),
    f = n(43990),
    h = n(509434);
if (/^(221552|614256)$/.test(n.j)) var A = n(141628);
if (/^(221552|614256)$/.test(n.j)) var x = n(815021);
if (/^(221552|614256)$/.test(n.j)) var v = n(858899);
var E = n(289873),
    C = n(793574),
    j = n(688810),
    I = n(660298),
    b = n(294323),
    S = n(409626),
    y = n(692969),
    _ = n(980822),
    N = n(201718),
    w = n(741534),
    R = n(633075),
    k = n(851767),
    T = n(61881),
    D = n(735321),
    L = n(100663),
    M = n(384377),
    P = n(591410),
    O = n(246356),
    G = n(634110),
    V = n(802494),
    F = n(310209),
    H = n(46653),
    U = n(287809),
    z = n(129230),
    W = n(427262),
    $ = n(871123),
    K = n(453774),
    B = n(831024),
    Y = n(44724),
    Z = n(310784),
    X = n.n(Z),
    Q = n(778712),
    q = n(318254),
    J = n(366010),
    ee = n(890856),
    et = n(821609),
    en = n(775602),
    el = n(587895),
    ei = n(713517),
    er = n(993046),
    ea = n(413599),
    es = n(627001),
    eo = n(532423),
    eu = n(205177),
    ec = n(317560),
    ed = n(306984),
    em = n(366523),
    ep = n(652215),
    eg = n(682901),
    ef = n(792996),
    eh = n(902344);
let eA = Object.freeze({
        size: 0,
        iconSize: 20,
        iconInset: 12,
        buttonInset: 8,
        avatarSize: Q._3.SIZE_24,
        wishlistButtonSize: "md",
    }),
    ex = X()("#000000").darken(1.5).alpha(0.9).hex(),
    ev = X()("#000000").alpha(0).hex(),
    eE = `linear-gradient(to top, ${ex} 30%, ${ev} 80%)`;
function eC(e) {
    let {
            sku: t,
            targetUser: n,
            isTargetingCurrentUser: r,
            source: s,
            showIcons: o,
            guildId: c,
            channelId: d,
            analyticsLocations: m,
            onCardClick: g,
            onButtonClick: h,
        } = e,
        A = i.useRef(null),
        x = (0, u.bG)([ea.A], () => (0, J.M)(ea.A.theme)),
        v = (0, u.bG)([en.Ay], () => en.Ay.useReducedMotion),
        { isHoveringOrFocusing: E } = (0, ei.A)(A),
        { guildId: C } = (0, $.nG)(t.applicationId),
        j = (0, u.bG)([el.A], () => el.A.getApplication(t.applicationId)),
        { primaryIconAsset: I, primaryIconLabel: b } = i.useMemo(() => (0, $.Cv)(t, t.applicationId), [t]),
        {
            priceComponent: S,
            extendedHeight: y,
            displayPrice: _,
            purchaseButtonText: N,
        } = (function (e) {
            let { sku: t, priceSetAssignmentPurchaseType: n } = e,
                r = (0, er.ou)({ sku: t, priceSetAssignmentPurchaseType: n }),
                { normalPrice: a, discountedPrice: s, discountPercent: o, userPrice: u } = (0, er.j9)(r),
                c = (0, eu.$)(r, u),
                d = null != u,
                m = i.useMemo(
                    () =>
                        null != t && null != t.orbsReward && t.orbsReward > 0
                            ? (0, l.jsx)("div", {
                                  className: eh.pt,
                                  children: (0, l.jsx)(p.E, {
                                      variant: "body-sm/semibold",
                                      color: "currentColor",
                                      children: ef.intl.format(ef.t.GiVd2Q, {
                                          orbCount: t.orbsReward,
                                          orbIconHook: () =>
                                              (0, l.jsx)(
                                                  q.OrbsIcon,
                                                  { size: "xs", color: "currentColor" },
                                                  "orbs-icon",
                                              ),
                                      }),
                                  }),
                              })
                            : null,
                    [t],
                );
            return null != t && d
                ? null != o && null != s
                    ? {
                          priceComponent: (0, l.jsxs)("div", {
                              children: [
                                  (0, l.jsxs)("div", {
                                      className: eh.p6,
                                      children: [
                                          null != a &&
                                              (0, l.jsx)(p.E, {
                                                  className: eh.of,
                                                  variant: "body-md/medium",
                                                  color: "text-muted",
                                                  lineClamp: 1,
                                                  children: a,
                                              }),
                                          (0, l.jsx)(p.E, {
                                              variant: "body-md/semibold",
                                              color: "text-overlay-light",
                                              lineClamp: 1,
                                              children: s,
                                          }),
                                          (0, l.jsxs)(p.E, {
                                              variant: "body-md/semibold",
                                              color: "text-feedback-positive",
                                              lineClamp: 1,
                                              children: ["(", o, ")"],
                                          }),
                                      ],
                                  }),
                                  m,
                              ],
                          }),
                          extendedHeight: null != m,
                          displayPrice: u,
                          purchaseButtonText: c,
                      }
                    : {
                          priceComponent: (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)(p.E, {
                                      variant: "body-md/semibold",
                                      color: "text-overlay-light",
                                      lineClamp: 1,
                                      children: a,
                                  }),
                                  m,
                              ],
                          }),
                          extendedHeight: !1,
                          displayPrice: u,
                          purchaseButtonText: c,
                      }
                : { priceComponent: null, extendedHeight: !1, displayPrice: u, purchaseButtonText: c };
        })({ sku: t, priceSetAssignmentPurchaseType: r ? ep.lid.DEFAULT : ep.lid.GIFT }),
        w = i.useCallback(
            (e) => {
                (e.stopPropagation(),
                    g?.(),
                    (0, ec.R)({
                        skuId: t.id,
                        applicationId: t.applicationId,
                        isStorefront: !1,
                        giftRecipient: n,
                        giftingOrigin: eg.vQ.GUILD_CHANNEL,
                        analyticsLocations: m,
                    }));
            },
            [t.id, t.applicationId, n, m, g],
        ),
        R = i.useCallback(
            (e) => {
                (e.stopPropagation(),
                    h?.(),
                    (0, ed.a)(
                        t,
                        { isGift: !r, giftRecipient: n, giftingOrigin: eg.vQ.GUILD_CHANNEL },
                        { analyticsLocations: m, guildId: C },
                    ));
            },
            [t, n, r, m, C, h],
        );
    return (0, l.jsxs)(ee.s, {
        onClick: w,
        className: a()(eh.Nr, { [eh.Zl]: !v, [eh.BN]: x, [eh.YF]: E }),
        ref: A,
        "aria-label": t.name,
        children: [
            (0, l.jsx)(es.P, { spec: eA, application: j }),
            o && !r && s === G.uS.WISHLIST
                ? (0, l.jsx)(eo.n, { spec: eA, user: n, guildId: c ?? void 0, channelId: d ?? void 0 })
                : null,
            (0, l.jsx)(em.e, {
                shape: "custom",
                sku: t,
                containerClassName: eh.Vl,
                foregroundImageClassName: eh.wP,
                backgroundImageClassName: eh.GC,
                cssPosition: "absolute",
            }),
            (0, l.jsx)("div", { className: eh.iZ, style: { background: eE } }),
            (0, l.jsx)(et.N, {
                theme: ep.NJ8.DARK,
                children: (e) =>
                    (0, l.jsxs)("div", {
                        className: a()(eh.zH, e),
                        children: [
                            (0, l.jsxs)("div", {
                                className: a()(eh.gn, { [eh.ov]: null == S, [eh.w4]: y }),
                                children: [
                                    null != I && (0, l.jsx)("img", { src: I.toString(), alt: b, className: eh.ye }),
                                    (0, l.jsx)(p.E, {
                                        color: "text-overlay-light",
                                        variant: "body-md/medium",
                                        lineClamp: 1,
                                        children: t.name,
                                    }),
                                ],
                            }),
                            (0, l.jsx)("div", { className: eh.iQ, children: S }),
                        ],
                    }),
            }),
            (0, l.jsx)("div", {
                className: eh.li,
                children: (0, l.jsx)(f.$, {
                    variant: "primary",
                    onClick: R,
                    text: r ? N : null != _ ? ef.intl.format(ef.t.o2WeeD, { price: _ }) : ef.intl.string(ef.t.QAZA5f),
                    minWidth: 0,
                    fullWidth: !0,
                }),
            }),
        ],
    });
}
var ej = n(661492),
    eI = n(146423),
    eb = n(662349);
let eS = n(699976).Z.SIZE_90;
function ey(e) {
    let {
            sku: t,
            targetUser: n,
            isTargetingCurrentUser: r,
            source: a,
            showIcons: s,
            guildId: o,
            channelId: u,
            analyticsLocations: c,
            onCardClick: d,
            onButtonClick: m,
        } = e,
        [p, g] = i.useState(!1),
        { guildId: f } = (0, $.nG)(t.applicationId),
        h = i.useCallback(() => {
            (d?.(),
                (0, ec.R)({
                    skuId: t.id,
                    applicationId: t.applicationId,
                    isStorefront: !1,
                    giftRecipient: n,
                    giftingOrigin: eg.vQ.GUILD_CHANNEL,
                    analyticsLocations: c,
                }));
        }, [t.id, t.applicationId, n, c, d]),
        A = i.useCallback(() => {
            (m?.(),
                (0, ed.a)(
                    t,
                    { isGift: !r, giftRecipient: n, giftingOrigin: eg.vQ.GUILD_CHANNEL },
                    { analyticsLocations: c, guildId: f },
                ));
        }, [t, n, r, c, f, m]),
        { label: x, icon: v } = (0, eb.h)({ wishlistOwner: n, isOwned: !1, shortText: !0 });
    return (0, l.jsxs)(eI.A, {
        sku: t,
        user: n,
        spec: eS,
        onClick: h,
        "aria-label": ef.intl.formatToPlainString(ef.t.ZBB4Ty, { productName: (0, ej.T)(t) }),
        onHoverOrFocusChange: g,
        children: [
            (0, l.jsx)(eb.A, { spec: eS, onClick: A, isHoveringOrFocusing: p, label: x, icon: v }),
            s && !r && a === G.uS.WISHLIST
                ? (0, l.jsx)(eo.n, { spec: eS, user: n, guildId: o ?? void 0, channelId: u ?? void 0 })
                : null,
        ],
    });
}
var e_ = n(910200),
    eN = n(487887),
    ew = n(518477),
    eR = n(774240);
let ek = `vc-gifting-${(0, s.A)()}`,
    eT = Object.freeze([]);
function eD(e) {
    let { className: t, "aria-label": n, "aria-labelledby": i, children: r } = e,
        { ref: s, height: u = 1 / 0 } = (0, o.Ay)(),
        { ref: m, height: p = 1 / 0 } = (0, o.Ay)(),
        g = p > u ? d.Ch : "div";
    return (0, l.jsx)("div", {
        onClick: (e) => e.stopPropagation(),
        children: (0, l.jsx)(O.A, {
            children: (0, l.jsx)(c.lG, {
                "aria-label": n,
                "aria-labelledby": i,
                modal: !1,
                children: (0, l.jsx)("div", {
                    ref: s,
                    className: a()(t, eR.kL),
                    children: (0, l.jsx)(g, { className: eR.U, children: (0, l.jsx)("div", { ref: m, children: r }) }),
                }),
            }),
        }),
    });
}
function eL(e) {
    let { application: t } = e;
    if (null == t) return null;
    let n = t.getIconURL(eN.iu.SMALL);
    return (0, l.jsxs)(m.B, {
        direction: "horizontal",
        gap: 4,
        align: "center",
        children: [
            null != n && (0, l.jsx)("img", { className: eR.In, src: n, alt: t.name }),
            (0, l.jsx)(p.E, { variant: "body-sm/normal", children: t.name }),
        ],
    });
}
function eM(e) {
    let { user: t, isGift: n } = e,
        i = ef.intl.string(ef.t.kv4lSp),
        r = ef.intl.string(ef.t.vzZoSF);
    return (
        n &&
            ((i = null != t ? ef.intl.format(ef.t.YwV901, { username: W.Ay.getName(t) }) : ef.intl.string(ef.t.qCmNFr)),
            (r = ef.intl.string(ef.t.SSgrne))),
        (0, l.jsxs)(m.B, {
            direction: "vertical",
            gap: 4,
            children: [
                (0, l.jsx)(g.D, { id: ek, variant: "body-md/normal", children: i }),
                (0, l.jsx)(p.E, { variant: "body-sm/medium", color: "text-subtle", children: r }),
            ],
        })
    );
}
function eP(e) {
    let { application: t, onClose: n } = e,
        r = t?.id,
        a = i.useCallback(() => {
            null != r && (0, Y.G)({ applicationId: r });
        }, [r]),
        s = i.useCallback(() => {
            null != r && (n(), (0, Y.default)({ applicationId: r }));
        }, [r, n]);
    return null == t
        ? null
        : (0, l.jsx)(f.$, {
              variant: "secondary",
              icon: h.LinkExternalSmallIcon,
              iconPosition: "end",
              text: ef.intl.format(ef.t["HDT/rg"], { applicationName: t.name }),
              onClick: s,
              onMouseDown: a,
              fullWidth: !0,
          });
}
function eO(e) {
    let { applicationId: t, onClose: n } = e,
        { gameId: i } = (0, _.A)({ applicationId: t }),
        r = (0, y.A)({ gameId: i ?? void 0, source: S.GameProfileSources.VcHeaderActivity });
    return null == r
        ? null
        : (0, l.jsx)(f.$, {
              variant: "primary",
              text: ef.intl.string(ef.t.ajHoOr),
              onClick: (e) => {
                  (n(), r(e));
              },
              fullWidth: !0,
          });
}
function eG(e) {
    let { userId: t, applicationId: n, channel: l, numItems: r } = e,
        a = i.useMemo(() => [t], [t]),
        s = i.useMemo(() => (null != n ? [n] : []), [n]),
        {
            status: o,
            recommendations: u,
            skusToUserAndReason: c,
        } = (0, V.XQ)({ userIds: a, applicationIds: s, numItems: r }),
        d = (function (e, t) {
            let [n, l] = i.useState(() => ({ items: e, orderedItems: e }));
            return (
                n.items !== e &&
                    l((n) => {
                        let l = [
                            ...n.orderedItems.map((n) => e.find((e) => t(n, e))).filter((e) => null != e),
                            ...e.filter((e) => !n.orderedItems.some((n) => t(n, e))),
                        ];
                        return { items: e, orderedItems: l };
                    }),
                n.orderedItems
            );
        })("loading" === o ? eT : u, eV),
        m = i.useMemo(() => {
            let { hasWishlist: e, hasPopular: t } = (0, $.wH)(u, c, new Set(a));
            return e && t;
        }, [u, c, a]);
    return (
        i.useEffect(() => {
            0 !== u.length &&
                z.default.track(ep.HAw.COMMERCE_SHOP_VC_GIFT_BUTTON_VIEWED, {
                    guild_id: l.guild_id,
                    channel_id: l.id,
                    sku_ids: u.map((e) => e.id),
                });
        }, [l.id, l.guild_id, u]),
        { status: o, recommendations: d, skusToUserAndReason: c, hasBothSources: m }
    );
}
function eV(e, t) {
    return e.id === t.id;
}
function eF(e) {
    let { className: t } = e;
    return (0, l.jsxs)("div", {
        className: a()(eR.RQ, t),
        children: [
            (0, l.jsx)("img", {
                className: eR.Vt,
                src: "https://cdn.discordapp.com/assets/content/ca0857da281051f734229e1994112aaa95b21d6f7fce7a1e509357d94c58a949.png",
                alt: "",
            }),
            (0, l.jsx)(p.E, {
                variant: "body-lg/normal",
                color: "text-subtle",
                children: ef.intl.string(ef.t["rTU7/z"]),
            }),
        ],
    });
}
function eH(e) {
    let { text: t, onDismiss: n } = e;
    return (0, l.jsxs)("div", {
        className: eR.OQ,
        children: [
            (0, l.jsx)("div", { className: eR.bC }),
            (0, l.jsxs)(m.B, {
                direction: "horizontal",
                gap: "xs",
                fullWidth: !1,
                align: "center",
                justify: "center",
                children: [
                    (0, l.jsx)(A.ExperimentalGameControllerLinkIcon, { className: eR.Ku, size: "xs" }),
                    (0, l.jsx)(p.E, { variant: "body-xs/normal", children: t }),
                ],
            }),
            (0, l.jsx)(x.J, { size: "xs", onClick: n }),
        ],
    });
}
function eU(e) {
    let { applicationId: t, surface: n } = e,
        i = (0, B.u)({ surface: n, applicationId: t });
    return null == i ? null : (0, l.jsx)(e_.O0, { Icon: i.Icon, text: i.text, endDatetime: i.endsAt });
}
function ez(e) {
    let { className: t, userId: n, applicationId: r, channel: s, onClose: o, canShowCTA: c, onDismissCTA: d } = e;
    (0, N.P)(n);
    let { analyticsLocations: p } = (0, j.Ay)(C.A.SLAYER_STOREFRONT_VC_GIFTING_PANEL),
        g = (0, u.bG)([U.default], () => U.default.getUser(n)),
        f = i.useMemo(() => new R.R({ applicationId: r }), [r]),
        h = (0, u.bG)([k.A], () => k.A.getWidgets(n)?.find((e) => e instanceof R.R && e.applicationId === r)),
        A = (0, u.bG)([H.default], () => H.default.getId()),
        x = n === A,
        S = (function (e) {
            let {
                    currentUserId: t,
                    applicationId: n,
                    onClose: r,
                    canShowCTA: a,
                    onDismissCTA: s,
                    isTargetingCurrentUser: o,
                } = e,
                {
                    isLoading: u,
                    application: c,
                    applicationWidgetConfig: d,
                    profileApplicationWidget: m,
                } = (0, b.A)(a ? t : void 0, a ? n : void 0),
                {
                    fetched: p,
                    hasAlreadyLinked: g,
                    canStartAuthorization: f,
                    startAuthorization: h,
                } = (0, I.RD)(a ? c : void 0),
                { analyticsLocations: A } = (0, j.Ay)(C.A.SLAYER_STOREFRONT_VC_GIFTING_PANEL),
                x = i.useCallback(() => {
                    f && h({ analyticsLocations: A });
                }, [A, f, h]),
                E = i.useCallback(() => {
                    let e = new R.R({ applicationId: n }),
                        l = T.A.getPendingWidgets()?.some((t) => t.getUniqueKey() === e.getUniqueKey()) ?? !1;
                    if (!l && !(0, D.Y5)(e)) {
                        (0, D.eH)() &&
                            (0, v.P0)({
                                text: ef.intl.formatToPlainString(ef.t.PnKwcR, { maxWidgets: 10 }),
                                variant: "critical",
                            });
                        return;
                    }
                    (r(),
                        (0, L.openUserProfileModal)({ userId: t, sourceAnalyticsLocations: A }),
                        l ||
                            ((0, w.un)({ action: "WIDGET_ADDED", ...e.getProfileEditAnalyticsOptions() }),
                            setTimeout(() => (0, M.XA)(ew.jM.WIDGET_ADDED), 700)));
                }, [A, n, t, r]);
            return a && !u && p && null != d
                ? !g && f
                    ? (0, l.jsx)(eH, {
                          text: ef.intl.format(o ? ef.t.YWa8L2 : ef.t.xxPgmT, { onClick: x }),
                          onDismiss: s,
                      })
                    : g && null == m && null != c
                      ? (0, l.jsx)(eH, {
                            text: ef.intl.format(ef.t.QuIwht, { applicationName: c.name, onClick: E }),
                            onDismiss: s,
                        })
                      : null
                : null;
        })({
            currentUserId: A,
            applicationId: r,
            onClose: o,
            canShowCTA: c,
            onDismissCTA: d,
            isTargetingCurrentUser: x,
        }),
        y = (0, K.A)(r),
        {
            status: _,
            recommendations: O,
            skusToUserAndReason: V,
            hasBothSources: z,
        } = eG({ userId: n, applicationId: r, channel: s, numItems: 8 }),
        W = "loading" === _ || null == g,
        $ = i.useMemo(
            () =>
                null == g || 0 === O.length
                    ? []
                    : (O.length > 8 ? O.slice(0, 8) : O).map((e) => {
                          let t = (V[e.id] ?? {})[n] === F.j.WISHLIST;
                          return (0, l.jsx)(
                              ey,
                              {
                                  sku: e,
                                  targetUser: g,
                                  isTargetingCurrentUser: x,
                                  source: t ? G.uS.WISHLIST : G.uS.POPULAR,
                                  guildId: s.guild_id,
                                  channelId: s.id,
                                  showIcons: z,
                                  analyticsLocations: p,
                                  onCardClick: o,
                                  onButtonClick: o,
                              },
                              e.id,
                          );
                      }),
            [g, O, s.guild_id, s.id, V, n, x, z, p, o],
        ),
        B = null != y,
        Y = i.useMemo(() => {
            if (!B) return null;
            let e = x ? "vc_purchase_recommendations" : "vc_gift_recommendations";
            return W
                ? (0, l.jsxs)(m.B, {
                      direction: "vertical",
                      gap: 12,
                      children: [
                          (0, l.jsx)(eU, { applicationId: r, surface: e }),
                          (0, l.jsx)(E.y, { className: eR.Zp }),
                      ],
                  })
                : $.length > 0
                  ? (0, l.jsxs)(m.B, {
                        direction: "vertical",
                        gap: 12,
                        children: [
                            (0, l.jsx)(eU, { applicationId: r, surface: e }),
                            (0, l.jsx)("div", { className: eR.HV, children: $ }),
                        ],
                    })
                  : (0, l.jsxs)(m.B, {
                        direction: "vertical",
                        gap: 12,
                        children: [
                            (0, l.jsx)(eU, { applicationId: r, surface: e }),
                            (0, l.jsx)(eF, { className: eR.Zp }),
                        ],
                    });
        }, [r, B, W, x, $]),
        Z = i.useMemo(
            () =>
                B ? (0, l.jsx)(eP, { application: y, onClose: o }) : (0, l.jsx)(eO, { applicationId: r, onClose: o }),
            [y, r, B, o],
        );
    return (0, l.jsxs)(eD, {
        className: a()(t, { [eR.gi]: !B }),
        "aria-label": B ? void 0 : ef.intl.string(ef.t.EKR8Ps),
        "aria-labelledby": B ? ek : void 0,
        children: [
            (0, l.jsxs)(m.B, {
                className: eR.wx,
                direction: "vertical",
                gap: 12,
                children: [
                    null != g
                        ? (0, l.jsxs)("div", {
                              className: eR.p,
                              children: [
                                  (0, l.jsx)(P.A, {
                                      user: g,
                                      widget: h ?? f,
                                      guildId: s.guild_id,
                                      channelId: s.id,
                                      allowEditing: !1,
                                      disableInteraction: !0,
                                      disableCTA: null != S,
                                      embedded: !0,
                                  }),
                                  S,
                              ],
                          })
                        : (0, l.jsx)(eL, { application: y }),
                    B && (0, l.jsx)(eM, { user: g, isGift: !x }),
                ],
            }),
            Y,
            Z,
        ],
    });
}
function eW(e) {
    let { className: t, userId: n, applicationId: r, channel: a, onClose: s } = e,
        { analyticsLocations: o } = (0, j.Ay)(C.A.SLAYER_STOREFRONT_VC_GIFTING_PANEL),
        c = (0, u.bG)([U.default], () => U.default.getUser(n)),
        d = n === (0, u.bG)([H.default], () => H.default.getId()),
        p = (0, K.A)(r),
        {
            status: g,
            recommendations: f,
            skusToUserAndReason: h,
            hasBothSources: A,
        } = eG({ userId: n, applicationId: r, channel: a, numItems: 8 }),
        x = "loading" === g || null == c,
        [v, I] = i.useMemo(() => {
            if (null == c || 0 === f.length) return [null, []];
            let e = f.length > 7 ? f.slice(0, 7) : f,
                t = (h[e[0].id] ?? {})[n] === F.j.WISHLIST;
            return [
                (0, l.jsx)(eC, {
                    sku: e[0],
                    targetUser: c,
                    isTargetingCurrentUser: d,
                    source: t ? G.uS.WISHLIST : G.uS.POPULAR,
                    guildId: a.guild_id,
                    channelId: a.id,
                    showIcons: A,
                    analyticsLocations: o,
                    onCardClick: s,
                    onButtonClick: s,
                }),
                e.slice(1).map((e) => {
                    let t = (h[e.id] ?? {})[n] === F.j.WISHLIST;
                    return (0, l.jsx)(
                        ey,
                        {
                            sku: e,
                            targetUser: c,
                            isTargetingCurrentUser: d,
                            source: t ? G.uS.WISHLIST : G.uS.POPULAR,
                            guildId: a.guild_id,
                            channelId: a.id,
                            showIcons: A,
                            analyticsLocations: o,
                            onCardClick: s,
                            onButtonClick: s,
                        },
                        e.id,
                    );
                }),
            ];
        }, [c, f, h, n, d, a.guild_id, a.id, A, o, s]),
        b = i.useMemo(
            () =>
                x
                    ? (0, l.jsx)(E.y, { className: eR.kc })
                    : null != v || I.length > 0
                      ? (0, l.jsxs)(m.B, {
                            direction: "vertical",
                            gap: 12,
                            children: [
                                (0, l.jsx)(eU, {
                                    applicationId: r,
                                    surface: d ? "vc_purchase_recommendations" : "vc_gift_recommendations",
                                }),
                                v,
                                (0, l.jsx)("div", { className: eR.aS, children: I }),
                            ],
                        })
                      : (0, l.jsx)(eF, { className: eR.kc }),
            [r, x, d, v, I],
        );
    return (0, l.jsxs)(eD, {
        className: t,
        "aria-labelledby": ek,
        children: [
            (0, l.jsxs)(m.B, {
                className: eR.wx,
                direction: "vertical",
                gap: 12,
                children: [(0, l.jsx)(eL, { application: p }), (0, l.jsx)(eM, { user: c, isGift: !d })],
            }),
            b,
            (0, l.jsx)(eP, { application: p, onClose: s }),
        ],
    });
}

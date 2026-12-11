n.d(t, { Ay: () => H, aC: () => V });
var l,
    r,
    i,
    a = n(477900),
    o = n(582128),
    s = n(855986),
    u = n(477782),
    c = n(793574),
    d = n(688810),
    f = n(414636),
    p = n(821925),
    _ = n(46653),
    R = n(886913),
    A = n(986630),
    E = n(722258),
    h = n(575593),
    O = n(129230),
    g = n(652215),
    b =
        (((l = {}).LOOK_OPENED = "look_opened"),
        (l.MENU_VIEWED = "menu_viewed"),
        (l.COACHMARK_VIEWED = "coachmark_viewed"),
        (l.COACHMARK_CTA_CLICKED = "coachmark_cta_clicked"),
        (l.COACHMARK_DISMISSED = "coachmark_dismissed"),
        l),
    v = (((r = {}).ROW_VIEWED = "row_viewed"), (r.ROW_CLICKED = "row_clicked"), r);
function I(e) {
    let { action: t, skuId: n, productType: l, isDisabled: r, source: i } = e;
    O.default.track(g.HAw.SHOP_THIS_LOOK_ROW_ACTION, {
        action: t,
        sku_id: n,
        product_type: (function (e) {
            switch (e) {
                case h.R.PROFILE_FRAME:
                    return "profile_frame";
                case h.R.PROFILE_EFFECT:
                    return "profile_effect";
                case h.R.AVATAR_DECORATION:
                    return "avatar_decoration";
                case h.R.NAMEPLATE:
                    return "nameplate";
                default:
                    return;
            }
        })(l),
        is_disabled: r,
        source: i ?? void 0,
    });
}
var x =
        (((i = {})[(i.SHOP = 1)] = "SHOP"),
        (i[(i.QUEST = 2)] = "QUEST"),
        (i[(i.PREMIUM_PROMOTION = 3)] = "PREMIUM_PROMOTION"),
        (i[(i.REWARD = 4)] = "REWARD"),
        (i[(i.INTERNAL = 5)] = "INTERNAL"),
        i),
    S = n(856383),
    m = n(503698),
    C = n.n(m),
    N = n(834730),
    k = n(682301),
    j = n(623373),
    P = n(536572),
    T = n(195684),
    M = n(146587),
    y = n(728500);
function L() {
    return (0, a.jsxs)("div", {
        className: y.nM,
        "aria-hidden": !0,
        children: [
            (0, a.jsx)("div", { className: y.VH, children: (0, a.jsx)("div", { className: y.Qc }) }),
            (0, a.jsxs)("div", {
                className: C()(y.Qq, y.Um),
                children: [(0, a.jsx)("div", { className: y.Iz }), (0, a.jsx)("div", { className: y.wS })],
            }),
        ],
    });
}
function D(e) {
    let { skuId: t, disabled: n = !1, source: l } = e,
        { product: r, state: i } = (0, k.IK)(t, { needsCategory: !1, shouldFetchProduct: !1 }),
        u = (0, s.bG)(
            [p.A],
            () =>
                p.A.getProductsForSku(t)
                    ?.flatMap((e) => e.skus)
                    .find((e) => e.id === t),
            [t],
        ),
        c = o.useRef(!1);
    if (
        (o.useEffect(() => {
            null == r ||
                c.current ||
                ((c.current = !0),
                I({ action: v.ROW_VIEWED, skuId: t, productType: (0, j.YW)(r) ?? void 0, isDisabled: n, source: l }));
        }, [r, t, n, l]),
        "loading" === i)
    )
        return (0, a.jsx)(L, {});
    if (null == r) return null;
    let d = (0, j.YW)(r),
        f =
            null != d
                ? (function (e) {
                      switch (e) {
                          case h.R.AVATAR_DECORATION:
                              return M.intl.string(M.t["7v0T9P"]);
                          case h.R.PROFILE_EFFECT:
                              return M.intl.string(M.t.wR5wOo);
                          case h.R.NAMEPLATE:
                              return M.intl.string(M.t.x5CoXR);
                          case h.R.PROFILE_FRAME:
                              return M.intl.string(M.t.GWrZOd);
                          default:
                              return;
                      }
                  })(d)
                : void 0;
    return (0, a.jsxs)("div", {
        className: C()(y.nM, { [y.r9]: n }),
        children: [
            (0, a.jsx)("div", { className: y.VH, children: (0, a.jsx)(T.O, { product: r, sku: u }) }),
            (0, a.jsxs)("div", {
                className: y.Qq,
                children: [
                    (0, a.jsx)(N.E, { variant: "body-sm/medium", color: "text-default", children: (0, P.VG)(r) }),
                    null != f && (0, a.jsx)(N.E, { variant: "body-xs/normal", color: "text-subtle", children: f }),
                ],
            }),
        ],
    });
}
var U = n(996988),
    w = n(873909);
function F(e, t) {
    return (
        e.length === t.length &&
        e.every(
            (e, n) =>
                e.skuId === t[n].skuId &&
                e.isShoppableItem === t[n].isShoppableItem &&
                e.productType === t[n].productType &&
                e.fetchState === t[n].fetchState &&
                e.hasProduct === t[n].hasProduct,
        )
    );
}
function V(e, t, n) {
    let l = (0, s.bG)([_.default], () => _.default.getId() === e.id),
        r = (0, R.g)(e.id, t),
        i = "full_profile_button" === n ? c.A.FULL_PROFILE_SHOP_THIS_LOOK_BUTTON : c.A.USER_PROFILE_OVERFLOW_MENU,
        { analyticsLocations: h } = (0, d.Ay)(i),
        O =
            "full_profile_button" === n
                ? (0, a.jsx)(K, { source: "full_profile_button" })
                : n === U.d.MODAL_V2
                  ? (0, a.jsx)(K, { source: "full_profile_overflow_menu" })
                  : null,
        g = (0, f.n8)(e, t, O, i),
        [b, m] = o.useState(() => new Set()),
        C = (0, s.bG)(
            [p.A],
            () =>
                r.map((e) => {
                    let t = p.A.getProductsForSku(e)?.[0],
                        n = p.A.getProductsForSku(e)
                            ?.flatMap((e) => e.skus)
                            .find((t) => t.id === e);
                    return {
                        skuId: e,
                        fetchState: p.A.getFetchStateForSku(e),
                        hasProduct: null != t && null != A.A.fromStorefrontProductRecord(t),
                        isShoppableItem:
                            null != n &&
                            ("function" != typeof n.isAvailable
                                ? (S.A.captureMessage("isShoppableCollectibleSku: sku missing isAvailable()", {
                                      extra: { skuId: n.id, skuType: n.type },
                                  }),
                                  !1)
                                : n.isAvailable() && n.tenantMetadata?.collectibles?.sourceType === x.SHOP),
                        productType: n?.tenantMetadata?.collectibles?.type,
                    };
                }),
            [r],
            F,
        ),
        N = r.length > 0 || null != g,
        k = C.filter((e) => {
            let { skuId: t, fetchState: n } = e;
            return null != n && !b.has(t);
        });
    k.length > 0 &&
        m(
            new Set([
                ...b,
                ...k.map((e) => {
                    let { skuId: t } = e;
                    return t;
                }),
            ]),
        );
    let j =
        null != g ||
        C.some((e) => {
            let { skuId: t, fetchState: n, hasProduct: l } = e;
            return l || "loading" === n || (null == n && !b.has(t));
        });
    return {
        visible: !l && N,
        label: null != g ? M.intl.string(w.default["2PKrQO"]) : M.intl.string(M.t.xNdRDO),
        contents: (0, a.jsxs)(a.Fragment, {
            children: [
                g,
                (0, a.jsx)(u.rX, {
                    children: C.map((e, t) => {
                        let { skuId: l, isShoppableItem: r, productType: o } = e;
                        return (0, a.jsx)(
                            u.Dr,
                            {
                                id: `shop-this-look-${l}`,
                                navigable: r,
                                disabled: !r,
                                keepItemStyles: r,
                                render: (e) => {
                                    let { disabled: r } = e;
                                    return (0, a.jsxs)(a.Fragment, {
                                        children: [
                                            0 === t && null == g ? O : null,
                                            (0, a.jsx)(D, { skuId: l, disabled: r, source: n }),
                                        ],
                                    });
                                },
                                action: r
                                    ? () => {
                                          (I({
                                              action: v.ROW_CLICKED,
                                              skuId: l,
                                              productType: o,
                                              isDisabled: !1,
                                              source: n,
                                          }),
                                              (0, E.B)({ skuId: l, analyticsLocations: h, analyticsSource: i }));
                                      }
                                    : void 0,
                            },
                            l,
                        );
                    }),
                }),
            ],
        }),
        hasRenderableContent: j,
    };
}
function K(e) {
    let { source: t } = e;
    return (
        o.useEffect(() => {
            var e;
            ((e = b.LOOK_OPENED),
                O.default.track(g.HAw.SHOP_THIS_LOOK_MENU_ACTION, { action: e, source: t ?? void 0 }));
        }, [t]),
        null
    );
}
function H(e, t, n) {
    let { visible: l, label: r, contents: i } = V(e, t, n);
    return l ? (0, a.jsx)(u.Dr, { id: "shop-this-look", label: r, children: i }) : null;
}

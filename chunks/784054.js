n.d(t, { A: () => k });
var r = n(477900),
    i = n(582128),
    l = n(503698),
    a = n.n(l),
    s = n(837381),
    u = n(741918),
    o = n(646514),
    c = n(866665),
    d = n(939249),
    p = n(820081),
    f = n(307301),
    I = n(260762),
    m = n(298072),
    g = n(317097),
    h = n(466459),
    v = n(623373),
    x = n(561769),
    C = n(758836),
    A = n(146587),
    _ = n(699704);
function E(e) {
    let {
            product: t,
            onVariantEnter: n,
            onVariantExit: l,
            isCollapsed: o,
            wrap: c,
            overflowProps: d,
            onTrackClick: p,
            parentTabIndex: f,
        } = e,
        g = (0, m.Q)(t),
        {
            shownVariants: h,
            totalVariants: x,
            hasOverflow: C,
        } = i.useMemo(() => {
            let e = d?.maxVariantsToShow;
            return (0, v.B1)(t)
                ? null == e || e >= t.variants.length
                    ? { shownVariants: t.variants, totalVariants: t.variants.length, hasOverflow: !1 }
                    : { shownVariants: t.variants.slice(0, e - 1), totalVariants: t.variants.length, hasOverflow: !0 }
                : { shownVariants: [], totalVariants: 0, hasOverflow: !1 };
        }, [t, d?.maxVariantsToShow]),
        A = i.useCallback(
            (e, n) => {
                (e.stopPropagation(), (0, m.n)(t, n));
            },
            [t],
        ),
        E = i.useId(),
        y = (0, I.A)(`shop-variants-group-${t.storeListingId}-${E}`, u.Gl.HORIZONTAL);
    return 0 === h.length
        ? null
        : (0, r.jsx)(s.hD, {
              navigator: y,
              children: (0, r.jsx)(s.PR, {
                  children: (e) => {
                      let { ref: i, ...s } = e;
                      return (0, r.jsxs)("div", {
                          className: a()({ [_.yZ]: o, [_.sz]: !o, [_.LV]: c }, _.lO),
                          ref: i,
                          ...s,
                          tabIndex: -1 === f ? -1 : s.tabIndex,
                          children: [
                              h.map((e, t) =>
                                  (0, r.jsx)(
                                      b,
                                      {
                                          variant: e,
                                          variantIndex: t,
                                          isSelected: t === g,
                                          onVariantEnter: () => n(t),
                                          onVariantExit: l,
                                          zIndex: x - Math.abs(g - t),
                                          onVariantClick: A,
                                          onTrackClick: p,
                                          parentTabIndex: f,
                                      },
                                      e.variantValue,
                                  ),
                              ),
                              null != d &&
                                  C &&
                                  (0, r.jsx)(R, {
                                      zIndex: g >= d.maxVariantsToShow - 1 ? x + 1 : 0,
                                      isSelected: g >= d.maxVariantsToShow - 1,
                                      onOverflowClick: d.onClick,
                                      onTrackClick: p,
                                      storeListingId: t.storeListingId,
                                      parentTabIndex: f,
                                  }),
                          ],
                      });
                  },
              }),
          });
}
function b(e) {
    let {
            variant: t,
            variantIndex: n,
            isSelected: l,
            onVariantClick: u,
            onVariantEnter: o,
            onVariantExit: p,
            zIndex: f,
            onTrackClick: I,
            parentTabIndex: m,
        } = e,
        { onFocus: g, ...v } = (0, s.rm)(`shop-variants-group-${t.storeListingId}-${t.variantLabel}`),
        { isPurchased: x } = (0, h.h)(t),
        E = i.useCallback(
            (e) => {
                (I?.(C.sH.VARIANT_CLICK, n), u(e, n), g());
            },
            [u, g, n, I],
        ),
        b = x ? `${t.variantLabel}, ${A.intl.string(A.t["6cfuDj"])}` : t.variantLabel;
    return (0, r.jsx)(c.m, {
        text: A.intl.string(A.t["6cfuDj"]),
        shouldShow: x,
        ariaHidden: !0,
        children: (0, r.jsx)(d.D, {
            "aria-label": b,
            onClick: E,
            onMouseEnter: o,
            onMouseLeave: p,
            className: a()(_.bP, { [_.wH]: l }),
            style: { backgroundColor: t.variantValue, zIndex: f },
            ...v,
            tabIndex: -1 === m ? -1 : v.tabIndex,
            children: x && (0, r.jsx)(y, { variant: t }),
        }),
    });
}
function y(e) {
    let { variant: t } = e,
        n = i.useMemo(() => (0, g.qt)(t.variantValue) && 0.3 > (0, g.OK)((0, g.LX)(t.variantValue)), [t.variantValue]);
    return (0, r.jsx)(p.CheckmarkSmallBoldIcon, {
        className: _.U,
        color: n ? o.A.colors.BLACK.css : o.A.colors.WHITE.css,
    });
}
function R(e) {
    let { zIndex: t, isSelected: n, onOverflowClick: l, storeListingId: u, onTrackClick: o, parentTabIndex: c } = e,
        { onFocus: p, ...I } = (0, s.rm)(`shop-variants-group-${u}-overflow`),
        m = i.useCallback(
            (e) => {
                (e.stopPropagation(), o?.(C.sH.VARIANT_CLICK_MORE), l(e), p());
            },
            [l, p, o],
        );
    return (0, r.jsx)(d.D, {
        "aria-label": A.intl.string(A.t["+0zcgs"]),
        onClick: m,
        className: a()(_.bP, _.V3, { [_.wH]: n }),
        style: { zIndex: t },
        ...I,
        tabIndex: -1 === c ? -1 : I.tabIndex,
        children: (0, r.jsx)(f.PlusSmallIcon, { className: _.ab, color: "white" }),
    });
}
let k = function (e) {
    let {
            skuId: t,
            isCollapsed: n = !1,
            wrap: i = !1,
            onVariantEnter: l,
            onVariantExit: a,
            overflowProps: s,
            onTrackClick: u,
            parentTabIndex: o,
        } = e,
        c = (0, x.Vm)(t);
    return null != c && (0, v.B1)(c)
        ? (0, r.jsx)(E, {
              product: c,
              onVariantEnter: l,
              onVariantExit: a,
              isCollapsed: n,
              wrap: i,
              overflowProps: s,
              onTrackClick: u,
              parentTabIndex: o,
          })
        : null;
};

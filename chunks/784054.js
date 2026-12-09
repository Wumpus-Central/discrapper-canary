n.d(t, { A: () => k });
var r = n(477900),
    i = n(582128),
    s = n(503698),
    l = n.n(s),
    a = n(837381),
    u = n(741918),
    o = n(646514),
    c = n(866665),
    d = n(939249),
    p = n(820081),
    f = n(307301),
    I = n(260762),
    m = n(298072),
    v = n(317097),
    g = n(466459),
    h = n(623373),
    x = n(561769),
    C = n(758836),
    _ = n(792996),
    A = n(699704);
function E(e) {
    let {
            product: t,
            onVariantEnter: n,
            onVariantExit: s,
            isCollapsed: o,
            wrap: c,
            overflowProps: d,
            onTrackClick: p,
            parentTabIndex: f,
        } = e,
        v = (0, m.Q)(t),
        {
            shownVariants: g,
            totalVariants: x,
            hasOverflow: C,
        } = i.useMemo(() => {
            let e = d?.maxVariantsToShow;
            return (0, h.B1)(t)
                ? null == e || e >= t.variants.length
                    ? { shownVariants: t.variants, totalVariants: t.variants.length, hasOverflow: !1 }
                    : { shownVariants: t.variants.slice(0, e - 1), totalVariants: t.variants.length, hasOverflow: !0 }
                : { shownVariants: [], totalVariants: 0, hasOverflow: !1 };
        }, [t, d?.maxVariantsToShow]),
        _ = i.useCallback(
            (e, n) => {
                (e.stopPropagation(), (0, m.n)(t, n));
            },
            [t],
        ),
        E = i.useId(),
        y = (0, I.A)(`shop-variants-group-${t.storeListingId}-${E}`, u.Gl.HORIZONTAL);
    return 0 === g.length
        ? null
        : (0, r.jsx)(a.hD, {
              navigator: y,
              children: (0, r.jsx)(a.PR, {
                  children: (e) => {
                      let { ref: i, ...a } = e;
                      return (0, r.jsxs)("div", {
                          className: l()({ [A.yZ]: o, [A.sz]: !o, [A.LV]: c }, A.lO),
                          ref: i,
                          ...a,
                          tabIndex: -1 === f ? -1 : a.tabIndex,
                          children: [
                              g.map((e, t) =>
                                  (0, r.jsx)(
                                      b,
                                      {
                                          variant: e,
                                          variantIndex: t,
                                          isSelected: t === v,
                                          onVariantEnter: () => n(t),
                                          onVariantExit: s,
                                          zIndex: x - Math.abs(v - t),
                                          onVariantClick: _,
                                          onTrackClick: p,
                                          parentTabIndex: f,
                                      },
                                      e.variantValue,
                                  ),
                              ),
                              null != d &&
                                  C &&
                                  (0, r.jsx)(R, {
                                      zIndex: v >= d.maxVariantsToShow - 1 ? x + 1 : 0,
                                      isSelected: v >= d.maxVariantsToShow - 1,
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
            isSelected: s,
            onVariantClick: u,
            onVariantEnter: o,
            onVariantExit: p,
            zIndex: f,
            onTrackClick: I,
            parentTabIndex: m,
        } = e,
        { onFocus: v, ...h } = (0, a.rm)(`shop-variants-group-${t.storeListingId}-${t.variantLabel}`),
        { isPurchased: x } = (0, g.h)(t),
        E = i.useCallback(
            (e) => {
                (I?.(C.sH.VARIANT_CLICK, n), u(e, n), v());
            },
            [u, v, n, I],
        ),
        b = x ? `${t.variantLabel}, ${_.intl.string(_.t["6cfuDj"])}` : t.variantLabel;
    return (0, r.jsx)(c.m, {
        text: _.intl.string(_.t["6cfuDj"]),
        shouldShow: x,
        ariaHidden: !0,
        children: (0, r.jsx)(d.D, {
            "aria-label": b,
            onClick: E,
            onMouseEnter: o,
            onMouseLeave: p,
            className: l()(A.bP, { [A.wH]: s }),
            style: { backgroundColor: t.variantValue, zIndex: f },
            ...h,
            tabIndex: -1 === m ? -1 : h.tabIndex,
            children: x && (0, r.jsx)(y, { variant: t }),
        }),
    });
}
function y(e) {
    let { variant: t } = e,
        n = i.useMemo(() => (0, v.qt)(t.variantValue) && 0.3 > (0, v.OK)((0, v.LX)(t.variantValue)), [t.variantValue]);
    return (0, r.jsx)(p.CheckmarkSmallBoldIcon, {
        className: A.U,
        color: n ? o.A.colors.BLACK.css : o.A.colors.WHITE.css,
    });
}
function R(e) {
    let { zIndex: t, isSelected: n, onOverflowClick: s, storeListingId: u, onTrackClick: o, parentTabIndex: c } = e,
        { onFocus: p, ...I } = (0, a.rm)(`shop-variants-group-${u}-overflow`),
        m = i.useCallback(
            (e) => {
                (e.stopPropagation(), o?.(C.sH.VARIANT_CLICK_MORE), s(e), p());
            },
            [s, p, o],
        );
    return (0, r.jsx)(d.D, {
        "aria-label": _.intl.string(_.t["+0zcgs"]),
        onClick: m,
        className: l()(A.bP, A.V3, { [A.wH]: n }),
        style: { zIndex: t },
        ...I,
        tabIndex: -1 === c ? -1 : I.tabIndex,
        children: (0, r.jsx)(f.PlusSmallIcon, { className: A.ab, color: "white" }),
    });
}
let k = function (e) {
    let {
            skuId: t,
            isCollapsed: n = !1,
            wrap: i = !1,
            onVariantEnter: s,
            onVariantExit: l,
            overflowProps: a,
            onTrackClick: u,
            parentTabIndex: o,
        } = e,
        c = (0, x.Vm)(t);
    return null != c && (0, h.B1)(c)
        ? (0, r.jsx)(E, {
              product: c,
              onVariantEnter: s,
              onVariantExit: l,
              isCollapsed: n,
              wrap: i,
              overflowProps: a,
              onTrackClick: u,
              parentTabIndex: o,
          })
        : null;
};

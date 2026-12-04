n.d(t, { A: () => y });
var r = n(477900),
    i = n(582128),
    l = n(503698),
    a = n.n(l),
    s = n(837381),
    u = n(741918),
    o = n(646514),
    c = n(866665),
    d = n(939249),
    I = n(820081),
    p = n(307301),
    f = n(260762),
    m = n(298072),
    v = n(317097),
    g = n(466459),
    x = n(623373),
    C = n(561769),
    h = n(758836),
    _ = n(792996),
    A = n(699704);
function E(e) {
    let {
            product: t,
            onVariantEnter: n,
            onVariantExit: l,
            isCollapsed: o,
            wrap: c,
            overflowProps: d,
            onTrackClick: I,
            parentTabIndex: p,
        } = e,
        v = (0, m.Q)(t),
        {
            shownVariants: g,
            totalVariants: C,
            hasOverflow: h,
        } = i.useMemo(() => {
            let e = d?.maxVariantsToShow;
            return (0, x.B1)(t)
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
        R = (0, f.A)(`shop-variants-group-${t.storeListingId}-${E}`, u.Gl.HORIZONTAL);
    return 0 === g.length
        ? null
        : (0, r.jsx)(s.hD, {
              navigator: R,
              children: (0, r.jsx)(s.PR, {
                  children: (e) => {
                      let { ref: i, ...s } = e;
                      return (0, r.jsxs)("div", {
                          className: a()({ [A.yZ]: o, [A.sz]: !o, [A.LV]: c }, A.lO),
                          ref: i,
                          ...s,
                          tabIndex: -1 === p ? -1 : s.tabIndex,
                          children: [
                              g.map((e, t) =>
                                  (0, r.jsx)(
                                      b,
                                      {
                                          variant: e,
                                          variantIndex: t,
                                          isSelected: t === v,
                                          onVariantEnter: () => n(t),
                                          onVariantExit: l,
                                          zIndex: C - Math.abs(v - t),
                                          onVariantClick: _,
                                          onTrackClick: I,
                                          parentTabIndex: p,
                                      },
                                      e.variantValue,
                                  ),
                              ),
                              null != d &&
                                  h &&
                                  (0, r.jsx)(k, {
                                      zIndex: v >= d.maxVariantsToShow - 1 ? C + 1 : 0,
                                      isSelected: v >= d.maxVariantsToShow - 1,
                                      onOverflowClick: d.onClick,
                                      onTrackClick: I,
                                      storeListingId: t.storeListingId,
                                      parentTabIndex: p,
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
            onVariantExit: I,
            zIndex: p,
            onTrackClick: f,
            parentTabIndex: m,
        } = e,
        { onFocus: v, ...x } = (0, s.rm)(`shop-variants-group-${t.storeListingId}-${t.variantLabel}`),
        { isPurchased: C } = (0, g.h)(t),
        E = i.useCallback(
            (e) => {
                (f?.(h.sH.VARIANT_CLICK, n), u(e, n), v());
            },
            [u, v, n, f],
        ),
        b = C ? `${t.variantLabel}, ${_.intl.string(_.t["6cfuDj"])}` : t.variantLabel;
    return (0, r.jsx)(c.m, {
        text: _.intl.string(_.t["6cfuDj"]),
        shouldShow: C,
        ariaHidden: !0,
        children: (0, r.jsx)(d.D, {
            "aria-label": b,
            onClick: E,
            onMouseEnter: o,
            onMouseLeave: I,
            className: a()(A.bP, { [A.wH]: l }),
            style: { backgroundColor: t.variantValue, zIndex: p },
            ...x,
            tabIndex: -1 === m ? -1 : x.tabIndex,
            children: C && (0, r.jsx)(R, { variant: t }),
        }),
    });
}
function R(e) {
    let { variant: t } = e,
        n = i.useMemo(() => (0, v.qt)(t.variantValue) && 0.3 > (0, v.OK)((0, v.LX)(t.variantValue)), [t.variantValue]);
    return (0, r.jsx)(I.CheckmarkSmallBoldIcon, {
        className: A.U,
        color: n ? o.A.colors.BLACK.css : o.A.colors.WHITE.css,
    });
}
function k(e) {
    let { zIndex: t, isSelected: n, onOverflowClick: l, storeListingId: u, onTrackClick: o, parentTabIndex: c } = e,
        { onFocus: I, ...f } = (0, s.rm)(`shop-variants-group-${u}-overflow`),
        m = i.useCallback(
            (e) => {
                (e.stopPropagation(), o?.(h.sH.VARIANT_CLICK_MORE), l(e), I());
            },
            [l, I, o],
        );
    return (0, r.jsx)(d.D, {
        "aria-label": _.intl.string(_.t["+0zcgs"]),
        onClick: m,
        className: a()(A.bP, A.V3, { [A.wH]: n }),
        style: { zIndex: t },
        ...f,
        tabIndex: -1 === c ? -1 : f.tabIndex,
        children: (0, r.jsx)(p.PlusSmallIcon, { className: A.ab, color: "white" }),
    });
}
let y = function (e) {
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
        c = (0, C.Vm)(t);
    return null != c && (0, x.B1)(c)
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

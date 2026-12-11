r.d(t, { a: () => v, O: () => y });
var l = r(477900),
    n = r(582128),
    c = r(503698),
    i = r.n(c),
    o = r(575593),
    u = r(855986),
    s = r(462887),
    a = r(778712),
    d = r(736653),
    _ = r(590180),
    E = r(442759),
    T = r(88686),
    O = r(780898),
    S = r(118555),
    C = r(942426),
    h = r(665411),
    f = r(181774),
    F = r(466797),
    R = r(929283),
    A = r(161906),
    g = r(180171),
    I = r(989099);
function p(e) {
    let { avatarDecoration: t, avatarSize: r } = e,
        n = (0, d.Ay)(),
        c = (0, s.q)(n);
    return (0, l.jsx)(R.i, {
        item: t,
        avatarSize: r,
        isHighlighted: !1,
        avatarPlaceholderSrc: c ? I : g,
        className: A.M,
    });
}
function N(e) {
    let { item: t } = e,
        r = (0, C.A)(t.skuId),
        { accessibilityLabel: c, thumbnailPreviewSrc: i, title: o } = r ?? {},
        u = n.useMemo(() => (0, f.Rc)(i), [i]);
    return null == r
        ? null
        : (0, l.jsxs)("div", {
              className: A.ti,
              children: [
                  (0, l.jsx)("img", {
                      src: "https://cdn.discordapp.com/assets/content/12b31ddb6470a59ecf9103c1aee866f9fdb3331727949eb88029160c02be9e0e.png",
                      alt: c,
                      className: A.Zp,
                  }),
                  (0, l.jsx)("img", { className: A.Hm, src: u, alt: o }),
              ],
          });
}
function P(e) {
    let { item: t } = e;
    return (0, l.jsx)("div", { className: A.uF, children: (0, l.jsx)(h.A, { frame: t }) });
}
function L(e) {
    let { nameplate: t } = e,
        [r, c] = n.useState(!1),
        i = n.useCallback(() => c(!0), []),
        o = n.useCallback(() => c(!1), []);
    return null == t
        ? null
        : (0, l.jsx)("div", {
              className: A.rz,
              onMouseEnter: i,
              onMouseLeave: o,
              children: (0, l.jsx)(S.A, { nameplate: (0, O.WK)(t), hovered: r, placement: T.u.MINI_PREVIEW }),
          });
}
function v(e) {
    let { product: t, staticPreviewClassName: r } = e,
        { firstAvatarDecoration: n, firstProfileEffect: c, firstNameplate: o } = (0, E.f5)(t),
        u = t.previewAssets?.fgStatic;
    return null != u
        ? (0, l.jsx)("img", { src: u, alt: t.name, className: i()(A.C0, r) })
        : null == n && null == c && null == o
          ? null
          : (0, l.jsxs)("div", {
                className: A.WJ,
                children: [
                    null != c && (0, l.jsx)("div", { className: A.zh, children: (0, l.jsx)(N, { item: c }) }),
                    null != o && (0, l.jsx)("div", { className: A.sY, children: (0, l.jsx)(L, { nameplate: o }) }),
                    null != n &&
                        (0, l.jsx)("div", {
                            className: A.kf,
                            children: (0, l.jsx)(p, { avatarDecoration: n, avatarSize: a._3.SIZE_24 }),
                        }),
                ],
            });
}
function y(e) {
    let { product: t, sku: r } = e,
        n = r?.id ?? t?.skuId,
        c = (0, u.bG)([_.A], () => _.A.getProduct(r?.id)),
        i = t ?? c;
    if (i?.type === o.R.BUNDLE) return (0, l.jsx)(v, { product: i });
    let [s] =
        (i?.type === o.R.VARIANTS_GROUP ? (i.variants?.find((e) => e.skuId === n)?.items ?? i.items) : i?.items) ?? [];
    if (void 0 !== n && n in F.m) return F.m[n].render({ animationState: "on_hover", className: A.Vr });
    switch (s?.type) {
        case o.R.AVATAR_DECORATION:
            return (0, l.jsx)(p, { avatarDecoration: s, avatarSize: a._3.SIZE_40 });
        case o.R.PROFILE_EFFECT:
            return (0, l.jsx)(N, { item: s });
        case o.R.PROFILE_FRAME:
            return (0, l.jsx)(P, { item: s });
        case o.R.NAMEPLATE:
            return (0, l.jsx)(L, { nameplate: s });
        default:
            return null;
    }
}

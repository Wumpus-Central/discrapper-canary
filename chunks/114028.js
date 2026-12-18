var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(837381),
    o = n(855986),
    u = n(939249),
    c = n(329921),
    d = n(27232),
    h = n(406810),
    f = n(111159),
    m = n(403581),
    p = n(369606),
    g = n(866665),
    x = n(521588),
    S = n(713517),
    E = n(724511),
    y = n(850992),
    A = n(318845),
    C = n(407698),
    I = n(941971),
    b = n(287809),
    N = n(129230),
    v = n(927578),
    T = n(807348),
    k = n(246042),
    _ = n(587056),
    j = n(652215),
    R = n(698279),
    O = n(682901),
    P = n(146587),
    w = n(867944),
    L = n(120052);
let D = [8, 8, 8, 8],
    M = "soundboard_guild_",
    { itemIdForIndex: U } = (0, A.J)(M);
function V(e) {
    let { children: t, className: n, isSelected: r, listItemProps: s, onClick: a, ref: o, onFocus: c, ...d } = e,
        h = i.useRef(null),
        { isHoveringOrFocusing: f } = (0, S.A)(h),
        m = i.useCallback(
            (e) => {
                ((h.current = e), "function" == typeof o ? o(e) : null != o && (o.current = e));
            },
            [o],
        );
    return (0, l.jsxs)(u.D, {
        innerRef: m,
        ...s,
        ...d,
        onFocus: (e) => {
            (s.onFocus(), c?.(e));
        },
        className: n,
        onClick: a,
        children: [
            (0, l.jsx)("div", {
                className: L.a$,
                children: (0, l.jsx)(I.A, { hovered: f, selected: r, size: "small" }),
            }),
            t,
        ],
    });
}
function F(e) {
    let { icon: t, isSelected: n, onClick: i, listItemProps: r, isNitroSoundsHighlighted: a = !1, "aria-label": o } = e;
    return (0, l.jsxs)(V, {
        className: s()(L.Yl, { [L.wH]: n, [L.ks]: a }),
        isSelected: n,
        listItemProps: r,
        onClick: i,
        "aria-label": a && null != o ? `${o}, ${P.intl.string(P.t.y2b7CA)}` : o,
        children: [
            a ? (0, l.jsx)("span", { className: L.sU, "aria-hidden": !0 }) : null,
            (0, l.jsx)(t, { className: L.xi, color: "currentColor" }),
            a ? (0, l.jsx)(c.N, { className: L.Qh, size: "md", cutout: "base-lower" }) : null,
        ],
    });
}
function W(e, t, n) {
    let { isSelected: i, listItemProps: r, isNitroLocked: s, hasNewSounds: a, isNitroSoundsCarouselVisible: o } = n;
    switch (e.categoryInfo.type) {
        case T.Cx.FAVORITES:
            return (0, l.jsx)(F, { icon: d.StarIcon, onClick: t, isSelected: i, listItemProps: r }, e.key);
        case T.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(F, { icon: h.ClockIcon, onClick: t, isSelected: i, listItemProps: r }, e.key);
        case T.Cx.GUILD:
            return (0, l.jsxs)(
                V,
                {
                    className: L.L1,
                    isSelected: i,
                    listItemProps: r,
                    onClick: t,
                    children: [
                        (0, l.jsx)(E.A, { guild: e.categoryInfo.guild, isSelected: i, isLocked: s }),
                        a && (0, l.jsx)(x.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }),
                    ],
                },
                e.key,
            );
        case T.Cx.DEFAULTS:
            return (0, l.jsx)(F, { icon: f.ClydeIcon, onClick: t, isSelected: i, listItemProps: r }, e.key);
        case T.Cx.NITRO_PREMIUM:
            return (0, l.jsx)(
                F,
                {
                    icon: m.NitroWheelIcon,
                    "aria-label": P.intl.string(w.default.zzXrvT),
                    isNitroSoundsHighlighted: o,
                    onClick: t,
                    isSelected: i,
                    listItemProps: r,
                },
                e.key,
            );
        case T.Cx.TOP_SOUNDS:
            return (0, l.jsx)(F, { icon: p.TrophyIcon, onClick: t, isSelected: i, listItemProps: r }, e.key);
        default:
            return null;
    }
}
function B(e) {
    let {
            category: t,
            categoryIndex: n,
            onClick: i,
            isSelected: r,
            isNitroLocked: s,
            newSoundCount: o,
            isNitroSoundsCarouselVisible: u,
        } = e,
        c = (0, a.rm)(U(n));
    return t.categoryInfo.type === T.Cx.GUILD
        ? (0, l.jsx)(C.Q, {
              guild: t.categoryInfo.guild,
              subtitle: o > 0 ? P.intl.formatToPlainString(P.t.uXsbSw, { count: o }) : void 0,
              children: W(t, i, {
                  isSelected: r,
                  listItemProps: c,
                  isNitroLocked: s,
                  hasNewSounds: o > 0,
                  isNitroSoundsCarouselVisible: u,
              }),
          })
        : (0, l.jsx)(g.m, {
              text: (function (e) {
                  switch (e.categoryInfo.type) {
                      case T.Cx.FAVORITES:
                          return P.intl.string(P.t.k8fFjp);
                      case T.Cx.FREQUENTLY_USED:
                          return P.intl.string(P.t["+cGVV6"]);
                      case T.Cx.GUILD:
                          return e.categoryInfo.guild.name;
                      case T.Cx.DEFAULTS:
                          return P.intl.string(P.t.Rtvk9X);
                      case T.Cx.NITRO_PREMIUM:
                          return P.intl.string(w.default.zzXrvT);
                      case T.Cx.TOP_SOUNDS:
                          return P.intl.formatToPlainString(P.t.GXs41w, { guildName: e.categoryInfo.guild.name });
                  }
              })(t),
              position: "right",
              align: "center",
              children: W(t, i, {
                  isSelected: r,
                  listItemProps: c,
                  isNitroLocked: s,
                  hasNewSounds: !1,
                  isNitroSoundsCarouselVisible: u,
              }),
          });
}
function G(e, t, n) {
    return e.type === T.Cx.NITRO_PREMIUM
        ? e.isNitroLocked
        : (null == n && e.type === T.Cx.GUILD && !t) || (e.type === T.Cx.GUILD && e.guild.id !== n && !t);
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    soundboardListRef: t,
                    soundsGrid: n,
                    categories: r,
                    shouldUpsellLockedCategories: a,
                    listPadding: u = D,
                    guildId: c,
                    inExpressionPicker: d,
                    newSoundCountByGuildId: h,
                    isNewSound: f,
                    getSectionHeaderHeight: m,
                    isNitroSoundsCarouselVisible: p = !1,
                    onNitroSoundsCategoryClick: g,
                } = e,
                x = i.useRef(null),
                S = (0, o.bG)([b.default], () => b.default.getCurrentUser()),
                E = (0, v.TW)(S, O.PremiumTypes.TIER_2),
                C = i.useCallback(
                    (e) =>
                        (0, _.s)({
                            categoryIndex: e,
                            categories: r,
                            soundsGrid: n,
                            list: t.current,
                            hasNewSounds: (e) => h?.has(e) === !0,
                            isNewSound: f,
                            getSectionHeaderHeight: m,
                        }),
                    [r, h, n, f, t, m],
                ),
                I = i.useRef(null);
            i.useLayoutEffect(() => {
                let e = I.current;
                if (p || null == e) return;
                I.current = null;
                let t = requestAnimationFrame(() => e());
                return () => cancelAnimationFrame(t);
            }, [p]);
            let P = i.useCallback(
                (e, t, n, i) => {
                    let r = a && G(e.categoryInfo, E, c);
                    return (0, l.jsx)(B, {
                        category: e,
                        categoryIndex: t,
                        onClick: function () {
                            (N.default.track(j.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                                location: { page: j.liQ.SOUNDBOARD_POPOUT },
                                guild_id: c ?? null,
                                num_expressions: e.items.length,
                                tab: R.kx.SOUNDBOARD,
                                sticker_pack_id: null,
                                pack_id: null,
                                section: (0, k.A)(e.categoryInfo.type),
                            }),
                                p && e.categoryInfo.type === T.Cx.NITRO_PREMIUM && null != g
                                    ? ((I.current = n), g())
                                    : n());
                        },
                        isSelected: i,
                        isNitroLocked: r,
                        isNitroSoundsCarouselVisible: p,
                        newSoundCount: e.categoryInfo.type === T.Cx.GUILD ? (h?.get(e.categoryInfo.guild.id) ?? 0) : 0,
                    });
                },
                [c, a, E, h, p, g],
            );
            return (0, l.jsx)(A.A, {
                className: s()(d ? L.HZ : L.jv),
                categoryListRef: x,
                expressionsListRef: t,
                store: y.LW,
                categories: r,
                listPadding: u,
                renderCategoryListItem: P,
                getScrollOffsetForCategory: C,
                rowCount: r.length,
                categoryHeight: 40,
                navId: "soundboard-picker-categories",
                itemIdPrefix: M,
            });
        },
        B: G,
    },
);

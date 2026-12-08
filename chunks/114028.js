var l = n(477900),
    i = n(582128),
    r = n(503698),
    s = n.n(r),
    a = n(837381),
    o = n(855986),
    u = n(939249),
    c = n(315629),
    d = n(27232),
    h = n(406810),
    m = n(111159),
    f = n(403581),
    p = n(369606),
    g = n(866665),
    x = n(521588),
    S = n(713517),
    y = n(724511),
    E = n(850992),
    C = n(318845),
    A = n(407698),
    I = n(941971),
    b = n(287809),
    N = n(129230),
    v = n(927578),
    T = n(807348),
    k = n(587056),
    j = n(652215),
    _ = n(698279),
    R = n(682901),
    w = n(792996),
    O = n(130496),
    P = n(120052);
let L = [8, 8, 8, 8],
    M = "soundboard_guild_",
    { itemIdForIndex: D } = (0, C.J)(M);
function U(e) {
    let { children: t, className: n, isSelected: r, listItemProps: s, onClick: a, ref: o, onFocus: c, ...d } = e,
        h = i.useRef(null),
        { isHoveringOrFocusing: m } = (0, S.A)(h),
        f = i.useCallback(
            (e) => {
                ((h.current = e), "function" == typeof o ? o(e) : null != o && (o.current = e));
            },
            [o],
        );
    return (0, l.jsxs)(u.D, {
        innerRef: f,
        ...s,
        ...d,
        onFocus: (e) => {
            (s.onFocus(), c?.(e));
        },
        className: n,
        onClick: a,
        children: [
            (0, l.jsx)("div", {
                className: P.a$,
                children: (0, l.jsx)(I.A, { hovered: m, selected: r, size: "small" }),
            }),
            t,
        ],
    });
}
function V(e) {
    let { icon: t, isSelected: n, onClick: i, listItemProps: r, hasExpressiveGradient: a = !1 } = e;
    return (0, l.jsxs)(U, {
        className: s()(P.Yl, { [P.wH]: n, [P.ks]: a }),
        isSelected: n,
        listItemProps: r,
        onClick: i,
        children: [
            (0, l.jsx)(c.h, { color: "nitro-pink", className: P.cN, hidden: !a, "aria-hidden": !0 }),
            (0, l.jsx)(t, { className: P.xi, color: "currentColor" }),
        ],
    });
}
function F(e, t, n, i, r, s) {
    switch (e.categoryInfo.type) {
        case T.Cx.FAVORITES:
            return (0, l.jsx)(V, { icon: d.StarIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case T.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(V, { icon: h.ClockIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case T.Cx.GUILD:
            return (0, l.jsxs)(
                U,
                {
                    className: P.L1,
                    isSelected: n,
                    listItemProps: i,
                    onClick: t,
                    children: [
                        (0, l.jsx)(y.A, { guild: e.categoryInfo.guild, isSelected: n, isLocked: r }),
                        s && (0, l.jsx)(x.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }),
                    ],
                },
                e.key,
            );
        case T.Cx.DEFAULTS:
            return (0, l.jsx)(V, { icon: m.ClydeIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case T.Cx.NITRO_PREMIUM:
            return (0, l.jsx)(V, { icon: f.NitroWheelIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case T.Cx.TOP_SOUNDS:
            return (0, l.jsx)(V, { icon: p.TrophyIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        default:
            return null;
    }
}
function W(e) {
    let { category: t, categoryIndex: n, onClick: i, isSelected: r, isNitroLocked: s, newSoundCount: o } = e,
        u = (0, a.rm)(D(n));
    return t.categoryInfo.type === T.Cx.GUILD
        ? (0, l.jsx)(A.Q, {
              guild: t.categoryInfo.guild,
              subtitle: o > 0 ? w.intl.formatToPlainString(w.t.uXsbSw, { count: o }) : void 0,
              children: F(t, i, r, u, s, o > 0),
          })
        : (0, l.jsx)(g.m, {
              text: (function (e) {
                  switch (e.categoryInfo.type) {
                      case T.Cx.FAVORITES:
                          return w.intl.string(w.t.k8fFjp);
                      case T.Cx.FREQUENTLY_USED:
                          return w.intl.string(w.t["+cGVV6"]);
                      case T.Cx.GUILD:
                          return e.categoryInfo.guild.name;
                      case T.Cx.DEFAULTS:
                          return w.intl.string(w.t.Rtvk9X);
                      case T.Cx.NITRO_PREMIUM:
                          return w.intl.string(O.default.Nws1CD);
                      case T.Cx.TOP_SOUNDS:
                          return w.intl.formatToPlainString(w.t.GXs41w, { guildName: e.categoryInfo.guild.name });
                  }
              })(t),
              position: "right",
              align: "center",
              children: F(t, i, r, u, s, !1),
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
                    listPadding: u = L,
                    guildId: c,
                    inExpressionPicker: d,
                    newSoundCountByGuildId: h,
                    isNewSound: m,
                    getSectionHeaderHeight: f,
                } = e,
                p = i.useRef(null),
                g = (0, o.bG)([b.default], () => b.default.getCurrentUser()),
                x = (0, v.TW)(g, R.PremiumTypes.TIER_2),
                S = i.useCallback(
                    (e) =>
                        (0, k.s)({
                            categoryIndex: e,
                            categories: r,
                            soundsGrid: n,
                            list: t.current,
                            hasNewSounds: (e) => h?.has(e) === !0,
                            isNewSound: m,
                            getSectionHeaderHeight: f,
                        }),
                    [r, h, n, m, t, f],
                ),
                y = i.useCallback(
                    (e, t, n, i) => {
                        let r = a && G(e.categoryInfo, x, c);
                        return (0, l.jsx)(W, {
                            category: e,
                            categoryIndex: t,
                            onClick: function () {
                                (N.default.track(j.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
                                    location: { page: j.liQ.SOUNDBOARD_POPOUT },
                                    guild_id: c ?? null,
                                    num_expressions: e.items.length,
                                    tab: _.kx.SOUNDBOARD,
                                    sticker_pack_id: null,
                                    pack_id: null,
                                }),
                                    n());
                            },
                            isSelected: i,
                            isNitroLocked: r,
                            newSoundCount:
                                e.categoryInfo.type === T.Cx.GUILD ? (h?.get(e.categoryInfo.guild.id) ?? 0) : 0,
                        });
                    },
                    [c, a, x, h],
                );
            return (0, l.jsx)(C.A, {
                className: s()(d ? P.HZ : P.jv),
                categoryListRef: p,
                expressionsListRef: t,
                store: E.LW,
                categories: r,
                listPadding: u,
                renderCategoryListItem: y,
                getScrollOffsetForCategory: S,
                rowCount: r.length,
                categoryHeight: 40,
                navId: "soundboard-picker-categories",
                itemIdPrefix: M,
            });
        },
        B: G,
    },
);

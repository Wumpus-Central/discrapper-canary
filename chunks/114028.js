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
    v = n(129230),
    N = n(927578),
    k = n(807348),
    T = n(587056),
    j = n(652215),
    _ = n(698279),
    R = n(682901),
    P = n(792996),
    O = n(130496),
    w = n(120052);
let L = [8, 8, 8, 8],
    M = "soundboard_guild_",
    { itemIdForIndex: D } = (0, A.J)(M);
function U(e) {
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
                className: w.a$,
                children: (0, l.jsx)(I.A, { hovered: f, selected: r, size: "small" }),
            }),
            t,
        ],
    });
}
function V(e) {
    let { icon: t, isSelected: n, onClick: i, listItemProps: r, hasExpressiveGradient: a = !1 } = e;
    return (0, l.jsxs)(U, {
        className: s()(w.Yl, { [w.wH]: n, [w.ks]: a }),
        isSelected: n,
        listItemProps: r,
        onClick: i,
        children: [
            (0, l.jsx)(c.h, { color: "nitro-pink", className: w.cN, hidden: !a, "aria-hidden": !0 }),
            (0, l.jsx)(t, { className: w.xi, color: "currentColor" }),
        ],
    });
}
function W(e, t, n, i, r, s) {
    switch (e.categoryInfo.type) {
        case k.Cx.FAVORITES:
            return (0, l.jsx)(V, { icon: d.StarIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case k.Cx.FREQUENTLY_USED:
            return (0, l.jsx)(V, { icon: h.ClockIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case k.Cx.GUILD:
            return (0, l.jsxs)(
                U,
                {
                    className: w.L1,
                    isSelected: n,
                    listItemProps: i,
                    onClick: t,
                    children: [
                        (0, l.jsx)(E.A, { guild: e.categoryInfo.guild, isSelected: n, isLocked: r }),
                        s && (0, l.jsx)(x.a, { bottom: -2, right: -2, showBlurpleTreatment: !0 }),
                    ],
                },
                e.key,
            );
        case k.Cx.DEFAULTS:
            return (0, l.jsx)(V, { icon: f.ClydeIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case k.Cx.NITRO_PREMIUM:
            return (0, l.jsx)(V, { icon: m.NitroWheelIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        case k.Cx.TOP_SOUNDS:
            return (0, l.jsx)(V, { icon: p.TrophyIcon, onClick: t, isSelected: n, listItemProps: i }, e.key);
        default:
            return null;
    }
}
function F(e) {
    let { category: t, categoryIndex: n, onClick: i, isSelected: r, isNitroLocked: s, newSoundCount: o } = e,
        u = (0, a.rm)(D(n));
    return t.categoryInfo.type === k.Cx.GUILD
        ? (0, l.jsx)(C.Q, {
              guild: t.categoryInfo.guild,
              subtitle: o > 0 ? P.intl.formatToPlainString(P.t.uXsbSw, { count: o }) : void 0,
              children: W(t, i, r, u, s, o > 0),
          })
        : (0, l.jsx)(g.m, {
              text: (function (e) {
                  switch (e.categoryInfo.type) {
                      case k.Cx.FAVORITES:
                          return P.intl.string(P.t.k8fFjp);
                      case k.Cx.FREQUENTLY_USED:
                          return P.intl.string(P.t["+cGVV6"]);
                      case k.Cx.GUILD:
                          return e.categoryInfo.guild.name;
                      case k.Cx.DEFAULTS:
                          return P.intl.string(P.t.Rtvk9X);
                      case k.Cx.NITRO_PREMIUM:
                          return P.intl.string(O.default.Nws1CD);
                      case k.Cx.TOP_SOUNDS:
                          return P.intl.formatToPlainString(P.t.GXs41w, { guildName: e.categoryInfo.guild.name });
                  }
              })(t),
              position: "right",
              align: "center",
              children: W(t, i, r, u, s, !1),
          });
}
function B(e, t, n) {
    return e.type === k.Cx.NITRO_PREMIUM
        ? e.isNitroLocked
        : (null == n && e.type === k.Cx.GUILD && !t) || (e.type === k.Cx.GUILD && e.guild.id !== n && !t);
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
                    isNewSound: f,
                    getSectionHeaderHeight: m,
                } = e,
                p = i.useRef(null),
                g = (0, o.bG)([b.default], () => b.default.getCurrentUser()),
                x = (0, N.TW)(g, R.PremiumTypes.TIER_2),
                S = i.useCallback(
                    (e) =>
                        (0, T.s)({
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
                E = i.useCallback(
                    (e, t, n, i) => {
                        let r = a && B(e.categoryInfo, x, c);
                        return (0, l.jsx)(F, {
                            category: e,
                            categoryIndex: t,
                            onClick: function () {
                                (v.default.track(j.HAw.EXPRESSION_PICKER_CATEGORY_SELECTED, {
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
                                e.categoryInfo.type === k.Cx.GUILD ? (h?.get(e.categoryInfo.guild.id) ?? 0) : 0,
                        });
                    },
                    [c, a, x, h],
                );
            return (0, l.jsx)(A.A, {
                className: s()(d ? w.HZ : w.jv),
                categoryListRef: p,
                expressionsListRef: t,
                store: y.LW,
                categories: r,
                listPadding: u,
                renderCategoryListItem: E,
                getScrollOffsetForCategory: S,
                rowCount: r.length,
                categoryHeight: 40,
                navId: "soundboard-picker-categories",
                itemIdPrefix: M,
            });
        },
        B: B,
    },
);

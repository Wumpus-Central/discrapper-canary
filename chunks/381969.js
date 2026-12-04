n(321073);
var i = n(477900),
    l = n(582128),
    r = n(284009),
    s = n.n(r),
    a = n(164636),
    o = n(554146),
    u = n(149468),
    d = n(826673),
    c = n(440293),
    _ = n(599941),
    f = n(960253),
    S = n(164956),
    g = n(976860),
    h = n(808728),
    A = n(71393),
    C = n(129230),
    E = n(486418),
    m = n(920814),
    I = n(284683),
    v = n(634654),
    p = n(652215);
let w = 221552 == n.j ? l.createContext(void 0) : null;
n.d(
    t,
    {},
    {
        A: function (e) {
            let { children: t, initialTab: n, guildId: r } = e,
                s = (0, a.bG)([A.A], () => A.A.getGuild(r)),
                R = (0, a.bG)([S.A], () => S.A.isViewingServerShop(r)),
                T = (0, E.P)(s),
                P = (0, c.w)(r),
                L = s?.features.has(p.GuildFeatures.PRODUCTS_AVAILABLE_FOR_PURCHASE) === !0,
                O = (0, f.Oh)(s?.id),
                b = O && P,
                x = (0, _.Tq)(r)?.server_shop_tab_order,
                { categoryTabs: y, defaultInitialTab: D } = l.useMemo(() => {
                    let e = [],
                        t = m.B.GUILD_SHOP_FULL_PREVIEW;
                    return (
                        R || (L && O)
                            ? (e.push(x === I.HA.PRODUCTS_FIRST ? m.B.GUILD_PRODUCTS : m.B.GUILD_ROLE_SUBSCRIPTIONS),
                              e.push(x === I.HA.PRODUCTS_FIRST ? m.B.GUILD_ROLE_SUBSCRIPTIONS : m.B.GUILD_PRODUCTS),
                              (t = e[0]))
                            : L && !O
                              ? (e.push(m.B.GUILD_PRODUCTS), (t = m.B.GUILD_PRODUCTS))
                              : !L &&
                                O &&
                                (e.push(m.B.GUILD_ROLE_SUBSCRIPTIONS),
                                (t = m.B.GUILD_ROLE_SUBSCRIPTIONS),
                                T && e.push(m.B.GUILD_PRODUCTS_PREVIEW)),
                        { categoryTabs: e, defaultInitialTab: t }
                    );
                }, [R, L, O, x, T]);
            n = n ?? D;
            let [U, N] = l.useState(n),
                j = (T && !b) || U === m.B.GUILD_PRODUCTS_PREVIEW;
            l.useEffect(() => {
                N(n);
            }, [n]);
            let M = l.useCallback(
                    (e) => {
                        (0, d.Dr)(o.M.SERVER_SHOP_PHANTOM_PREVIEW);
                        let t = { ...(0, u.H$)(r) };
                        (U === m.B.GUILD_PRODUCTS_PREVIEW
                            ? (e.stopPropagation(),
                              N(m.B.GUILD_ROLE_SUBSCRIPTIONS),
                              (t.action_taken = v.hN.DISMISS_TAB_PREVIEW))
                            : ((0, g.bG)(p.BVt.CHANNEL(r, h.A.getDefaultChannel(r)?.id)),
                              (t.action_taken = v.hN.DISMISS_FULL_PREVIEW)),
                            C.default.track(p.HAw.GUILD_SHOP_PREVIEW_CLICK, t));
                    },
                    [r, U],
                ),
                B = l.useMemo(
                    () => ({
                        selectedTab: U,
                        setSelectedTab: N,
                        categoryTabs: y,
                        isPhantomPreview: j,
                        handlePreviewDismiss: M,
                    }),
                    [U, y, j, M],
                );
            return (0, i.jsx)(w.Provider, { value: B, children: t });
        },
        k: function () {
            let e = l.useContext(w);
            return (s()(null != e, "must use useGuildShopDisplayContext within a GuildShopDisplayContextProvider"), e);
        },
    },
);

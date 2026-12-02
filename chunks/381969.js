n(321073);
var l = n(477900),
    i = n(582128),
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
    I = n(486418),
    p = n(920814),
    E = n(284683),
    m = n(634654),
    v = n(652215);
let w = 221552 == n.j ? i.createContext(void 0) : null;
n.d(
    t,
    {},
    {
        A: function (e) {
            let { children: t, initialTab: n, guildId: r } = e,
                s = (0, a.bG)([A.A], () => A.A.getGuild(r)),
                R = (0, a.bG)([S.A], () => S.A.isViewingServerShop(r)),
                T = (0, I.P)(s),
                P = (0, c.w)(r),
                y = s?.features.has(v.GuildFeatures.PRODUCTS_AVAILABLE_FOR_PURCHASE) === !0,
                L = (0, f.Oh)(s?.id),
                O = L && P,
                b = (0, _.Tq)(r)?.server_shop_tab_order,
                { categoryTabs: x, defaultInitialTab: D } = i.useMemo(() => {
                    let e = [],
                        t = p.B.GUILD_SHOP_FULL_PREVIEW;
                    return (
                        R || (y && L)
                            ? (e.push(b === E.HA.PRODUCTS_FIRST ? p.B.GUILD_PRODUCTS : p.B.GUILD_ROLE_SUBSCRIPTIONS),
                              e.push(b === E.HA.PRODUCTS_FIRST ? p.B.GUILD_ROLE_SUBSCRIPTIONS : p.B.GUILD_PRODUCTS),
                              (t = e[0]))
                            : y && !L
                              ? (e.push(p.B.GUILD_PRODUCTS), (t = p.B.GUILD_PRODUCTS))
                              : !y &&
                                L &&
                                (e.push(p.B.GUILD_ROLE_SUBSCRIPTIONS),
                                (t = p.B.GUILD_ROLE_SUBSCRIPTIONS),
                                T && e.push(p.B.GUILD_PRODUCTS_PREVIEW)),
                        { categoryTabs: e, defaultInitialTab: t }
                    );
                }, [R, y, L, b, T]);
            n = n ?? D;
            let [U, N] = i.useState(n),
                B = (T && !O) || U === p.B.GUILD_PRODUCTS_PREVIEW;
            i.useEffect(() => {
                N(n);
            }, [n]);
            let M = i.useCallback(
                    (e) => {
                        (0, d.Dr)(o.M.SERVER_SHOP_PHANTOM_PREVIEW);
                        let t = { ...(0, u.H$)(r) };
                        (U === p.B.GUILD_PRODUCTS_PREVIEW
                            ? (e.stopPropagation(),
                              N(p.B.GUILD_ROLE_SUBSCRIPTIONS),
                              (t.action_taken = m.hN.DISMISS_TAB_PREVIEW))
                            : ((0, g.bG)(v.BVt.CHANNEL(r, h.A.getDefaultChannel(r)?.id)),
                              (t.action_taken = m.hN.DISMISS_FULL_PREVIEW)),
                            C.default.track(v.HAw.GUILD_SHOP_PREVIEW_CLICK, t));
                    },
                    [r, U],
                ),
                j = i.useMemo(
                    () => ({
                        selectedTab: U,
                        setSelectedTab: N,
                        categoryTabs: x,
                        isPhantomPreview: B,
                        handlePreviewDismiss: M,
                    }),
                    [U, x, B, M],
                );
            return (0, l.jsx)(w.Provider, { value: j, children: t });
        },
        k: function () {
            let e = i.useContext(w);
            return (s()(null != e, "must use useGuildShopDisplayContext within a GuildShopDisplayContextProvider"), e);
        },
    },
);

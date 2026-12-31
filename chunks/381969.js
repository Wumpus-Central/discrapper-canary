n(321073);
var l = n(477900),
    r = n(582128),
    i = n(284009),
    o = n.n(i),
    s = n(164636),
    a = n(554146),
    u = n(149468),
    c = n(826673),
    d = n(440293),
    v = n(599941),
    f = n(960253),
    g = n(164956),
    p = n(976860),
    m = n(808728),
    _ = n(71393),
    A = n(129230),
    h = n(486418),
    C = n(920814),
    S = n(284683),
    I = n(634654),
    E = n(652215);
let x = 221552 == n.j ? r.createContext(void 0) : null;
n.d(
    t,
    {},
    {
        A: function (e) {
            let { children: t, initialTab: n, guildId: i } = e,
                o = (0, s.bG)([_.A], () => _.A.getGuild(i)),
                w = (0, s.bG)([g.A], () => g.A.isViewingServerShop(i)),
                j = (0, h.P)(o),
                R = (0, d.w)(i),
                P = o?.features.has(E.GuildFeatures.PRODUCTS_AVAILABLE_FOR_PURCHASE) === !0,
                L = (0, f.Oh)(o?.id),
                T = L && R,
                b = (0, v.Tq)(i)?.server_shop_tab_order,
                { categoryTabs: N, defaultInitialTab: y } = r.useMemo(() => {
                    let e = [],
                        t = C.B.GUILD_SHOP_FULL_PREVIEW;
                    return (
                        w || (P && L)
                            ? (e.push(b === S.HA.PRODUCTS_FIRST ? C.B.GUILD_PRODUCTS : C.B.GUILD_ROLE_SUBSCRIPTIONS),
                              e.push(b === S.HA.PRODUCTS_FIRST ? C.B.GUILD_ROLE_SUBSCRIPTIONS : C.B.GUILD_PRODUCTS),
                              (t = e[0]))
                            : P && !L
                              ? (e.push(C.B.GUILD_PRODUCTS), (t = C.B.GUILD_PRODUCTS))
                              : !P &&
                                L &&
                                (e.push(C.B.GUILD_ROLE_SUBSCRIPTIONS),
                                (t = C.B.GUILD_ROLE_SUBSCRIPTIONS),
                                j && e.push(C.B.GUILD_PRODUCTS_PREVIEW)),
                        { categoryTabs: e, defaultInitialTab: t }
                    );
                }, [w, P, L, b, j]);
            n = n ?? y;
            let [O, D] = r.useState(n),
                M = (j && !T) || O === C.B.GUILD_PRODUCTS_PREVIEW;
            r.useEffect(() => {
                D(n);
            }, [n]);
            let U = r.useCallback(
                    (e) => {
                        (0, c.Dr)(a.M.SERVER_SHOP_PHANTOM_PREVIEW);
                        let t = { ...(0, u.H$)(i) };
                        (O === C.B.GUILD_PRODUCTS_PREVIEW
                            ? (e.stopPropagation(),
                              D(C.B.GUILD_ROLE_SUBSCRIPTIONS),
                              (t.action_taken = I.hN.DISMISS_TAB_PREVIEW))
                            : ((0, p.bG)(E.BVt.CHANNEL(i, m.A.getDefaultChannel(i)?.id)),
                              (t.action_taken = I.hN.DISMISS_FULL_PREVIEW)),
                            A.default.track(E.HAw.GUILD_SHOP_PREVIEW_CLICK, t));
                    },
                    [i, O],
                ),
                k = r.useMemo(
                    () => ({
                        selectedTab: O,
                        setSelectedTab: D,
                        categoryTabs: N,
                        isPhantomPreview: M,
                        handlePreviewDismiss: U,
                    }),
                    [O, N, M, U],
                );
            return (0, l.jsx)(x.Provider, { value: k, children: t });
        },
        k: function () {
            let e = r.useContext(x);
            return (o()(null != e, "must use useGuildShopDisplayContext within a GuildShopDisplayContextProvider"), e);
        },
    },
);

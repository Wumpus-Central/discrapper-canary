n(321073);
var l = n(477900),
    r = n(582128),
    i = n(284009),
    o = n.n(i),
    s = n(164636),
    a = n(554146),
    u = n(149468),
    d = n(826673),
    c = n(440293),
    v = n(599941),
    f = n(960253),
    p = n(164956),
    g = n(976860),
    m = n(808728),
    _ = n(71393),
    A = n(129230),
    h = n(486418),
    C = n(920814),
    S = n(284683),
    E = n(634654),
    I = n(652215);
let w = 221552 == n.j ? r.createContext(void 0) : null;
n.d(
    t,
    {},
    {
        A: function (e) {
            let { children: t, initialTab: n, guildId: i } = e,
                o = (0, s.bG)([_.A], () => _.A.getGuild(i)),
                x = (0, s.bG)([p.A], () => p.A.isViewingServerShop(i)),
                R = (0, h.P)(o),
                j = (0, c.w)(i),
                P = o?.features.has(I.GuildFeatures.PRODUCTS_AVAILABLE_FOR_PURCHASE) === !0,
                L = (0, f.Oh)(o?.id),
                T = L && j,
                b = (0, v.Tq)(i)?.server_shop_tab_order,
                { categoryTabs: y, defaultInitialTab: N } = r.useMemo(() => {
                    let e = [],
                        t = C.B.GUILD_SHOP_FULL_PREVIEW;
                    return (
                        x || (P && L)
                            ? (e.push(b === S.HA.PRODUCTS_FIRST ? C.B.GUILD_PRODUCTS : C.B.GUILD_ROLE_SUBSCRIPTIONS),
                              e.push(b === S.HA.PRODUCTS_FIRST ? C.B.GUILD_ROLE_SUBSCRIPTIONS : C.B.GUILD_PRODUCTS),
                              (t = e[0]))
                            : P && !L
                              ? (e.push(C.B.GUILD_PRODUCTS), (t = C.B.GUILD_PRODUCTS))
                              : !P &&
                                L &&
                                (e.push(C.B.GUILD_ROLE_SUBSCRIPTIONS),
                                (t = C.B.GUILD_ROLE_SUBSCRIPTIONS),
                                R && e.push(C.B.GUILD_PRODUCTS_PREVIEW)),
                        { categoryTabs: e, defaultInitialTab: t }
                    );
                }, [x, P, L, b, R]);
            n = n ?? N;
            let [O, D] = r.useState(n),
                M = (R && !T) || O === C.B.GUILD_PRODUCTS_PREVIEW;
            r.useEffect(() => {
                D(n);
            }, [n]);
            let U = r.useCallback(
                    (e) => {
                        (0, d.Dr)(a.M.SERVER_SHOP_PHANTOM_PREVIEW);
                        let t = { ...(0, u.H$)(i) };
                        (O === C.B.GUILD_PRODUCTS_PREVIEW
                            ? (e.stopPropagation(),
                              D(C.B.GUILD_ROLE_SUBSCRIPTIONS),
                              (t.action_taken = E.hN.DISMISS_TAB_PREVIEW))
                            : ((0, g.bG)(I.BVt.CHANNEL(i, m.A.getDefaultChannel(i)?.id)),
                              (t.action_taken = E.hN.DISMISS_FULL_PREVIEW)),
                            A.default.track(I.HAw.GUILD_SHOP_PREVIEW_CLICK, t));
                    },
                    [i, O],
                ),
                H = r.useMemo(
                    () => ({
                        selectedTab: O,
                        setSelectedTab: D,
                        categoryTabs: y,
                        isPhantomPreview: M,
                        handlePreviewDismiss: U,
                    }),
                    [O, y, M, U],
                );
            return (0, l.jsx)(w.Provider, { value: H, children: t });
        },
        k: function () {
            let e = r.useContext(w);
            return (o()(null != e, "must use useGuildShopDisplayContext within a GuildShopDisplayContextProvider"), e);
        },
    },
);

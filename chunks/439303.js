var o,
    n = r(477900),
    i = r(582128),
    l = r(812729),
    s = r.n(l),
    u =
        (((o = {}).COLLECTIBLES_SHOP = "collectibles_shop"),
        (o.COLLECTIBLES_SHOP_BANNER = "collectibles_shop_banner"),
        (o.SLAYER_SERVER_SHOP = "slayer_server_shop"),
        (o.GAME_PROFILE = "game_profile"),
        (o.GAME_PROFILE_GAME_SHOP = "game_profile_game_shop"),
        (o.EMBED = "embed"),
        (o.MULTI_SKU_EMBED = "multi_sku_embed"),
        o);
let _ = i.createContext({});
function a() {
    return i.useContext(_);
}
r.d(
    t,
    {},
    {
        E9: function (e) {
            let { newValue: t, children: r } = e,
                o = a(),
                l = i.useMemo(() => {
                    let e = { ...o, ...t };
                    return s()(o, e) ? (o ?? e) : e;
                }, [o, t]);
            return (0, n.jsx)(_.Provider, { value: l, children: r });
        },
        Ye: u,
        jM: a,
    },
);

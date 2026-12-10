var t,
    r = l(477900),
    i = l(582128),
    a = l(812729),
    o = l.n(a),
    s =
        (((t = {}).COLLECTIBLES_SHOP = "collectibles_shop"),
        (t.COLLECTIBLES_SHOP_BANNER = "collectibles_shop_banner"),
        (t.SLAYER_SERVER_SHOP = "slayer_server_shop"),
        (t.GAME_PROFILE = "game_profile"),
        (t.GAME_PROFILE_GAME_SHOP = "game_profile_game_shop"),
        (t.EMBED = "embed"),
        (t.MULTI_SKU_EMBED = "multi_sku_embed"),
        t);
let c = i.createContext({});
function u() {
    return i.useContext(c);
}
l.d(
    n,
    {},
    {
        E9: function (e) {
            let { newValue: n, children: l } = e,
                t = u(),
                a = i.useMemo(() => {
                    let e = { ...t, ...n };
                    return o()(t, e) ? (t ?? e) : e;
                }, [t, n]);
            return (0, r.jsx)(c.Provider, { value: a, children: l });
        },
        Ye: s,
        jM: u,
    },
);

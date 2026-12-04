var d,
    i = u(582128),
    t = u(129230),
    a = u(652215),
    k = (((d = {}).DETAIL = "Boost Perk Shop Details"), (d.DEACTIVATE = "Boost Perk Shop Disable"), d);
u.d(
    e,
    {},
    {
        Z: function (s, e, u, d) {
            i.useEffect(() => {
                t.default.track(a.HAw.OPEN_MODAL, { type: u, sku_id: e.skuId, guild_id: s, source_page: d });
            }, [u, s, e.skuId, d]);
        },
        q: k,
    },
);

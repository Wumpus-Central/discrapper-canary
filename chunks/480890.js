var r = n(46653),
    o = n(734057),
    a = n(495867),
    i = n(129230),
    l = n(806931),
    s = n(652215);
function _(e) {
    let {
            menuItemProps: { type: t },
            menuName: n,
            location: l,
            entrypoint: _,
            targetUserId: c,
            tileType: d,
        } = e,
        p = a.A.getChannelId(),
        u = a.A.getGuildId(),
        m = o.A.getChannel(p)?.type,
        g = r.default.getId();
    i.default.track(s.HAw.CALL_MENU_ITEM_INTERACTED, {
        location: l,
        menu_name: n,
        menu_item_type: t,
        entrypoint: _,
        targets_self: null == c ? void 0 : c === g,
        guild_id: u,
        channel_id: p,
        channel_type: m,
        tile_type: d,
    });
}
n.d(
    t,
    {},
    {
        Y: _,
        s: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                { targetUserId: r, tileType: o, entrypoint: a } = n;
            return (n) =>
                _({
                    menuItemProps: n,
                    menuName: e,
                    location: t,
                    entrypoint: a ?? l.GK.CONTEXT_MENU,
                    targetUserId: r,
                    tileType: o,
                });
        },
    },
);

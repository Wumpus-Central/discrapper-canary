var r = a(582128),
    d = a(5180),
    i = a(17839),
    n = a(652215),
    l = a(163978),
    s = a(146587);
a.d(
    t,
    {},
    {
        A: function (e) {
            let t = r.useCallback(() => {
                (0, i.A)({ parentId: e.id, source: "favorites_add_to_category" });
            }, [e.id]);
            return __OVERLAY__ || !(0, d.ai)(e.getGuildId()) || e.type !== n.rbe.GUILD_CATEGORY
                ? null
                : { label: s.intl.string(l.default["1QJmIL"]), perform: t };
        },
    },
);

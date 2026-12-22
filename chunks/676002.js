var i = n(477900),
    l = n(582128),
    s = n(840508),
    r = n(126600),
    a = n(192308),
    o = n(999903),
    d = n(44757),
    c = n(97587),
    u = n(60914),
    h = n(79843),
    m = n(466152),
    g = n(5180),
    p = n(770376),
    A = n(924985),
    C = n(734057),
    f = n(769765),
    E = n(71393),
    _ = n(576705),
    I = n(967198),
    x = n(543465),
    S = n(652215);
let N = "DRAGGABLE_GUILD_CHANNEL";
function b(e) {
    let t = e.getItem();
    return null == t || null == t.isChannelDrag
        ? { sorting: !1, sortingType: null, sortingPosition: null, sortingParent: null }
        : {
              sorting: !0,
              sortingType: t.type,
              sortingPosition: e.isOver() && e.canDrop() ? t.position : null,
              sortingParent: e.isOver() && e.canDrop() ? t.parentId : null,
          };
}
n.d(
    t,
    {},
    {
        a: function (e) {
            return l.memo(function (t) {
                let { channel: l, position: y } = t,
                    [G, T] = (0, s.H)(
                        () => ({
                            accept: N,
                            drop: (e) =>
                                (function (e, t) {
                                    let { channel: n, position: i } = e,
                                        l = I.A.getGuildId(),
                                        s = (0, d.QO)((0, u.A)(l, t.id), t.position, n, i, t.channelList);
                                    if (null == s) return;
                                    let r = (0, u.A)(l, t.id);
                                    if (null == r) return;
                                    let a = f.A.getCategories(l),
                                        o = (0, d.RL)(r, (0, u.A)(l, s.referenceId), s.parentId, a);
                                    (0, m.A)(l, r, s.parentId, o);
                                })({ channel: l, position: y }, e),
                            canDrop: (e) =>
                                (function (e, t) {
                                    let { channel: n, position: i } = e,
                                        l = C.A.getChannel(t.id);
                                    if (null == l) return !1;
                                    let s = (0, d.QO)(C.A.getChannel(t.id), t.position, n, i, t.channelList);
                                    if (null == s) return !1;
                                    if ((0, g.ai)(I.A.getGuildId())) return !0;
                                    if (x.Ay.isFavorite(t.guildId, n.id)) return !1;
                                    let r = E.A.getGuild(t.guildId);
                                    if (null == r) return !1;
                                    let a = C.A.getChannel(s.parentId),
                                        o = (0, c.Ay)((0, c.Fd)(l), r),
                                        u = (0, c.Ay)(a, r);
                                    return o && u;
                                })({ channel: l, position: y }, e),
                            collect: b,
                        }),
                        [l, y],
                    ),
                    [, j, v] = (0, r.i)(
                        () => ({
                            type: N,
                            canDrag: () =>
                                (function (e) {
                                    let t = I.A.getGuildId(),
                                        l = (0, h.A)(e, t);
                                    if (null == l) return !0;
                                    switch (l.reason) {
                                        case "no-permission":
                                        default:
                                            return !1;
                                        case "opt-in-channels":
                                            return (
                                                (0, p.A)() &&
                                                    (0, a.mM)(async () => {
                                                        let { default: e } = await Promise.all([
                                                            n.e(57729),
                                                            n.e(24848),
                                                        ]).then(n.bind(n, 354643));
                                                        return (t) => (0, i.jsx)(e, { ...t });
                                                    }),
                                                !1
                                            );
                                        case "pinned-channel":
                                            return (
                                                (0, a.mM)(async () => {
                                                    let { default: t } = await n.e(280545).then(n.bind(n, 933752));
                                                    return (n) =>
                                                        (0, i.jsx)(t, { ...n, guildId: l.guild.id, channelId: e.id });
                                                }),
                                                !1
                                            );
                                    }
                                })(l),
                            item: () =>
                                (function (e, t) {
                                    let { id: n, parent_id: i, guild_id: l, type: s } = e,
                                        r = I.A.getGuildId(),
                                        a = f.A.getCategories(r);
                                    return {
                                        isChannelDrag: !0,
                                        id: n,
                                        position: t,
                                        parentId: i,
                                        type: s,
                                        channelList: (0, o.A)(a._categories, a, (e) => {
                                            let { channel: t } = e;
                                            return t.type === S.rbe.GUILD_CATEGORY &&
                                                null != a[t.id] &&
                                                0 === a[t.id].length
                                                ? !!(0, g.ai)(r) ||
                                                      (_.A.can(S.xBc.MANAGE_CHANNELS, t) &&
                                                          _.A.can(S.xBc.VIEW_CHANNEL, t))
                                                : !A.A.isCollapsed(t.parent_id);
                                        }),
                                        guildId: l,
                                    };
                                })(l, y),
                        }),
                        [l, y],
                    );
                return (0, i.jsx)(e, {
                    ...t,
                    ...G,
                    connectChannelDropTarget: T,
                    connectChannelDragSource: j,
                    connectDragPreview: v,
                });
            });
        },
        m: N,
    },
);

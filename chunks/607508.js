n(938796);
var i = n(665260),
    r = n(855986),
    a = n(734057),
    s = n(543465),
    l = n(152007),
    o = n(37411),
    d = n(652215);
function u(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : l.A,
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : s.Ay,
        r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : a.A,
        u = t.flags(e.id);
    if (null == u) return o.CP.NO_MESSAGES;
    if ((0, i.Lt)(u, o.CP.ALL_MESSAGES)) return o.CP.ALL_MESSAGES;
    if ((0, i.Lt)(u, o.CP.ONLY_MENTIONS)) return o.CP.ONLY_MENTIONS;
    if ((0, i.Lt)(u, o.CP.NO_MESSAGES)) return o.CP.NO_MESSAGES;
    let c = r.getChannel(e.parent_id);
    if (null == c || n.isGuildOrCategoryOrChannelMuted(c.guild_id, c.id)) return o.CP.NO_MESSAGES;
    let _ = n.resolvedMessageNotifications(c);
    return _ === d.orn.NO_MESSAGES
        ? o.CP.NO_MESSAGES
        : _ === d.orn.ONLY_MENTIONS
          ? o.CP.ONLY_MENTIONS
          : o.CP.ALL_MESSAGES;
}
n.d(
    t,
    {},
    {
        X: function (e) {
            return (0, r.bG)([l.A, s.Ay, a.A], () => u(e), [e]);
        },
        l: u,
    },
);

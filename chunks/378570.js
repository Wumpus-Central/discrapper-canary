var i = n(284009),
    r = n.n(i),
    a = n(367513),
    s = n(377480),
    l = n(734057),
    o = n(976860),
    d = n(431725),
    u = n(652215);
function c(e, t, n) {
    ((0, s.A)(e.guild_id, e.id),
        (0, o.pX)(u.BVt.CHANNEL(t, e.id), { openChannel: !0, ...n }),
        n?.openTextInVoiceIfVoiceChannel && e.isGuildVocal() && a.A.updateChatOpen(e.id, !0));
}
n.d(
    t,
    {},
    {
        HL: function (e, t) {
            let n = l.A.getChannel(e);
            if (null == n) return;
            let i = (0, d.Ne)(n, "transitionToChannelFromDirectNavigation");
            return (c(n, i, t), i);
        },
        N9: function (e, t) {
            r()(null != e.parent_id, "Thread must have a parent ID.");
            let n = (0, d.j0)(e);
            (0, o.pX)(u.BVt.CHANNEL(n, e.id), { openChannel: !0, ...t });
        },
        Vy: function (e, t, n) {
            let i = (0, d.Ne)(e, "transitionToMessageFromDirectNavigation");
            (0, o.pX)(u.BVt.CHANNEL(i, e.id, t), { openChannel: !0, ...n });
        },
        ci: function (e, t, n) {
            let i = l.A.getChannel(e);
            if (null == i) return;
            let r = (0, d.j0)(i);
            (0, o.pX)(u.BVt.CHANNEL(r, i.id, t), { openChannel: !0, ...n });
        },
        iN: function (e, t) {
            let n = l.A.getChannel(e);
            null != n && c(n, (0, d.j0)(n), t);
        },
        vn: function (e, t, n) {
            (0, o.pX)(u.BVt.CHANNEL(e, t), { openChannel: !0, ...n });
        },
    },
);

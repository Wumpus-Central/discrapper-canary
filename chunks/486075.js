var n = r(858899),
    a = r(308528),
    i = r(976860),
    o = r(734057),
    l = r(147036),
    s = r(957565),
    c = r(358391),
    d = r(857529),
    u = r(485389);
r(886707);
var p = r(652215);
r.d(
    t,
    {},
    {
        copyCapThreadLink: function (e) {
            if (!(0, u.L)() || !(0, d.r)(e)) return;
            let t = (0, l.af)(e, o.A.getChannel(e.parent_id));
            (0, s.C)(t, () => (0, n.P0)({ text: "Link Copied!", variant: "success" }));
        },
        openCapThread: async function (e, t) {
            if (!(0, u.L)()) return !1;
            let r = await a.default.openChannel(e.id);
            if (!(0, u.L)() || null == r) return !1;
            let n = (0, d.r)(r);
            return (!!n || !!t?.allowServerFallback) && ((0, i.pX)(p.BVt.CHANNEL(n ? "@cap" : r.guild_id, r.id)), !0);
        },
        openCapThreadInServer: async function (e) {
            if (!(0, u.L)() || !(0, d.r)(e)) return;
            let t = await a.default.openChannel(e.id);
            if (!(0, u.L)()) return;
            let r = null != t && (0, d.r)(t) ? t.id : e.parent_id;
            null != r && ((0, c.j$)(r), (0, i.pX)(p.BVt.CHANNEL(e.guild_id, r), { state: { capServerChannelId: r } }));
        },
    },
);

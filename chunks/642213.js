var t = i(966608),
    u = i(964486),
    c = i(775602),
    o = i(149468),
    a = i(362280),
    d = i(81437),
    s = i(976860),
    _ = i(378570),
    l = i(114129),
    r = i(442325),
    A = i(734057),
    b = i(129230),
    p = i(203982),
    C = i(652215);
function f(n, e, i, u) {
    function c() {
        let { id: c, channel_id: o } = n,
            a = A.A.getChannel(o);
        if (null != a)
            if ((t.A.trackJump(o, c, e), (0, l.KV)(o, "inbox"))) {
                let n = r.A.getActiveTab(),
                    e = n?.kind === "channel" ? n.guildId : a.getGuildId();
                (0, s.pX)(C.BVt.CHANNEL(e, o, c), { openChannel: !0 });
            } else u ? (0, _.Vy)(a, c) : (0, _.ci)(o, c);
        i();
    }
    (0, d.A)(n, c) && c();
}
i.d(
    e,
    {},
    {
        KW: function (n, e, i) {
            f(n, e, i, !1);
        },
        gJ: function (n, e, i) {
            f(n, e, i, !0);
        },
        n4: function (n, e, i, t) {
            ((0, o.zV)(C.HAw.INBOX_CHANNEL_CLICKED, { channel_id: n, guild_id: e, type: i }),
                (0, l.KV)(n, "inbox") || (0, a.Q)(C.BVt.CHANNEL(e, n)),
                t());
        },
        xN: function (n) {
            (0, u.Ay)(() => {
                function e() {
                    n.current?.scrollPageUp({ animate: !c.Ay.useReducedMotion });
                }
                function i() {
                    n.current?.scrollPageDown({ animate: !c.Ay.useReducedMotion });
                }
                return (
                    p._.subscribe(C.jej.SCROLL_PAGE_DOWN, i),
                    p._.subscribe(C.jej.SCROLL_PAGE_UP, e),
                    () => {
                        (p._.unsubscribe(C.jej.SCROLL_PAGE_DOWN, i), p._.unsubscribe(C.jej.SCROLL_PAGE_UP, e));
                    }
                );
            });
        },
        yW: function (n) {
            (0, u.Ay)(() => {
                b.default.track(C.HAw.OPEN_POPOUT, { type: n });
            });
        },
    },
);

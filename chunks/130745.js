var l = t(582128),
    s = t(376943),
    u = t(976860),
    a = t(856151);
let i = new WeakSet();
function o(e, n) {
    if (n.hash.length <= 1 || i.has(n)) return;
    let t = (0, s.vu)(n.pathname);
    t?.channelId === e && null == t.threadId && null == t.messageId && (i.add(n), (0, a.f2)(e, n.hash));
}
t.d(
    n,
    {},
    {
        A: function (e) {
            l.useEffect(() => {
                let n = (0, u.JK)();
                return (o(e, n.location), n.listen((n) => o(e, n)));
            }, [e]);
        },
    },
);

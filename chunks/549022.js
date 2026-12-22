var i = n(196765),
    r = n(537812),
    a = n(932607),
    s = n(927813);
let l = 3 * s.A.Millis.DAY,
    o = 2 * s.A.Millis.DAY,
    d = +s.A.Millis.HOUR,
    u = (0, i.v)(
        (0, r.Zr)(
            (e) => ({
                channelDismissTimestamps: {},
                userDismissTimestamps: {},
                globalDismissTimestamp: null,
                queuedWarning: !1,
            }),
            { name: "shared-spaces-warning-storage", storage: (0, r.KU)(() => a.A) },
        ),
    );
function c() {
    return (u.getState().globalDismissTimestamp ?? 0) > Date.now() - d;
}
function _(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return !!(!t && c()) || (u.getState().userDismissTimestamps[e] ?? 0) > Date.now() - o;
}
n.d(
    t,
    {},
    {
        $Y: function (e) {
            u.setState((t) => ({
                userDismissTimestamps: { ...t.userDismissTimestamps, [e]: Date.now() },
                globalDismissTimestamp: Date.now(),
            }));
        },
        Cs: function (e) {
            let t = Array.from(e).reduce((e, t) => ((e[t] = Date.now()), e), {});
            u.setState((e) => ({
                userDismissTimestamps: { ...e.userDismissTimestamps, ...t },
                globalDismissTimestamp: Date.now(),
            }));
        },
        DY: function (e) {
            return (u.getState().channelDismissTimestamps[e] ?? 0) > Date.now() - l;
        },
        a0: _,
        jG: function (e) {
            u.setState((t) => ({ channelDismissTimestamps: { ...t.channelDismissTimestamps, [e]: Date.now() } }));
        },
        oE: function (e) {
            return c() || Array.from(e).every((e) => _(e, !0));
        },
    },
);

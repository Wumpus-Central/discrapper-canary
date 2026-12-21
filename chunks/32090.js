var i = n(855986),
    r = n(696451),
    a = n(71393),
    s = n(927813),
    l = n(313627);
let o = 14 * s.A.Millis.DAY,
    d = 8 * s.A.Millis.DAY;
function c(e, t, n) {
    if (null == e) return !1;
    let i = Date.parse(e);
    return !isNaN(i) && n - i <= t;
}
function u(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
    return null != e && c(e.winningWeek, o, t) ? e : null;
}
function _(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
    return null != e && c(e.currentLeaderWeek, d, t) ? e : null;
}
n.d(
    t,
    {},
    {
        Ay: function (e, t) {
            return (0, i.bG)([r.Ay], () => (null != e ? u(r.Ay.getMember(e, t)?.gamingLeaderboardData) : null), [e, t]);
        },
        gj: function (e, t) {
            return (0, i.bG)(
                [r.Ay, a.A],
                () => {
                    if (null == e) return !1;
                    let n = a.A.getGuild(e);
                    if (null == n || !(0, l.W8)(n, (0, l.P5)(n))) return !1;
                    let i = r.Ay.getMember(e, t)?.gamingLeaderboardData;
                    return null != u(i) || null != _(i);
                },
                [e, t],
            );
        },
        iW: function (e, t) {
            return (0, i.bG)([r.Ay], () => (null != e ? _(r.Ay.getMember(e, t)?.gamingLeaderboardData) : null), [e, t]);
        },
    },
);

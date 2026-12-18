r(542674);
var s = r(916630);
function n(e, t) {
    return [s.x.PAUSED, s.x.TYPING, s.x.WAITING_ON_CAP, s.x.STARTING_UP].includes(e)
        ? "idle"
        : t || e === s.x.ERROR
          ? "needs_attention"
          : [s.x.WORKING, s.x.TESTING, s.x.WAITING_ON_CI].includes(e)
            ? "in_progress"
            : "idle";
}
r.d(
    t,
    {},
    {
        Or: function (e) {
            let t = e.filter((e) => {
                let { archived: t } = e;
                return !t;
            });
            return {
                inProgress: t.filter((e) => {
                    let { status: t } = e;
                    return "in_progress" === n(t, !1);
                }).length,
                awaitingYou: t.filter((e) => {
                    let { status: t, needsYou: r } = e;
                    return "needs_attention" === n(t, r);
                }).length,
                unread: t.filter((e) => {
                    let { unread: t, status: r } = e;
                    return t && ![s.x.TYPING, s.x.WAITING_ON_CAP, s.x.STARTING_UP].includes(r);
                }).length,
            };
        },
        l5: function (e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            return t ? (e === s.x.MERGED || r ? s.x.MERGED : "closed") : e;
        },
    },
);

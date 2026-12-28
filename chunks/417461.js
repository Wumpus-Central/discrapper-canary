var i = n(839214);
function r(e) {
    return e.trimStart().startsWith("!!");
}
let a = { enabledByProject: {}, upsellDismissed: !1 },
    s = (0, i.D)(() => a);
n.d(
    t,
    {},
    {
        Us: function (e) {
            return s.useState((t) => !0 === t.enabledByProject[e]);
        },
        bc: r,
        h0: function (e, t) {
            let { enabledByProject: n } = s.getState();
            if ((!0 === n[e]) === t) return;
            if (t) return void s.setState({ enabledByProject: { ...n, [e]: !0 } });
            let { [e]: i, ...r } = n;
            s.setState({ enabledByProject: r });
        },
        kn: function (e) {
            return r(e) ? e : "" === e.trim() ? "!!" : `!! ${e}`;
        },
        l7: function () {
            s.getState().upsellDismissed || s.setState({ upsellDismissed: !0 });
        },
        zT: function () {
            return s.useState((e) => e.upsellDismissed);
        },
    },
);

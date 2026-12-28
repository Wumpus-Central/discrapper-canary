var i = n(192308),
    r = n(74477),
    a = n(198620),
    s = n(186111),
    l = n(203982),
    o = n(723702),
    d = n(652215);
let u = (0, o.cX)() || (0, o.Sn)();
n.d(
    t,
    {},
    {
        Xf: function () {
            return (0, a.t)() && r.A.getConfig({ location: r.R }).enabled;
        },
        tc: {
            binds: u ? ["ctrl+shift+d"] : ["alt+r"],
            comboKeysBindGlobal: !0,
            action(e) {
                if (!(e.repeat || s.A.hasLayers() || (0, i.ue)()) && l._.hasSubscribers(d.jej.RECORD_VOICE_MESSAGE))
                    return (l._.dispatchToLastSubscribed(d.jej.RECORD_VOICE_MESSAGE), !1);
            },
        },
        wC: u ? "Control+Shift+D" : "Alt+R",
    },
);

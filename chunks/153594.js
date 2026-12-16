var a = t(477900);
t(582128);
var i = t(855986),
    l = t(477782),
    c = t(952270),
    r = t(686449),
    d = t(543465),
    s = t(146587);
t.d(
    n,
    {},
    {
        A: function (e) {
            let n = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                t = (0, i.bG)([d.Ay], () => d.Ay.isGuildCollapsed(e), [e]);
            return (0, a.jsx)(l.sL, {
                id: "hide-muted-channels",
                label: s.intl.string(s.t.UwOLJO),
                leadingAccessory: n ? { type: "icon", icon: c.EyeSlashIcon } : void 0,
                action: () => r.A.toggleCollapseGuild(e),
                checked: t,
            });
        },
    },
);

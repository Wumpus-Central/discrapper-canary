var i = n(477900);
n(582128);
var r = n(284009),
    a = n.n(r),
    s = n(477782),
    l = n(473935),
    o = n(253932),
    d = n(957565);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { id: t, label: n, onSuccess: r, shiftId: c, showIconFirst: u, showWithoutDeveloperMode: _ } = e,
                E = o.Q_.useSetting();
            if (__OVERLAY__ || !(_ || E) || !d.p5 || null == t) return null;
            let A = `devmode-copy-id-${t}`;
            return (0, i.jsx)(
                s.Dr,
                {
                    id: A,
                    label: n,
                    action: function (e) {
                        let n = null != c && e.shiftKey ? c : t;
                        (a()(null != n, "cannot copy null text"), (0, d.C)(n, r));
                    },
                    icon: u ? void 0 : l.IdIcon,
                    iconLeft: u ? l.IdIcon : void 0,
                    leadingAccessory: { type: "icon", icon: l.IdIcon },
                },
                A,
            );
        },
    },
);

var r = n(73153),
    i = n(60868),
    l = n(308528);
function u(t, e, n, i) {
    return (
        r.h.dispatch({ type: "CHANNEL_SETTINGS_PERMISSIONS_SUBMITTING" }),
        new Promise((r) => {
            !(function i() {
                if (0 === e.length && 0 === n.length) return r();
                if (e.length > 0) {
                    let n = e.pop();
                    if (null == n) return i();
                    l.default.updatePermissionOverwrite(t, n).then(i, i);
                } else {
                    let e = n.pop();
                    if (null == e) return i();
                    l.default.clearPermissionOverwrite(t, e).then(i, i);
                }
            })();
        }).then(() => {
            r.h.dispatch({ type: "CHANNEL_SETTINGS_PERMISSIONS_SAVE_SUCCESS", silent: i });
        })
    );
}
n.d(
    e,
    {},
    {
        E: function (t) {
            r.h.dispatch({ type: "CHANNEL_SETTINGS_PERMISSIONS_SET_ADVANCED_MODE", advancedMode: t });
        },
        G9: function (t) {
            r.h.dispatch({ type: "CHANNEL_SETTINGS_PERMISSIONS_SELECT_PERMISSION", id: t });
        },
        LA: async function (t, e, n, l) {
            let u = t.getGuildId();
            if (null != u && e === u && !(await (0, i.n)(t, l, n))) return !1;
            r.h.dispatch({ type: "CHANNEL_SETTINGS_PERMISSIONS_UPDATE_PERMISSION", id: e, allow: n, deny: l });
        },
        R$: function (t, e, n) {
            return u(t, e, [], n);
        },
        Ts: function () {
            r.h.dispatch({ type: "CHANNEL_SETTINGS_PERMISSIONS_INIT" });
        },
        lS: u,
    },
);

var i = n(442331),
    l = n(934058),
    r = n(190488),
    s = n(679737);
let a = { mode: "pending", application_ids: [] },
    u = { mode: "pending", application_ids: [], failed: !0 };
n.d(
    t,
    {},
    {
        s: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : l.A,
                n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : i.A,
                o = t.getProject(e);
            if (null == o) return a;
            if ((0, r.j)(o)) {
                let e = o.overlay_widget?.game_application_ids ?? [];
                return e.length > 0 ? { mode: "specific", application_ids: e } : null;
            }
            let d = n.getLoadState(o.id);
            return "failed" === d ? u : "loaded" !== d ? a : (0, s.fG)(n.getSettings(o.id));
        },
    },
);

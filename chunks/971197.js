var l = n(582128),
    r = n(855986),
    u = n(976860),
    i = n(71393),
    o = n(287809),
    a = n(751841),
    d = n(313537);
n.d(
    t,
    {},
    {
        D: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "project_list",
                l = t ?? (0, d.fL)(e);
            (0, u.pX)(null != l && null != i.A.getGuild(l) ? (0, a.Oj)(l, e.id) : (0, a.hU)(e.id), {
                state: { conjureEntryPoint: n },
            });
        },
        V: function () {
            let e = (0, r.bG)([o.default], () => o.default.getCurrentUser()?.id);
            return l.useCallback((t) => null != e && t.owner_user_id === e, [e]);
        },
    },
);

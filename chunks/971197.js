var r = l(582128),
    n = l(855986),
    u = l(976860),
    o = l(71393),
    s = l(287809),
    i = l(751841),
    c = l(313537);
l.d(
    t,
    {},
    {
        D: function (e, t) {
            let l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "project_list",
                r = t ?? (0, c.fL)(e);
            (0, u.pX)(null != r && null != o.A.getGuild(r) ? (0, i.Oj)(r, e.id) : (0, i.hU)(e.id), {
                state: { conjureEntryPoint: l },
            });
        },
        V: function () {
            let e = (0, n.bG)([s.default], () => s.default.getCurrentUser()?.id);
            return r.useCallback((t) => null != e && t.owner_user_id === e, [e]);
        },
    },
);

s.r(t);
var c = s(477900),
    r = s(582128),
    u = s(806163),
    l = s(855986),
    n = s(534514),
    a = s(289873),
    d = s(976860),
    i = s(200789),
    o = s(440959),
    j = s(404373),
    f = s(227007),
    h = s(398773),
    p = s(751841),
    k = s(374523),
    g = s(233470),
    A = s(260498),
    E = s(313537),
    G = s(465080),
    b = s(390924),
    x = s(425853),
    P = s(258576),
    v = s(792996),
    y = s(892715);
function m(e) {
    let { guildId: t, projectId: s } = e,
        { project: b, settled: x } = (0, k.A)(s),
        m = (0, l.bG)([A.Ay], () => "success" === A.Ay.getGuildProjectsFetchState(t) && (0, g.GG)(s), [t, s]),
        C = (0, u.zy)(),
        w = null != b && (0, E.fL)(b) !== t,
        B = C.state;
    (r.useEffect(() => {
        w && (0, d.bG)({ pathname: (0, E.z$)(s), state: B });
    }, [w, s, B]),
        r.useEffect(() => {
            "unattempted" === A.Ay.getGuildProjectsFetchState(t) && (0, g.listProjects)(t);
        }, [t]),
        r.useEffect(() => {
            (0, h.jQ)(s);
        }, [s]),
        r.useEffect(() => h.mE, []),
        r.useEffect(() => ((0, G.k3)(s, !0), () => (0, G.k3)(s, !1)), [s]),
        (0, j.wB)(s),
        (0, i.r)(w || B?.conjureOpenTracked === !0 ? null : s, B?.conjureEntryPoint));
    let I = r.useCallback(() => (0, d.bG)((0, p.EB)(t)), [t]);
    return w || (null == b && !x)
        ? (0, c.jsx)("div", {
              className: y.l,
              children:
                  !w && m
                      ? (0, c.jsx)(n.D, { variant: "heading-lg/semibold", children: v.intl.string(P.default.Y2sGrh) })
                      : (0, c.jsx)(a.y, {}),
          })
        : (0, c.jsx)(f.A.Provider, {
              value: s,
              children: (0, c.jsx)(o.A, { project: b, projectsLoaded: x, onBack: I, guildId: t }),
          });
}
s.d(
    t,
    {},
    {
        default: function (e) {
            let { guildId: t, projectId: s } = e;
            return (0, b.A)(t, "ConjureServerProjectPage")
                ? (0, c.jsx)(m, { guildId: t, projectId: s }, s)
                : (0, c.jsx)(x.A, {});
        },
    },
);

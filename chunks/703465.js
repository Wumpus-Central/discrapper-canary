s.r(t);
var c = s(477900),
    r = s(582128),
    u = s(806163),
    n = s(855986),
    a = s(534514),
    l = s(289873),
    d = s(976860),
    i = s(200789),
    o = s(349197),
    j = s(404373),
    f = s(227007),
    h = s(398773),
    p = s(751841),
    k = s(374523),
    E = s(233470),
    g = s(260498),
    A = s(313537),
    G = s(465080),
    b = s(390924),
    x = s(425853),
    v = s(258576),
    y = s(792996),
    P = s(892715);
function m(e) {
    let { guildId: t, projectId: s } = e,
        { project: b, settled: x, accessRefused: m } = (0, k.A)(s),
        C = (0, n.bG)([g.Ay], () => "success" === g.Ay.getGuildProjectsFetchState(t) && (0, E.GG)(s), [t, s]),
        w = (0, u.zy)(),
        B = null != b && (0, A.fL)(b) !== t,
        I = w.state;
    (r.useEffect(() => {
        B && (0, d.bG)({ pathname: (0, A.z$)(s), state: I });
    }, [B, s, I]),
        r.useEffect(() => {
            "unattempted" === g.Ay.getGuildProjectsFetchState(t) && (0, E.EY)(t);
        }, [t]),
        r.useEffect(() => {
            (0, h.jQ)(s);
        }, [s]),
        r.useEffect(() => h.mE, []),
        r.useEffect(() => ((0, G.k3)(s, !0), () => (0, G.k3)(s, !1)), [s]),
        (0, j.wB)(s),
        (0, i.r)(B || I?.conjureOpenTracked === !0 ? null : s, I?.conjureEntryPoint));
    let S = r.useCallback(() => (0, d.bG)((0, p.EB)(t)), [t]);
    return B || (null == b && (!x || m))
        ? (0, c.jsx)("div", {
              className: P.l,
              children:
                  !B && (C || m)
                      ? (0, c.jsx)(a.D, { variant: "heading-lg/semibold", children: y.intl.string(v.default.Y2sGrh) })
                      : (0, c.jsx)(l.y, {}),
          })
        : (0, c.jsx)(f.A.Provider, {
              value: s,
              children: (0, c.jsx)(o.A, { project: b, projectsLoaded: x, onBack: S, guildId: t }),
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

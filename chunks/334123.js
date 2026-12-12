n.r(l);
var t = n(477900),
    s = n(582128),
    d = n(834730),
    r = n(534514),
    u = n(289873),
    i = n(976860),
    c = n(745488),
    a = n(404373),
    o = n(499466),
    j = n(233470),
    h = n(434279),
    p = n(260498),
    f = n(16619),
    x = n(313537),
    m = n(168543),
    b = n(425853),
    g = n(751841),
    A = n(374523),
    k = n(652215),
    v = n(258576),
    w = n(146587),
    B = n(159308);
let y = "ConjurePinnedAppPage";
function E() {
    (0, i.bG)(k.BVt.ME);
}
function G() {
    return (0, t.jsx)("div", {
        className: B.l,
        children: (0, t.jsx)(d.E, {
            variant: "body-md/normal",
            color: "text-muted",
            children: w.intl.string(v.default.BGh3xB),
        }),
    });
}
function P(e) {
    let { projectId: l } = e,
        n = (0, f.rX)(y);
    s.useEffect(() => {
        p.Ay.hasFetchedOwnedProjects() || (0, j.listMyProjects)();
    }, []);
    let { project: d, settled: o, accessRefused: k } = (0, A.A)(l);
    (0, a.wB)(l);
    let P = (null != d ? (0, h.wu)(d) : null) ?? n,
        C = (0, x.fL)(d),
        I = (0, m.A)(C, y);
    return (s.useEffect(() => {
        null != C && I && (0, i.bG)((0, g.Oj)(C, l));
    }, [C, I, l]),
    null == C || I)
        ? null != C || (null == d && (!o || k))
            ? (0, t.jsx)("div", {
                  className: B.l,
                  children:
                      null == d && k
                          ? (0, t.jsx)(r.D, {
                                variant: "heading-lg/semibold",
                                children: w.intl.string(v.default.Y2sGrh),
                            })
                          : (0, t.jsx)(u.y, {}),
              })
            : null == P
              ? (0, t.jsx)(G, {})
              : (0, t.jsx)(c.A, { project: d, projectsLoaded: o, onBack: E, guildId: P, mode: "pinned" }, l)
        : (0, t.jsx)(b.A, {});
}
n.d(
    l,
    {},
    {
        default: function (e) {
            let { projectId: l } = e;
            return (0, o.TW)(y) ? (0, t.jsx)(P, { projectId: l }) : null;
        },
    },
);

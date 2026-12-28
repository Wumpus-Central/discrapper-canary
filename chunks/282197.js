var a = l(477900);
l(582128);
var n = l(889137),
    i = l(350835),
    r = l(20805),
    s = l(506326),
    o = l(365185),
    c = l(82149),
    u = l(301252);
function g(t) {
    let { entry: e } = t;
    return (0, a.jsx)(a.Fragment, {
        children: [s.$X, s.tR, s.K7, s.fg, s.sp, s.MK].map((t, l) => (0, a.jsx)(t, { entry: e }, `entry-${l}`)),
    });
}
function m(t) {
    let { entry: e } = t;
    return (0, a.jsx)(a.Fragment, { children: [s.Xr].map((t, l) => (0, a.jsx)(t, { entry: e }, `entry-${l}`)) });
}
function d(t) {
    let { entry: e } = t;
    return (0, a.jsx)(a.Fragment, { children: [s.Y8].map((t, l) => (0, a.jsx)(t, { entry: e }, `entry-${l}`)) });
}
l.d(
    e,
    {},
    {
        A: function (t) {
            let { user: e, activity: l, className: f } = t,
                A = (0, o.A)({ activity: l, user: e }),
                I = (0, c.Cy)(l)
                    ? []
                    : l.type === i.$.PLAYING
                      ? [u.cy, u.QA]
                      : l.type === i.$.LISTENING
                        ? [u.QA]
                        : l.type === i.$.WATCHING
                          ? [u.QA, u.Rq]
                          : l.type === i.$.COMPETING
                            ? [u.QA]
                            : [];
            return 0 === I.length
                ? null
                : (0, a.jsxs)(s.mG, {
                      location: s.N5.USER_PROFILE,
                      className: f,
                      children: [
                          I.map((t, e) => (0, a.jsx)(t, { activity: l }, `activity-${e}`)),
                          (0, n.YW)(A)
                              .when(r.qQ, (t) => (0, a.jsx)(g, { entry: t }))
                              .when(r.UQ, (t) => (0, a.jsx)(m, { entry: t }))
                              .when(r.p6, (t) => (0, a.jsx)(d, { entry: t }))
                              .otherwise(() => null),
                      ],
                  });
        },
    },
);

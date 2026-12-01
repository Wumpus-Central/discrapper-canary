var l = n(477900),
    a = n(582128),
    s = n(256905),
    r = n(666476),
    i = n(989145),
    o = n(922329),
    d = n(800284),
    u = n(258576),
    c = n(792996),
    m = n(986109);
function f(e) {
    return null != e.id && r.XB.has(e.content_type);
}
function h(e) {
    let { name: t, unavailable: n = !1 } = e,
        a = n ? c.intl.formatToPlainString(u.default.nd81jR, { name: t }) : t;
    return (0, l.jsx)(o.p, { name: a, compact: !0 });
}
function k(e) {
    let { projectId: t, id: n, name: s } = e,
        [r, i] = a.useState(!1),
        m = a.useCallback(() => {
            (0, d.c)(t, n).then(
                (e) => {
                    e || i(!0);
                },
                () => {},
            );
        }, [t, n]);
    return r
        ? (0, l.jsx)(h, { name: s, unavailable: !0 })
        : (0, l.jsx)(o.n, {
              name: s,
              thumbSrc: null,
              ariaLabel: c.intl.formatToPlainString(u.default["g5+7Vs"], { name: s }),
              onClick: m,
          });
}
function x(e) {
    let { projectId: t, viewableImages: n, viewerIndex: r, unavailableIds: m, markUnavailable: f } = e,
        { id: k, name: x } = n[r],
        [p, g] = a.useState(null),
        j = m.has(k),
        [_, b] = a.useState(0);
    a.useEffect(() => {
        let e = !1;
        return (
            (0, i.PK)(t, k).then(
                (t) => {
                    e || g(t);
                },
                () => {},
            ),
            () => {
                e = !0;
            }
        );
    }, [t, k, _]);
    let v = a.useCallback(() => {
        Promise.all(
            n.map(async (e) =>
                m.has(e.id)
                    ? null
                    : { type: "IMAGE", url: await (0, i.PK)(t, e.id), alt: e.name, onDownload: (0, d.B)(t, e.id) },
            ),
        ).then(
            (e) => {
                null != e[r] &&
                    (0, s.R)({
                        items: e.filter((e) => null != e),
                        startingIndex: e.slice(0, r).filter((e) => null != e).length,
                        shouldHideMediaOptions: !0,
                        location: "ConjureChat",
                    });
            },
            () => {},
        );
    }, [t, n, r, m]);
    return j
        ? (0, l.jsx)(h, { name: x, unavailable: !0 })
        : (0, l.jsx)(o.n, {
              name: x,
              thumbSrc: p,
              ariaLabel: c.intl.formatToPlainString(u.default.GtNukg, { name: x }),
              onClick: v,
              onThumbError: () => {
                  (g(null),
                      (0, i.n6)(t, k).then(
                          (e) => {
                              e ? 0 === _ && b(1) : f(k);
                          },
                          () => {},
                      ));
              },
          });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { projectId: t, attachments: n } = e,
                s = n.filter(f),
                [r, i] = a.useState(() => new Set()),
                o = a.useCallback((e) => {
                    i((t) => (t.has(e) ? t : new Set(t).add(e)));
                }, []);
            return (0, l.jsx)("div", {
                className: m.KT,
                children: n.map((e, n) =>
                    null == e.id
                        ? (0, l.jsx)(h, { name: e.name }, n)
                        : f(e)
                          ? (0, l.jsx)(
                                x,
                                {
                                    projectId: t,
                                    viewableImages: s,
                                    viewerIndex: s.indexOf(e),
                                    unavailableIds: r,
                                    markUnavailable: o,
                                },
                                n,
                            )
                          : (0, l.jsx)(k, { projectId: t, id: e.id, name: e.name }, n),
                ),
            });
        },
    },
);

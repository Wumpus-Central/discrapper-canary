var l = n(477900),
    a = n(582128),
    r = n(256905),
    s = n(666476),
    i = n(989145),
    u = n(922329),
    o = n(800284),
    d = n(258576),
    c = n(146587),
    m = n(986109);
function f(e) {
    return null != e.id && s.XB.has(e.content_type);
}
function h(e) {
    let { name: t, unavailable: n = !1 } = e,
        a = n ? c.intl.formatToPlainString(d.default.nd81jR, { name: t }) : t;
    return (0, l.jsx)(u.p, { name: a, compact: !0 });
}
function x(e) {
    let { projectId: t, id: n, name: r } = e,
        [s, i] = a.useState(!1),
        m = a.useCallback(() => {
            (0, o.c)(t, n).then(
                (e) => {
                    e || i(!0);
                },
                () => {},
            );
        }, [t, n]);
    return s
        ? (0, l.jsx)(h, { name: r, unavailable: !0 })
        : (0, l.jsx)(u.n, {
              name: r,
              thumbSrc: null,
              ariaLabel: c.intl.formatToPlainString(d.default["g5+7Vs"], { name: r }),
              onClick: m,
          });
}
function k(e) {
    let { projectId: t, viewableImages: n, viewerIndex: s, unavailableIds: m, markUnavailable: f } = e,
        { id: x, name: k } = n[s],
        [p, g] = a.useState(null),
        j = m.has(x),
        [_, b] = a.useState(0);
    a.useEffect(() => {
        let e = !1;
        return (
            (0, i.PK)(t, x).then(
                (t) => {
                    e || g(t);
                },
                () => {},
            ),
            () => {
                e = !0;
            }
        );
    }, [t, x, _]);
    let v = a.useCallback(() => {
        Promise.all(
            n.map(async (e) =>
                m.has(e.id)
                    ? null
                    : { type: "IMAGE", url: await (0, i.PK)(t, e.id), alt: e.name, onDownload: (0, o.B)(t, e.id) },
            ),
        ).then(
            (e) => {
                null != e[s] &&
                    (0, r.R)({
                        items: e.filter((e) => null != e),
                        startingIndex: e.slice(0, s).filter((e) => null != e).length,
                        shouldHideMediaOptions: !0,
                        location: "ConjureChat",
                    });
            },
            () => {},
        );
    }, [t, n, s, m]);
    return j
        ? (0, l.jsx)(h, { name: k, unavailable: !0 })
        : (0, l.jsx)(u.n, {
              name: k,
              thumbSrc: p,
              ariaLabel: c.intl.formatToPlainString(d.default.GtNukg, { name: k }),
              onClick: v,
              onThumbError: () => {
                  (g(null),
                      (0, i.n6)(t, x).then(
                          (e) => {
                              e ? 0 === _ && b(1) : f(x);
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
                r = n.filter(f),
                [s, i] = a.useState(() => new Set()),
                u = a.useCallback((e) => {
                    i((t) => (t.has(e) ? t : new Set(t).add(e)));
                }, []);
            return (0, l.jsx)("div", {
                className: m.KT,
                children: n.map((e, n) =>
                    null == e.id
                        ? (0, l.jsx)(h, { name: e.name }, n)
                        : f(e)
                          ? (0, l.jsx)(
                                k,
                                {
                                    projectId: t,
                                    viewableImages: r,
                                    viewerIndex: r.indexOf(e),
                                    unavailableIds: s,
                                    markUnavailable: u,
                                },
                                n,
                            )
                          : (0, l.jsx)(x, { projectId: t, id: e.id, name: e.name }, n),
                ),
            });
        },
    },
);

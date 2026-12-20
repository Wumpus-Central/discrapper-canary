var c = a(477900),
    i = a(582128),
    s = a(503698),
    r = a.n(s),
    t = a(297161),
    l = a(598748),
    u = a(331322),
    o = a(834730),
    I = a(890856),
    d = a(619517),
    h = a(183555),
    p = a(946356),
    E = a(981006);
function f(e) {
    let { applicationName: n, applicationIcon: a } = e;
    return (0, c.jsxs)(u.B, {
        direction: "horizontal",
        gap: 4,
        children: [
            null != a ? (0, c.jsx)(d.A, { width: 16, height: 16, src: a, className: E.I }) : null,
            (0, c.jsx)(o.E, { variant: "body-xs/medium", children: n }),
        ],
    });
}
a.d(
    n,
    {},
    {
        A: function (e) {
            let { application: n, rendererProps: a, className: s, onClick: u, renderText: o } = e,
                { trackUserProfileAction: d } = (0, h.NJ)(),
                _ = a.surfaceConfigs[l.m.MINI_PROFILE],
                m = n.id;
            return (!(function (e) {
                let { trackUserProfileAction: n } = (0, h.NJ)(),
                    a = i.useRef(!1);
                i.useEffect(() => {
                    a.current || (n({ action: "VIEW_APPLICATION_WIDGET_PREVIEW", applicationId: e }), (a.current = !0));
                }, [n, e]);
            })(m),
            null == _)
                ? null
                : (0, c.jsx)(I.s, {
                      onClick: (e) => {
                          e.target?.closest("a") == null &&
                              (d({ action: "PRESS_APPLICATION_WIDGET_PREVIEW", applicationId: m }), u?.());
                      },
                      "aria-label": n.name,
                      children: (0, c.jsx)(p.A.Overlay, {
                          className: r()(E.k, s),
                          children: (0, c.jsx)(t.kH, {
                              ...a,
                              renderText: o,
                              surface: l.m.MINI_PROFILE,
                              surfaceConfig: _,
                              header: (0, c.jsx)(f, { applicationName: n.name, applicationIcon: n.getIconURL(16) }),
                          }),
                      }),
                  });
        },
    },
);

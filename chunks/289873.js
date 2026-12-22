var i,
    r = n(477900),
    a = n(582128),
    s = n(503698),
    l = n.n(s),
    o = n(844222),
    d = n(116711),
    u = n(244875),
    c =
        (((i = {}).WANDERING_CUBES = "wanderingCubes"),
        (i.CHASING_DOTS = "chasingDots"),
        (i.PULSING_ELLIPSIS = "pulsingEllipsis"),
        (i.SPINNING_CIRCLE = "spinningCircle"),
        (i.SPINNING_CIRCLE_SIMPLE = "spinningCircleSimple"),
        (i.LOW_MOTION = "lowMotion"),
        i);
function _(e) {
    let { type: t = "wanderingCubes", animated: n = !0, className: i, itemClassName: s, ...c } = e,
        { i18n: _ } = (0, d.G9)(),
        { reducedMotion: E } = a.useContext(o.C),
        f = E.enabled
            ? (function (e) {
                  switch (e) {
                      case "wanderingCubes":
                      case "chasingDots":
                          return "lowMotion";
                      default:
                          return e;
                  }
              })(t)
            : t,
        A = c["aria-label"] ?? _.SPINNER_LOADING_LABEL;
    if ("spinningCircle" === f || "spinningCircleSimple" === f)
        return (0, r.jsx)("div", {
            className: l()(u.spinner, u[f], i, { [u.stopAnimation]: !n }),
            role: "img",
            ...c,
            "aria-label": A,
            children: (0, r.jsx)("div", {
                className: u.spinningCircleInner,
                children: (0, r.jsxs)("svg", {
                    className: u.circular,
                    viewBox: "25 25 50 50",
                    children: [
                        "spinningCircle" === f &&
                            (0, r.jsxs)(r.Fragment, {
                                children: [
                                    (0, r.jsx)("circle", {
                                        className: l()(u.path, u.path3, s),
                                        cx: "50",
                                        cy: "50",
                                        r: "20",
                                    }),
                                    (0, r.jsx)("circle", {
                                        className: l()(u.path, u.path2, s),
                                        cx: "50",
                                        cy: "50",
                                        r: "20",
                                    }),
                                ],
                            }),
                        (0, r.jsx)("circle", { className: l()(u.path, s), cx: "50", cy: "50", r: "20" }),
                    ],
                }),
            }),
        });
    let h = l()(u.item, s);
    return (0, r.jsx)("span", {
        className: l()(u.spinner, i, { [u.stopAnimation]: !n }),
        role: "img",
        "aria-label": A,
        ...c,
        children: (0, r.jsxs)("span", {
            className: l()(u.inner, u[f]),
            children: [
                (0, r.jsx)("span", { className: h }),
                (0, r.jsx)("span", { className: h }),
                "pulsingEllipsis" === f || "lowMotion" === f ? (0, r.jsx)("span", { className: h }) : null,
            ],
        }),
    });
}
((_.Type = c), n.d(t, {}, { t: c, y: _ }));

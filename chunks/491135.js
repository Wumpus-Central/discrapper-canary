(t.r(e), t.d(e, { default: () => D }));
var i = t(477900),
    l = t(582128),
    o = t(265872),
    r = t(127062),
    a = t(189252),
    s = t(855986),
    c = t(373949),
    u = t(344693),
    d = t(386203);
let b = [];
var f = t(477782),
    p = t(320448),
    h = t(165862),
    g = t(56059),
    x = t(885574),
    I = t(55531),
    m = t(782979),
    j = t(490485),
    C = t(757363),
    k = t(146587),
    v = t(14715);
function A(n) {
    window.open(n, "_blank", "noopener,noreferrer");
}
function y(n) {
    let { labIds: e, onClose: t } = n,
        o = l.useCallback(
            (n) => {
                (t(), (0, j.D)(n));
            },
            [t],
        );
    return (0, i.jsxs)(h.W, {
        navId: "labs-feedback",
        className: v.M,
        "aria-label": k.intl.string(C.default.iDu3FI),
        variant: "fixed",
        onClose: t,
        onSelect: void 0,
        children: [
            (0, i.jsx)(f.rX, {
                label: k.intl.string(C.default.LDxG3X),
                children: e.flatMap((n, e) => {
                    let t;
                    return [
                        e > 0 ? (0, i.jsx)(f.bX, {}, `${n}-separator`) : null,
                        null == (t = I.A[n])
                            ? null
                            : (0, i.jsx)(
                                  f.Dr,
                                  {
                                      id: n,
                                      label: k.intl.string(t.name),
                                      subtext: k.intl.string(t.description),
                                      trailingIndicator: { type: "icon", icon: p.ChevronSmallRightIcon },
                                      icon: p.ChevronSmallRightIcon,
                                      action: () => o(n),
                                  },
                                  n,
                              ),
                    ];
                }),
            }),
            (0, i.jsx)(f.bX, {}),
            (0, i.jsxs)(f.rX, {
                children: [
                    (0, i.jsx)(f.Dr, {
                        id: "join-discussion",
                        label: k.intl.string(C.default.Uaz8zx),
                        leadingAccessory: { type: "icon", icon: g.ForumIcon },
                        iconLeft: g.ForumIcon,
                        action: () => A(m.c),
                    }),
                    (0, i.jsx)(f.Dr, {
                        id: "about-labs",
                        label: k.intl.string(C.default.n8QH77),
                        leadingAccessory: { type: "icon", icon: x.CircleInformationIcon },
                        iconLeft: x.CircleInformationIcon,
                        action: () => A(m.I),
                    }),
                ],
            }),
        ],
    });
}
function D() {
    let n,
        e,
        t =
            ((n = (0, c.Pu)()),
            (e = (0, s.yK)([d.A], () =>
                u.Jc.filter((n) => {
                    let { labId: e } = n;
                    return d.A.isLabEnabled(e);
                }).map((n) => {
                    let { labId: e } = n;
                    return e;
                }),
            )),
            n ? e : b),
        f = l.useRef(null),
        [p, h] = l.useState(!1),
        g = l.useCallback(() => h(!1), []);
    return 0 === t.length
        ? null
        : (0, i.jsx)(o.Y, {
              targetElementRef: f,
              position: "bottom",
              align: "right",
              animation: o.Y.Animation.NONE,
              shouldShow: p,
              onRequestClose: g,
              renderPopout: () => (0, i.jsx)(y, { labIds: t, onClose: g }),
              children: (n, e) => {
                  let { isShown: t } = e;
                  return (0, i.jsx)(a.A, {
                      ...n,
                      ref: f,
                      icon: r.BeakerIcon,
                      tooltip: k.intl.string(C.default.Ac2HNv),
                      selected: t,
                      onClick: () => h(!p),
                  });
              },
          });
}

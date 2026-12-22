(i.r(e), i.d(e, { default: () => k }));
var t = i(477900),
    l = i(582128),
    o = i(954040),
    a = i(127062),
    r = i(189252),
    s = i(327436),
    c = i(477782),
    u = i(320448),
    d = i(165862),
    f = i(56059),
    b = i(885574),
    p = i(55531),
    h = i(782979),
    g = i(490485),
    x = i(757363),
    I = i(146587),
    j = i(14715);
function m(n) {
    window.open(n, "_blank", "noopener,noreferrer");
}
function C(n) {
    let { labIds: e, onClose: i } = n,
        o = l.useCallback(
            (n) => {
                (i(), (0, g.D)(n));
            },
            [i],
        );
    return (0, t.jsxs)(d.W, {
        navId: "labs-feedback",
        className: j.M,
        "aria-label": I.intl.string(x.default.iDu3FI),
        variant: "fixed",
        onClose: i,
        onSelect: void 0,
        children: [
            (0, t.jsx)(c.rX, {
                label: I.intl.string(x.default.LDxG3X),
                children: e.flatMap((n, e) => {
                    let i;
                    return [
                        e > 0 ? (0, t.jsx)(c.bX, {}, `${n}-separator`) : null,
                        null == (i = p.A[n])
                            ? null
                            : (0, t.jsx)(
                                  c.Dr,
                                  {
                                      id: n,
                                      label: I.intl.string(i.name),
                                      subtext: I.intl.string(i.description),
                                      trailingIndicator: { type: "icon", icon: u.ChevronSmallRightIcon },
                                      icon: u.ChevronSmallRightIcon,
                                      action: () => o(n),
                                  },
                                  n,
                              ),
                    ];
                }),
            }),
            (0, t.jsx)(c.bX, {}),
            (0, t.jsxs)(c.rX, {
                children: [
                    (0, t.jsx)(c.Dr, {
                        id: "join-discussion",
                        label: I.intl.string(x.default.Uaz8zx),
                        leadingAccessory: { type: "icon", icon: f.ForumIcon },
                        iconLeft: f.ForumIcon,
                        action: () => m(h.c),
                    }),
                    (0, t.jsx)(c.Dr, {
                        id: "about-labs",
                        label: I.intl.string(x.default.n8QH77),
                        leadingAccessory: { type: "icon", icon: b.CircleInformationIcon },
                        iconLeft: b.CircleInformationIcon,
                        action: () => m(h.I),
                    }),
                ],
            }),
        ],
    });
}
function k() {
    let n = (0, s.n)(),
        e = l.useRef(null),
        [i, c] = l.useState(!1),
        u = l.useCallback(() => c(!1), []);
    return 0 === n.length
        ? null
        : (0, t.jsx)(o.Y, {
              targetElementRef: e,
              position: "bottom",
              align: "right",
              animation: o.Y.Animation.NONE,
              shouldShow: i,
              onRequestClose: u,
              renderPopout: () => (0, t.jsx)(C, { labIds: n, onClose: u }),
              children: (n, l) => {
                  let { isShown: o } = l;
                  return (0, t.jsx)(r.A, {
                      ...n,
                      ref: e,
                      icon: a.BeakerIcon,
                      tooltip: I.intl.string(x.default.Ac2HNv),
                      selected: o,
                      onClick: () => c(!i),
                  });
              },
          });
}

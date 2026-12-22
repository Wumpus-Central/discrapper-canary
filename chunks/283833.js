(i.r(e), i.d(e, { default: () => A }));
var t = i(477900),
    l = i(582128),
    o = i(954040),
    a = i(127062),
    r = i(189252),
    s = i(275100),
    c = i(327436),
    u = i(477782),
    d = i(320448),
    f = i(165862),
    h = i(56059),
    b = i(885574),
    p = i(55531),
    I = i(782979),
    g = i(490485),
    x = i(757363),
    C = i(146587),
    j = i(14715);
function m(n, e) {
    ((0, s.h_)(n, s.s1.TITLE_BAR_MENU), window.open(e, "_blank", "noopener,noreferrer"));
}
function k(n) {
    let { labIds: e, onClose: i } = n,
        o = l.useCallback(
            (n) => {
                (g.U.hasLoadedThisVisit() || (0, s.df)(s.x3.TITLE_BAR_MENU, n), i(), (0, g.D)(n));
            },
            [i],
        );
    return (0, t.jsxs)(f.W, {
        navId: "labs-feedback",
        className: j.M,
        "aria-label": C.intl.string(x.default.iDu3FI),
        variant: "fixed",
        onClose: i,
        onSelect: void 0,
        children: [
            (0, t.jsx)(u.rX, {
                label: C.intl.string(x.default.LDxG3X),
                children: e.flatMap((n, e) => {
                    let i;
                    return [
                        e > 0 ? (0, t.jsx)(u.bX, {}, `${n}-separator`) : null,
                        null == (i = p.A[n])
                            ? null
                            : (0, t.jsx)(
                                  u.Dr,
                                  {
                                      id: n,
                                      label: C.intl.string(i.name),
                                      subtext: C.intl.string(i.description),
                                      trailingIndicator: { type: "icon", icon: d.ChevronSmallRightIcon },
                                      icon: d.ChevronSmallRightIcon,
                                      action: () => o(n),
                                  },
                                  n,
                              ),
                    ];
                }),
            }),
            (0, t.jsx)(u.bX, {}),
            (0, t.jsxs)(u.rX, {
                children: [
                    (0, t.jsx)(u.Dr, {
                        id: "join-discussion",
                        label: C.intl.string(x.default.Uaz8zx),
                        leadingAccessory: { type: "icon", icon: h.ForumIcon },
                        iconLeft: h.ForumIcon,
                        action: () => m(s.fX.DISCUSSION, I.c),
                    }),
                    (0, t.jsx)(u.Dr, {
                        id: "about-labs",
                        label: C.intl.string(x.default.n8QH77),
                        leadingAccessory: { type: "icon", icon: b.CircleInformationIcon },
                        iconLeft: b.CircleInformationIcon,
                        action: () => m(s.fX.LEARN_MORE, I.I),
                    }),
                ],
            }),
        ],
    });
}
function A() {
    let n = (0, c.n)(),
        e = l.useRef(null),
        [i, u] = l.useState(!1),
        d = l.useCallback(() => u(!1), []);
    function f() {
        (i || (0, s.U)(n.length), u(!i));
    }
    return 0 === n.length
        ? null
        : (0, t.jsx)(o.Y, {
              targetElementRef: e,
              position: "bottom",
              align: "right",
              animation: o.Y.Animation.NONE,
              shouldShow: i,
              onRequestClose: d,
              renderPopout: () => (0, t.jsx)(k, { labIds: n, onClose: d }),
              children: (n, i) => {
                  let { isShown: l } = i;
                  return (0, t.jsx)(r.A, {
                      ...n,
                      ref: e,
                      icon: a.BeakerIcon,
                      tooltip: C.intl.string(x.default.Ac2HNv),
                      selected: l,
                      onClick: f,
                  });
              },
          });
}

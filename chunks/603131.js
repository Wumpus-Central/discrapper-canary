var r = n(477900),
    o = n(582128),
    l = n(265872),
    i = n(165862),
    u = n(477782),
    s = n(365199),
    a = n(793574),
    c = n(688810),
    p = n(50268),
    d = n(183555),
    f = n(993401),
    R = n(518477),
    h = n(792996);
function b(e) {
    let { user: t, viewProfileItem: n, popoutTargetRef: o, children: f } = e,
        { trackUserProfileAction: b } = (0, d.NJ)(),
        { analyticsLocations: x } = (0, c.Ay)(a.A.USER_PROFILE_OVERFLOW_MENU),
        E = [
            [n],
            [
                (0, p.A)({
                    id: t.id,
                    label: h.intl.string(h.t["/AXYnE"]),
                    onSuccess: () => b({ action: "COPY_USER_ID", analyticsLocations: x }),
                }),
            ],
        ];
    return E.every((e) => e.every((e) => null == e))
        ? null
        : (0, r.jsx)(l.Y, {
              targetElementRef: o,
              renderPopout: (e) => {
                  let { closePopout: t } = e;
                  return (0, r.jsx)(i.W, {
                      "data-menu-migrated-auto": !0,
                      navId: "non-user-bot-profile-overflow-menu",
                      onSelect: void 0,
                      onClose: t,
                      "aria-label": h.intl.string(h.t.AXIHpV),
                      children: E.map((e, t) => (0, r.jsx)(u.rX, { children: e.map((e) => e) }, t)),
                  });
              },
              children: (e) =>
                  f({
                      ...e,
                      action: R.pt.PRESS_OPTIONS,
                      icon: s.MoreHorizontalIcon,
                      tooltipText: h.intl.string(h.t["UKOtz+"]),
                  }),
          });
}
n.d(
    t,
    {},
    {
        C: function (e) {
            let t = o.useRef(null);
            return (0, r.jsx)(b, {
                ...e,
                popoutTargetRef: t,
                children: (e) => (0, r.jsx)(f.br, { buttonRef: t, ...e }),
            });
        },
        l: function (e) {
            let t = o.useRef(null);
            return (0, r.jsx)(b, {
                ...e,
                popoutTargetRef: t,
                children: (e) => (0, r.jsx)(f.q3, { buttonRef: t, ...e }),
            });
        },
    },
);

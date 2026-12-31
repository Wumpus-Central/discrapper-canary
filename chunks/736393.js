var l = a(477900);
a(582128);
var t = a(646514),
    i = a(20742),
    c = a(534514),
    r = a(834730),
    n = a(628284),
    d = a(289873),
    o = a(285796),
    x = a(43990),
    m = a(845079),
    u = a(871643);
a.d(
    e,
    {},
    {
        A: function (s) {
            let { project: e, title: a, subtitle: h, steps: p, error: j, actions: v, cardRef: N } = s;
            return (0, l.jsxs)("div", {
                ref: N,
                className: u.Nr,
                children: [
                    (0, l.jsxs)("div", {
                        className: u.mY,
                        children: [(0, l.jsx)(m.A, { project: e, size: "card" }), (0, l.jsx)(i.s_, {})],
                    }),
                    (0, l.jsxs)("div", {
                        className: u.R_,
                        children: [
                            (0, l.jsx)(c.D, {
                                variant: "heading-lg/semibold",
                                color: "text-strong",
                                className: u.DD,
                                children: a,
                            }),
                            (0, l.jsx)(r.E, { variant: "body-sm/normal", color: "text-subtle", children: h }),
                        ],
                    }),
                    (0, l.jsx)("ol", {
                        className: u.Ci,
                        "aria-live": "polite",
                        children: p.map((s) =>
                            (0, l.jsxs)(
                                "li",
                                {
                                    className: u.PM,
                                    children: [
                                        (0, l.jsx)("span", {
                                            className: u.ap,
                                            "aria-hidden": !0,
                                            children:
                                                "done" === s.status
                                                    ? (0, l.jsx)("span", {
                                                          className: u.bZ,
                                                          children: (0, l.jsx)(n.CircleCheckIcon, {
                                                              size: "xs",
                                                              color: t.A.colors.ICON_FEEDBACK_POSITIVE,
                                                          }),
                                                      })
                                                    : "active" === s.status
                                                      ? (0, l.jsx)(d.y, {
                                                            type: d.t.SPINNING_CIRCLE_SIMPLE,
                                                            className: u.u1,
                                                            itemClassName: u.pu,
                                                        })
                                                      : "failed" === s.status
                                                        ? (0, l.jsx)(o.CircleXIcon, {
                                                              size: "xs",
                                                              color: t.A.colors.ICON_FEEDBACK_CRITICAL,
                                                          })
                                                        : (0, l.jsx)("span", { className: u.hd }),
                                        }),
                                        (0, l.jsxs)("div", {
                                            className: u.uw,
                                            children: [
                                                (0, l.jsx)(r.E, {
                                                    variant:
                                                        "active" === s.status ? "body-sm/semibold" : "body-sm/medium",
                                                    color:
                                                        "pending" === s.status
                                                            ? "text-muted"
                                                            : "failed" === s.status
                                                              ? "text-feedback-critical"
                                                              : "text-strong",
                                                    children: s.label,
                                                }),
                                                null != s.detail
                                                    ? (0, l.jsx)(r.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-subtle",
                                                          children: s.detail,
                                                      })
                                                    : null,
                                            ],
                                        }),
                                    ],
                                },
                                s.id,
                            ),
                        ),
                    }),
                    null != j
                        ? (0, l.jsx)(r.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: j,
                          })
                        : null,
                    null != v && v.length > 0
                        ? (0, l.jsx)("div", {
                              className: u.o1,
                              children: v.map((s) =>
                                  (0, l.jsx)(
                                      x.$,
                                      { size: "sm", variant: s.variant, text: s.text, onClick: s.onClick },
                                      s.text,
                                  ),
                              ),
                          })
                        : null,
                ],
            });
        },
    },
);

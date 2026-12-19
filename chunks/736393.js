var a = s(477900);
s(582128);
var i = s(646514),
    t = s(534514),
    n = s(834730),
    d = s(20742),
    r = s(628284),
    c = s(289873),
    o = s(285796),
    u = s(43990),
    x = s(845079),
    m = s(871643);
s.d(
    l,
    {},
    {
        A: function (e) {
            let { project: l, title: s, subtitle: h, steps: p, error: v, actions: j, cardRef: b } = e;
            return (0, a.jsxs)("div", {
                ref: b,
                className: m.Nr,
                children: [
                    (0, a.jsxs)("div", {
                        className: m.wx,
                        children: [
                            (0, a.jsx)(x.A, { project: l, size: "list" }),
                            (0, a.jsxs)("div", {
                                className: m.R_,
                                children: [
                                    (0, a.jsx)(t.D, {
                                        variant: "heading-md/semibold",
                                        color: "text-strong",
                                        className: m.DD,
                                        children: s,
                                    }),
                                    (0, a.jsx)(n.E, { variant: "body-sm/normal", color: "text-subtle", children: h }),
                                ],
                            }),
                            (0, a.jsx)(d.s_, {}),
                        ],
                    }),
                    (0, a.jsx)("ol", {
                        className: m.Ci,
                        "aria-live": "polite",
                        children: p.map((e) =>
                            (0, a.jsxs)(
                                "li",
                                {
                                    className: m.PM,
                                    children: [
                                        (0, a.jsx)("span", {
                                            className: m.ap,
                                            "aria-hidden": !0,
                                            children:
                                                "done" === e.status
                                                    ? (0, a.jsx)("span", {
                                                          className: m.bZ,
                                                          children: (0, a.jsx)(r.CircleCheckIcon, {
                                                              size: "xs",
                                                              color: i.A.colors.ICON_FEEDBACK_POSITIVE,
                                                          }),
                                                      })
                                                    : "active" === e.status
                                                      ? (0, a.jsx)(c.y, {
                                                            type: c.t.SPINNING_CIRCLE_SIMPLE,
                                                            className: m.u1,
                                                            itemClassName: m.pu,
                                                        })
                                                      : "failed" === e.status
                                                        ? (0, a.jsx)(o.CircleXIcon, {
                                                              size: "xs",
                                                              color: i.A.colors.ICON_FEEDBACK_CRITICAL,
                                                          })
                                                        : (0, a.jsx)("span", { className: m.hd }),
                                        }),
                                        (0, a.jsxs)("div", {
                                            className: m.uw,
                                            children: [
                                                (0, a.jsx)(n.E, {
                                                    variant:
                                                        "active" === e.status ? "body-sm/semibold" : "body-sm/medium",
                                                    color:
                                                        "pending" === e.status
                                                            ? "text-muted"
                                                            : "failed" === e.status
                                                              ? "text-feedback-critical"
                                                              : "text-strong",
                                                    children: e.label,
                                                }),
                                                null != e.detail
                                                    ? (0, a.jsx)(n.E, {
                                                          variant: "body-xs/normal",
                                                          color: "text-subtle",
                                                          children: e.detail,
                                                      })
                                                    : null,
                                            ],
                                        }),
                                    ],
                                },
                                e.id,
                            ),
                        ),
                    }),
                    null != v
                        ? (0, a.jsx)(n.E, {
                              variant: "body-sm/normal",
                              color: "text-feedback-critical",
                              role: "alert",
                              children: v,
                          })
                        : null,
                    null != j && j.length > 0
                        ? (0, a.jsx)("div", {
                              className: m.o1,
                              children: j.map((e) =>
                                  (0, a.jsx)(
                                      u.$,
                                      { size: "sm", variant: e.variant, text: e.text, onClick: e.onClick },
                                      e.text,
                                  ),
                              ),
                          })
                        : null,
                ],
            });
        },
    },
);

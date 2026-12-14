var a = s(477900);
s(582128);
var i = s(646514),
    t = s(534514),
    n = s(834730),
    d = s(628284),
    r = s(289873),
    c = s(285796),
    o = s(43990),
    u = s(845079),
    x = s(871643);
s.d(
    l,
    {},
    {
        A: function (e) {
            let { project: l, title: s, subtitle: m, steps: h, error: v, actions: p, cardRef: j } = e;
            return (0, a.jsxs)("div", {
                ref: j,
                className: x.Nr,
                children: [
                    (0, a.jsxs)("div", {
                        className: x.wx,
                        children: [
                            (0, a.jsx)("div", {
                                className: x.Kk,
                                children: (0, a.jsx)(u.A, { project: l, size: "header" }),
                            }),
                            (0, a.jsxs)("div", {
                                className: x.R_,
                                children: [
                                    (0, a.jsx)(t.D, {
                                        variant: "heading-md/semibold",
                                        color: "text-strong",
                                        className: x.DD,
                                        children: s,
                                    }),
                                    (0, a.jsx)(n.E, { variant: "body-sm/normal", color: "text-subtle", children: m }),
                                ],
                            }),
                        ],
                    }),
                    (0, a.jsx)("ol", {
                        className: x.Ci,
                        "aria-live": "polite",
                        children: h.map((e) =>
                            (0, a.jsxs)(
                                "li",
                                {
                                    className: x.PM,
                                    children: [
                                        (0, a.jsx)("span", {
                                            className: x.ap,
                                            "aria-hidden": !0,
                                            children:
                                                "done" === e.status
                                                    ? (0, a.jsx)("span", {
                                                          className: x.bZ,
                                                          children: (0, a.jsx)(d.CircleCheckIcon, {
                                                              size: "xs",
                                                              color: i.A.colors.ICON_FEEDBACK_POSITIVE,
                                                          }),
                                                      })
                                                    : "active" === e.status
                                                      ? (0, a.jsx)(r.y, {
                                                            type: r.t.SPINNING_CIRCLE_SIMPLE,
                                                            className: x.u1,
                                                            itemClassName: x.pu,
                                                        })
                                                      : "failed" === e.status
                                                        ? (0, a.jsx)(c.CircleXIcon, {
                                                              size: "xs",
                                                              color: i.A.colors.ICON_FEEDBACK_CRITICAL,
                                                          })
                                                        : (0, a.jsx)("span", { className: x.hd }),
                                        }),
                                        (0, a.jsxs)("div", {
                                            className: x.uw,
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
                    null != p && p.length > 0
                        ? (0, a.jsx)("div", {
                              className: x.o1,
                              children: p.map((e) =>
                                  (0, a.jsx)(
                                      o.$,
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

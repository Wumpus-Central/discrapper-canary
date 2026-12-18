var n = r(477900);
r(582128);
var a = r(866665),
    i = r(194261);
r.d(
    t,
    {},
    {
        A: function (e) {
            let { privateThread: t } = e;
            return t
                ? (0, n.jsx)(a.m, {
                      text: "Private conversation",
                      children: (0, n.jsx)("span", {
                          role: "img",
                          "aria-label": "Private conversation",
                          children: (0, n.jsx)(i.LockIcon, {
                              size: "xs",
                              color: "var(--icon-muted)",
                              "aria-hidden": !0,
                          }),
                      }),
                  })
                : null;
        },
    },
);

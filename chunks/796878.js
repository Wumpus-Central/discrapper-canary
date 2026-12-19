var l = n(477900);
n(582128);
var a = n(517352),
    o = n(683063),
    i = n(641436),
    r = n(807098),
    s = n(92551),
    d = n(146587),
    u = n(472530);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { children: t } = e,
                n = (0, i.uF)(a.oW.PREMIUM_TAB_TOOLTIP),
                c = n?.surface,
                p = (0, r.T)(c?.asset);
            if (null == c || null == n) return t;
            let m = n.getFormatVariableValues(d.intl.currentLocale),
                b = (0, s.d)(c.body, m);
            if (!b.ok) return t;
            let f = (0, s.d)(c.header, m);
            return f.ok
                ? (0, l.jsx)(o.u, {
                      title: f.content,
                      body: b.content,
                      asset: null != p ? (0, l.jsx)("img", { src: p, className: u.L, alt: "" }) : void 0,
                      assetSize: 80,
                      padding: "lg",
                      position: "right",
                      asContainer: !0,
                      children: (0, l.jsx)("div", { children: t }),
                  })
                : t;
        },
    },
);

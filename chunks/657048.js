var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(559106),
    l = n(939249),
    o = n(866665),
    d = n(146587),
    c = n(408968);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                {
                    className: n,
                    src: r,
                    unicodeEmoji: u,
                    name: _,
                    size: E = 20,
                    enableTooltip: A = !0,
                    enableHeight: f = !0,
                    onClick: h,
                    ref: I,
                } = e;
            return null == r && null == u
                ? null
                : (0, i.jsx)(o.m, {
                      asContainer: !0,
                      text: _,
                      "aria-label": !1,
                      shouldShow: A,
                      tag: "span",
                      children:
                          ((t = (0, i.jsx)("img", {
                              ref: I,
                              alt: d.intl.formatToPlainString(d.t["9+YWrE"], { name: _ }),
                              className: a()(c.U, n, { [c.v]: null != h }),
                              height: f ? E : void 0,
                              src: r,
                              width: E,
                          })),
                          (null != u &&
                              (t = (0, i.jsx)("img", {
                                  ref: I,
                                  alt: u.allNamesString,
                                  className: a()(c.U, n, { [c.v]: null != h }),
                                  height: f ? E : void 0,
                                  src: u.url,
                                  width: E,
                              })),
                          null == h)
                              ? (0, i.jsx)(s.vN, { offset: { left: 5 }, children: t })
                              : (0, i.jsx)(l.D, {
                                    onClick: h,
                                    tag: "span",
                                    focusProps: { offset: { left: 5 } },
                                    children: t,
                                })),
                  });
        },
    },
);

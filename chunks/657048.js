var i = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    s = n(559106),
    l = n(939249),
    o = n(866665),
    d = n(146587),
    u = n(408968);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t,
                {
                    className: n,
                    src: r,
                    unicodeEmoji: c,
                    name: _,
                    size: E = 20,
                    enableTooltip: f = !0,
                    enableHeight: A = !0,
                    onClick: h,
                    ref: I,
                } = e;
            return null == r && null == c
                ? null
                : (0, i.jsx)(o.m, {
                      asContainer: !0,
                      text: _,
                      "aria-label": !1,
                      shouldShow: f,
                      tag: "span",
                      children:
                          ((t = (0, i.jsx)("img", {
                              ref: I,
                              alt: d.intl.formatToPlainString(d.t["9+YWrE"], { name: _ }),
                              className: a()(u.U, n, { [u.v]: null != h }),
                              height: A ? E : void 0,
                              src: r,
                              width: E,
                          })),
                          (null != c &&
                              (t = (0, i.jsx)("img", {
                                  ref: I,
                                  alt: c.allNamesString,
                                  className: a()(u.U, n, { [u.v]: null != h }),
                                  height: A ? E : void 0,
                                  src: c.url,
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

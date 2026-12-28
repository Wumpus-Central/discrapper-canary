var a = l(477900),
    n = l(28863),
    i = l(421682),
    r = l(824062);
l.d(
    e,
    {},
    {
        O: function (t) {
            let { children: e, href: l } = t;
            return null == l
                ? e
                : (0, a.jsx)(n.Anchor, {
                      className: r.n,
                      href: l,
                      onClick: (t) => {
                          (t.stopPropagation(), i.h({ href: l }, t));
                      },
                      target: "_blank",
                      rel: "noopener noreferrer",
                      children: e,
                  });
        },
    },
);

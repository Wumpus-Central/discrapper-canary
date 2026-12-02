var t = e(477900);
e(582128);
var i = e(855986),
    n = e(683071),
    a = e(851767),
    l = e(83931),
    c = e(792996);
e.d(
    r,
    {},
    {
        A: function (s) {
            let { userId: r, className: e } = s,
                u = (0, l.W)(r),
                p = (0, i.bG)([a.A], () => a.A.getUserProfile(r)?.fetchError);
            return u || null == p
                ? null
                : (0, t.jsx)("div", {
                      className: e,
                      children: (0, t.jsx)(n.w, {
                          type: "warning",
                          message: c.intl.string(c.t.L9wE7H),
                          role: "status",
                      }),
                  });
        },
    },
);

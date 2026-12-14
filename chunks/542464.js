i.d(e, { A: () => j });
var n = i(477900);
i(582128);
var l = i(825484),
    r = i(43990),
    c = i(459931),
    a = i(32639),
    s = i(95264),
    d = i(192308),
    o = i(533835),
    u = i(258576),
    p = i(146587);
function j(t) {
    let e,
        {
            applicationId: j,
            remixProject: k,
            editProject: x,
            guildId: h,
            linkRemix: v,
            isLoading: y = !1,
            onClose: f,
        } = t,
        {
            ownerProject: b,
            copyProject: m,
            copyTicket: w,
        } = ((e = (0, o.A)(k)),
        null != v
            ? { ownerProject: null, copyProject: v.project, copyTicket: v.ticket ?? void 0 }
            : { ownerProject: x, copyProject: e ? k : null, copyTicket: void 0 });
    return y || null == b
        ? (0, n.jsxs)(l.e, {
              size: "md",
              fullWidth: !0,
              children: [
                  y || null != m
                      ? (0, n.jsx)(r.$, {
                            variant: "primary",
                            text: p.intl.string(u.default.XWgAfc),
                            disabled: y,
                            onClick: () => {
                                null != m && (f(), (0, s.A)(m, h, w));
                            },
                        })
                      : null,
                  (0, n.jsx)(r.$, {
                      variant: "secondary",
                      text: p.intl.string(u.default.ORN9V2),
                      disabled: y,
                      onClick: () => {
                          (f(), (0, c.A)(h));
                      },
                  }),
              ],
          })
        : (0, n.jsxs)(l.e, {
              size: "md",
              fullWidth: !0,
              children: [
                  (0, n.jsx)(r.$, {
                      variant: "primary",
                      text: p.intl.string(p.t.bt75uw),
                      onClick: () => {
                          (f(), (0, a.A)(b, j));
                      },
                  }),
                  (0, n.jsx)(r.$, {
                      variant: "secondary",
                      text: p.intl.string(p.t.RDE0Sc),
                      onClick: () => {
                          var t;
                          (f(),
                              (t = b.id),
                              (0, d.mM)(async () => {
                                  let { default: e } = await Promise.all([
                                      i.e(730931),
                                      i.e(837687),
                                      i.e(441532),
                                      i.e(167867),
                                      i.e(422716),
                                      i.e(843328),
                                      i.e(594617),
                                  ]).then(i.bind(i, 351392));
                                  return (i) => (0, n.jsx)(e, { ...i, projectId: t });
                              }));
                      },
                  }),
              ],
          });
}

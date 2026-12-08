l.d(t, { A: () => x });
var n = l(477900);
l(582128);
var i = l(825484),
    r = l(43990),
    a = l(459931),
    s = l(32639),
    c = l(95264),
    o = l(192308),
    d = l(533835),
    u = l(258576),
    p = l(792996);
function x(e) {
    let t,
        {
            applicationId: x,
            remixProject: j,
            editProject: m,
            guildId: h,
            linkRemix: v,
            isLoading: f = !1,
            onClose: k,
        } = e,
        {
            ownerProject: y,
            copyProject: A,
            copyTicket: b,
        } = ((t = (0, d.A)(j)),
        null != v
            ? { ownerProject: null, copyProject: v.project, copyTicket: v.ticket ?? void 0 }
            : { ownerProject: m, copyProject: t ? j : null, copyTicket: void 0 });
    return f || null == y
        ? (0, n.jsxs)(i.e, {
              size: "md",
              fullWidth: !0,
              children: [
                  f || null != A
                      ? (0, n.jsx)(r.$, {
                            variant: "primary",
                            text: p.intl.string(u.default.XWgAfc),
                            disabled: f,
                            onClick: () => {
                                null != A && (k(), (0, c.A)(A, h, b));
                            },
                        })
                      : null,
                  (0, n.jsx)(r.$, {
                      variant: "secondary",
                      text: p.intl.string(u.default.ORN9V2),
                      disabled: f,
                      onClick: () => {
                          (k(), (0, a.A)(h));
                      },
                  }),
              ],
          })
        : (0, n.jsxs)(i.e, {
              size: "md",
              fullWidth: !0,
              children: [
                  (0, n.jsx)(r.$, {
                      variant: "primary",
                      text: p.intl.string(p.t.bt75uw),
                      onClick: () => {
                          (k(), (0, s.A)(y, x));
                      },
                  }),
                  (0, n.jsx)(r.$, {
                      variant: "secondary",
                      text: p.intl.string(p.t.RDE0Sc),
                      onClick: () => {
                          var e;
                          (k(),
                              (e = y.id),
                              (0, o.mM)(async () => {
                                  let { default: t } = await Promise.all([
                                      l.e(398384),
                                      l.e(589302),
                                      l.e(545666),
                                      l.e(476662),
                                      l.e(447505),
                                      l.e(188259),
                                      l.e(253044),
                                      l.e(311913),
                                      l.e(799075),
                                      l.e(322479),
                                      l.e(474172),
                                      l.e(363269),
                                      l.e(508702),
                                      l.e(188941),
                                      l.e(44561),
                                      l.e(490028),
                                      l.e(990189),
                                      l.e(314243),
                                      l.e(463095),
                                      l.e(55348),
                                      l.e(489218),
                                      l.e(967288),
                                      l.e(912875),
                                      l.e(155326),
                                      l.e(167867),
                                      l.e(921799),
                                      l.e(594617),
                                  ]).then(l.bind(l, 351392));
                                  return (l) => (0, n.jsx)(t, { ...l, projectId: e });
                              }));
                      },
                  }),
              ],
          });
}

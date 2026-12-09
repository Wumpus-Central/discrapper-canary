i.d(t, { A: () => j });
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
    p = i(792996);
function j(e) {
    let t,
        {
            applicationId: j,
            remixProject: k,
            editProject: x,
            guildId: h,
            linkRemix: v,
            isLoading: y = !1,
            onClose: f,
        } = e,
        {
            ownerProject: b,
            copyProject: m,
            copyTicket: w,
        } = ((t = (0, o.A)(k)),
        null != v
            ? { ownerProject: null, copyProject: v.project, copyTicket: v.ticket ?? void 0 }
            : { ownerProject: x, copyProject: t ? k : null, copyTicket: void 0 });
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
                          var e;
                          (f(),
                              (e = b.id),
                              (0, d.mM)(async () => {
                                  let { default: t } = await Promise.all([
                                      i.e(398384),
                                      i.e(589302),
                                      i.e(545666),
                                      i.e(476662),
                                      i.e(447505),
                                      i.e(188259),
                                      i.e(253044),
                                      i.e(311913),
                                      i.e(799075),
                                      i.e(137881),
                                      i.e(474172),
                                      i.e(363269),
                                      i.e(508702),
                                      i.e(188941),
                                      i.e(44561),
                                      i.e(490028),
                                      i.e(990189),
                                      i.e(314243),
                                      i.e(463095),
                                      i.e(55348),
                                      i.e(489218),
                                      i.e(967288),
                                      i.e(912875),
                                      i.e(155326),
                                      i.e(167867),
                                      i.e(921799),
                                      i.e(594617),
                                  ]).then(i.bind(i, 351392));
                                  return (i) => (0, n.jsx)(t, { ...i, projectId: e });
                              }));
                      },
                  }),
              ],
          });
}

n.d(t, { A: () => m });
var l = n(477900);
n(582128);
var i = n(825484),
    r = n(821609),
    a = n(624479),
    s = n(152367),
    c = n(459931),
    o = n(32639),
    d = n(95264),
    u = n(192308),
    p = n(533835),
    x = n(258576),
    j = n(792996);
function m(e) {
    let t,
        {
            applicationId: m,
            remixProject: h,
            editProject: v,
            guildId: f,
            linkRemix: k,
            isLoading: y = !1,
            onClose: g,
        } = e,
        {
            ownerProject: A,
            copyProject: C,
            copyTicket: b,
        } = ((t = (0, p.A)(h)),
        null != k
            ? { ownerProject: null, copyProject: k.project, copyTicket: k.ticket ?? void 0 }
            : { ownerProject: v, copyProject: t ? h : null, copyTicket: void 0 });
    return y || null == A
        ? (0, l.jsxs)(i.e, {
              size: "sm",
              fullWidth: !0,
              children: [
                  y || null != C
                      ? (0, l.jsx)(r.$, {
                            variant: "primary",
                            icon: a.CopyIcon,
                            text: j.intl.string(x.default.XWgAfc),
                            disabled: y,
                            onClick: () => {
                                null != C && (g(), (0, d.A)(C, f, b));
                            },
                        })
                      : null,
                  (0, l.jsx)(r.$, {
                      variant: "secondary",
                      icon: s.MagicWandIcon,
                      text: j.intl.string(x.default.ORN9V2),
                      disabled: y,
                      onClick: () => {
                          (g(), (0, c.A)(f));
                      },
                  }),
              ],
          })
        : (0, l.jsxs)(i.e, {
              size: "sm",
              fullWidth: !0,
              children: [
                  (0, l.jsx)(r.$, {
                      variant: "primary",
                      text: j.intl.string(j.t.bt75uw),
                      onClick: () => {
                          (g(), (0, o.A)(A, m));
                      },
                  }),
                  (0, l.jsx)(r.$, {
                      variant: "secondary",
                      text: j.intl.string(j.t.RDE0Sc),
                      onClick: () => {
                          var e;
                          (g(),
                              (e = A.id),
                              (0, u.mM)(async () => {
                                  let { default: t } = await Promise.all([
                                      n.e(251400),
                                      n.e(730931),
                                      n.e(545666),
                                      n.e(476662),
                                      n.e(447505),
                                      n.e(188259),
                                      n.e(253044),
                                      n.e(311913),
                                      n.e(799075),
                                      n.e(369167),
                                      n.e(474172),
                                      n.e(363269),
                                      n.e(508702),
                                      n.e(990189),
                                      n.e(44561),
                                      n.e(490028),
                                      n.e(314243),
                                      n.e(463095),
                                      n.e(55348),
                                      n.e(489218),
                                      n.e(967288),
                                      n.e(912875),
                                      n.e(837687),
                                      n.e(159957),
                                      n.e(155326),
                                      n.e(876773),
                                      n.e(594617),
                                  ]).then(n.bind(n, 351392));
                                  return (n) => (0, l.jsx)(t, { ...n, projectId: e });
                              }));
                      },
                  }),
              ],
          });
}

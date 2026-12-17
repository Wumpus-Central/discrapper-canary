var i,
    l = n(477900),
    a = n(582128),
    r = n(855986),
    o = n(862482),
    s = n(305866),
    c = n(534514),
    d = n(834730),
    u = n(43990),
    m = n(778858),
    p = n(915089),
    g = n(403362),
    A = n(857071),
    I = n(652215),
    h = n(146587),
    f = n(521790),
    y = (((i = {})[(i.CHAT = 0)] = "CHAT"), (i[(i.REACTIONS = 1)] = "REACTIONS"), i);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { type: t, guild: i, closePopout: y, ctaRef: x } = e,
                v = (0, p.GV)(),
                [E, C] = a.useState(!1),
                T = (0, r.bG)([A.A], () => A.A.isLurking(i.id), [i.id]);
            a.useEffect(() => {
                E && !T && y();
            }, [E, T, y]);
            let N = null,
                j = h.intl.string(h.t.d7b1p6);
            switch (t) {
                case 0:
                    N = h.intl.string(h.t.Xiwf1Q);
                    break;
                case 1:
                    N = h.intl.string(h.t.GXvlU9);
                    break;
                default:
                    return (0, g.xb)(t);
            }
            return null == N
                ? null
                : (0, l.jsxs)(s.l, {
                      className: f.kL,
                      "aria-labelledby": v,
                      children: [
                          (0, l.jsx)("img", { alt: "", className: f.Sl, src: n(303528) }),
                          (0, l.jsxs)("div", {
                              className: f.Qs,
                              children: [
                                  (0, l.jsx)(c.D, { variant: "heading-sm/semibold", id: v, children: N }),
                                  (0, l.jsx)(d.E, { color: "text-default", variant: "body-sm/normal", children: j }),
                                  (0, l.jsxs)("div", {
                                      className: f.UD,
                                      children: [
                                          (0, l.jsx)(u.$, {
                                              variant: "primary",
                                              text: h.intl.string(h.t["9VLmlZ"]),
                                              buttonRef: x,
                                              onClick: async function () {
                                                  C(!0);
                                                  try {
                                                      (await m.A.joinGuild(i.id, { source: I.Q4z.CHAT_INPUT_BLOCKER }),
                                                          y());
                                                  } catch {
                                                      C(!1);
                                                  }
                                              },
                                              loading: E,
                                          }),
                                          (0, l.jsx)(o.$n, {
                                              onClick: y,
                                              look: o.$n.Looks.BLANK,
                                              className: f.ZT,
                                              children: h.intl.string(h.t["2m+Sqk"]),
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                      ],
                  });
        },
        w: y,
    },
);

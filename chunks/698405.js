var i,
    o = n(477900),
    l = n(582128),
    r = n(855986),
    a = n(862482),
    s = n(305866),
    c = n(534514),
    u = n(834730),
    d = n(43990),
    m = n(778858),
    g = n(915089),
    f = n(403362),
    p = n(857071),
    h = n(652215),
    j = n(792996),
    x = n(521790),
    N = (((i = {})[(i.CHAT = 0)] = "CHAT"), (i[(i.REACTIONS = 1)] = "REACTIONS"), i);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { type: t, guild: i, closePopout: N, ctaRef: A } = e,
                T = (0, g.GV)(),
                [I, C] = l.useState(!1),
                E = (0, r.bG)([p.A], () => p.A.isLurking(i.id), [i.id]);
            l.useEffect(() => {
                I && !E && N();
            }, [I, E, N]);
            let v = null,
                b = j.intl.string(j.t.d7b1p6);
            switch (t) {
                case 0:
                    v = j.intl.string(j.t.Xiwf1Q);
                    break;
                case 1:
                    v = j.intl.string(j.t.GXvlU9);
                    break;
                default:
                    return (0, f.xb)(t);
            }
            return null == v
                ? null
                : (0, o.jsxs)(s.l, {
                      className: x.kL,
                      "aria-labelledby": T,
                      children: [
                          (0, o.jsx)("img", { alt: "", className: x.Sl, src: n(303528) }),
                          (0, o.jsxs)("div", {
                              className: x.Qs,
                              children: [
                                  (0, o.jsx)(c.D, { variant: "heading-sm/semibold", id: T, children: v }),
                                  (0, o.jsx)(u.E, { color: "text-default", variant: "body-sm/normal", children: b }),
                                  (0, o.jsxs)("div", {
                                      className: x.UD,
                                      children: [
                                          (0, o.jsx)(d.$, {
                                              variant: "primary",
                                              text: j.intl.string(j.t["9VLmlZ"]),
                                              buttonRef: A,
                                              onClick: async function () {
                                                  C(!0);
                                                  try {
                                                      (await m.A.joinGuild(i.id, { source: h.Q4z.CHAT_INPUT_BLOCKER }),
                                                          N());
                                                  } catch {
                                                      C(!1);
                                                  }
                                              },
                                              loading: I,
                                          }),
                                          (0, o.jsx)(a.$n, {
                                              onClick: N,
                                              look: a.$n.Looks.BLANK,
                                              className: x.ZT,
                                              children: j.intl.string(j.t["2m+Sqk"]),
                                          }),
                                      ],
                                  }),
                              ],
                          }),
                      ],
                  });
        },
        w: N,
    },
);

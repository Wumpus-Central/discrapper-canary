var n = l(477900);
l(582128);
var e = l(613412),
    a = l(855986),
    u = l(404938),
    r = l(345942),
    s = l(71393),
    d = l(674725),
    o = l(575359),
    p = l(673383),
    c = l(291848),
    f = l(792996);
l.d(
    i,
    {},
    {
        default: function (t) {
            let i,
                l,
                { code: C, reason: g, impressionStep: k, transitionState: A, onClose: h } = t,
                m = (0, d.A)(C),
                y = m?.guildId,
                b = (0, a.bG)([s.A], () => null != y && null != s.A.getGuild(y));
            if (((0, o.A)({ invite: m, step: k, type: e.ImpressionTypes.MODAL }), null == m)) return null;
            let { title: S, subtitle: T } =
                ((i = m.displayNoun ?? "other"),
                (l = g === p.ru.NO_CHARACTERS ? c.default.lXyJMS : c.default["IIR/NZ"]),
                {
                    title: f.intl.formatToPlainString(c.default.DinVUQ, { displayNoun: i }),
                    subtitle: f.intl.formatToPlainString(l, { displayNoun: i, guildName: m.linkedGuild.name }),
                });
            return (0, n.jsx)(u.a, {
                transitionState: A,
                onClose: h,
                title: S,
                subtitle: T,
                actions: [
                    b
                        ? {
                              text: f.intl.string(c.default.H1wMHV),
                              variant: "primary",
                              onClick: function () {
                                  null != y && (h(), (0, r.u)(y));
                              },
                          }
                        : { text: f.intl.string(f.t.cpT0Cq), variant: "secondary", onClick: h },
                ],
            });
        },
    },
);

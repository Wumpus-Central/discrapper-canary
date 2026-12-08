var n = l(477900);
l(582128);
var a = l(613412),
    e = l(855986),
    u = l(404938),
    r = l(112614),
    s = l(345942),
    d = l(71393),
    o = l(674725),
    p = l(575359),
    c = l(673383),
    f = l(291848),
    A = l(792996);
l.d(
    i,
    {},
    {
        default: function (t) {
            var i;
            let l,
                { code: C, reason: g, impressionStep: k, transitionState: m, onClose: y } = t,
                b = (0, o.A)(C),
                h = (0, r.A)(b?.application.id),
                v = b?.guildId,
                S = (0, e.bG)([d.A], () => null != v && null != d.A.getGuild(v));
            if (((0, p.A)({ invite: b, step: k, type: a.ImpressionTypes.MODAL }), null == b)) return null;
            let { title: T, subtitle: I } =
                ((i = h.displayNoun),
                (l = g === c.ru.NO_CHARACTERS ? f.default.lXyJMS : f.default["IIR/NZ"]),
                {
                    title: A.intl.formatToPlainString(f.default.DinVUQ, { displayNoun: i }),
                    subtitle: A.intl.formatToPlainString(l, { displayNoun: i, guildName: b.linkedGuild.name }),
                });
            return (0, n.jsx)(u.a, {
                transitionState: m,
                onClose: y,
                title: T,
                subtitle: I,
                actions: [
                    S
                        ? {
                              text: A.intl.string(f.default.H1wMHV),
                              variant: "primary",
                              onClick: function () {
                                  null != v && (y(), (0, s.u)(v));
                              },
                          }
                        : { text: A.intl.string(A.t.cpT0Cq), variant: "secondary", onClick: y },
                ],
            });
        },
    },
);

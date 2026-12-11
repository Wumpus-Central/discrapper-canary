var e = t(477900);
t(582128);
var n = t(855986),
    s = t(597798),
    a = t(323073),
    o = t(597306),
    d = t(378570),
    r = t(129095),
    c = t(576705),
    u = t(977997),
    h = t(939496),
    A = t(993401),
    x = t(652215),
    g = t(996988),
    C = t(146587);
t.d(
    l,
    {},
    {
        Ay: function (i) {
            let { channel: l, onAction: t, onClose: m } = i,
                { themeType: j } = (0, h.E)(),
                p = j === g.d.MODAL_V2,
                v = (0, n.bG)([u.A], () => u.A.isInChannel(l.id));
            return (0, n.bG)([c.A], () => {
                let i = (0, o.r)() && (0, a.UK)(l.id);
                return (l.isPrivate() || c.A.can(x.xBc.CONNECT, l)) && !i;
            })
                ? (0, e.jsx)(A.FD, {
                      text: v
                          ? (function (i) {
                                let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                                return l
                                    ? C.intl.string(C.t["3xjX0U"])
                                    : i.isDM() || i.isGroupDM()
                                      ? C.intl.string(C.t["7hwn2A"])
                                      : i.isGuildStageVoice()
                                        ? C.intl.string(C.t.Acqcot)
                                        : C.intl.string(C.t.BXxdl7);
                            })(l, p)
                          : (function (i) {
                                let l = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                                return l
                                    ? C.intl.string(C.t.VJlc0S)
                                    : i.isDM() || i.isGroupDM()
                                      ? C.intl.string(C.t.ozoE2A)
                                      : i.isGuildStageVoice()
                                        ? C.intl.string(C.t["7vb2cc"])
                                        : C.intl.string(C.t["96ANUN"]);
                            })(l, p),
                      fullWidth: !p,
                      onClick: (i) => {
                          (i.stopPropagation(),
                              t?.({ action: "PRESS_JOIN_CALL_BUTTON" }),
                              l.isGuildStageVoice()
                                  ? (0, r.av)(l)
                                  : (s.default.selectVoiceChannel(l.id), (0, d.iN)(l.id)),
                              m?.());
                      },
                  })
                : null;
        },
    },
);

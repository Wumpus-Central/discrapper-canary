var t = n(477900),
    l = n(855986),
    a = n(983851),
    i = n(646514),
    r = n(834730),
    c = n(607567),
    d = n(930371);
n.d(
    s,
    {},
    {
        A: function (e) {
            let { channel: s } = e,
                n = (0, l.bG)([c.Ay], () => c.Ay.getVoiceStatesForChannel(s).length, [s]);
            return 0 === n
                ? null
                : (0, t.jsxs)("div", {
                      className: d.a,
                      children: [
                          (0, t.jsx)(a.VoiceNormalIcon, { size: "xs", color: i.A.colors.ICON_FEEDBACK_POSITIVE }),
                          (0, t.jsx)(r.E, { variant: "body-sm/medium", color: "text-feedback-positive", children: n }),
                      ],
                  });
        },
    },
);

var i = n(477900);
n(582128);
var r = n(855986),
    a = n(978940),
    s = n(808107),
    l = n(451394),
    o = n(512474),
    d = n(146151),
    c = n(983851),
    u = n(148719),
    _ = n(576705),
    E = n(818348);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channel: t, ...n } = e,
                A = (0, r.bG)([_.A], () => t.isPrivate() || _.A.can(E.xB.CONNECT, t));
            if (t.isDM() || t.isGroupDM()) return (0, i.jsx)(a.PhoneCallIcon, { ...n });
            let f = t.isGuildStageVoice(),
                h = !A || (0, u.A)(t);
            return f && h
                ? (0, i.jsx)(s.StageLockIcon, { ...n })
                : f
                  ? (0, i.jsx)(l.StageIcon, { ...n })
                  : t.isNSFW()
                    ? (0, i.jsx)(o.VoiceWarningIcon, { ...n })
                    : h
                      ? (0, i.jsx)(d.VoiceLockIcon, { ...n })
                      : (0, i.jsx)(c.VoiceNormalIcon, { ...n });
        },
    },
);

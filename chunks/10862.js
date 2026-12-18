var i = n(477900);
n(582128);
var r = n(855986),
    a = n(978940),
    s = n(808107),
    l = n(451394),
    o = n(512474),
    d = n(146151),
    u = n(983851),
    c = n(148719),
    _ = n(576705),
    E = n(818348);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channel: t, ...n } = e,
                f = (0, r.bG)([_.A], () => t.isPrivate() || _.A.can(E.xB.CONNECT, t));
            if (t.isDM() || t.isGroupDM()) return (0, i.jsx)(a.PhoneCallIcon, { ...n });
            let A = t.isGuildStageVoice(),
                h = !f || (0, c.A)(t);
            return A && h
                ? (0, i.jsx)(s.StageLockIcon, { ...n })
                : A
                  ? (0, i.jsx)(l.StageIcon, { ...n })
                  : t.isNSFW()
                    ? (0, i.jsx)(o.VoiceWarningIcon, { ...n })
                    : h
                      ? (0, i.jsx)(d.VoiceLockIcon, { ...n })
                      : (0, i.jsx)(u.VoiceNormalIcon, { ...n });
        },
    },
);

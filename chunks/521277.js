var n,
    i = l(582128),
    a = l(855986),
    r = l(976860),
    u = l(260498),
    s = l(722701),
    o = l(738604),
    d = l(652215);
l.d(
    t,
    {},
    {
        Ay: function (e, t) {
            let r = (n || (n = l.t(i, 2))).useContext(o.bI)?.guildId ?? null,
                d = t.published_revision ?? null,
                { sent: c, canOffer: f } = (0, a.cf)(
                    [s.A, u.Ay],
                    () => {
                        let l = s.A.getPublishStatus(e),
                            n = u.Ay.getProject(e);
                        return {
                            sent:
                                null == d ? null : (l?.patchNotesSent?.find((e) => e.publishedRevision === d) ?? null),
                            canOffer:
                                null != d &&
                                t.update &&
                                d === l?.publishedRevision &&
                                null != r &&
                                null != n &&
                                "guild" === n.install_scope &&
                                (0, u.jf)(n),
                        };
                    },
                    [e, d, t.update, r],
                );
            return null != c
                ? { state: "sent", sent: c }
                : f && null != d && null != r
                  ? { state: "offer", publishedRevision: d, fallbackGuildId: r }
                  : null;
        },
        Y0: function (e) {
            let { guildId: t, channelId: l, messageId: n } = e;
            (0, r.pX)(d.BVt.CHANNEL(t, l, n));
        },
        tA: function (e, t) {
            let { publishedRevision: l, fallbackGuildId: n } = t,
                i = u.Ay.getProject(e),
                a = null == i ? null : (0, o.KL)(i, n);
            return null == i || null == a
                ? null
                : {
                      projectId: e,
                      guildId: a,
                      applicationId: i.application_id,
                      projectName: i.name,
                      publishedRevision: l,
                  };
        },
    },
);

var n,
    i = l(582128),
    r = l(855986),
    a = l(976860),
    s = l(260498),
    u = l(722701),
    o = l(738604),
    d = l(652215);
l.d(
    t,
    {},
    {
        Ay: function (e, t) {
            let a = (n || (n = l.t(i, 2))).useContext(o.bI)?.guildId ?? null,
                d = t.published_revision ?? null,
                { sent: c, canOffer: f } = (0, r.cf)(
                    [u.A, s.Ay],
                    () => {
                        let l = u.A.getPublishStatus(e),
                            n = s.Ay.getProject(e);
                        return {
                            sent:
                                null == d ? null : (l?.patchNotesSent?.find((e) => e.publishedRevision === d) ?? null),
                            canOffer:
                                null != d &&
                                t.update &&
                                d === l?.publishedRevision &&
                                null != a &&
                                null != n &&
                                "guild" === n.install_scope &&
                                (0, s.jf)(n),
                        };
                    },
                    [e, d, t.update, a],
                );
            return null != c
                ? { state: "sent", sent: c }
                : f && null != d && null != a
                  ? { state: "offer", publishedRevision: d, fallbackGuildId: a }
                  : null;
        },
        Y0: function (e) {
            let { guildId: t, channelId: l, messageId: n } = e;
            (0, a.pX)(d.BVt.CHANNEL(t, l, n));
        },
        tA: function (e, t) {
            let { publishedRevision: l, fallbackGuildId: n } = t,
                i = s.Ay.getProject(e),
                r = null == i ? null : (0, o.KL)(i, n);
            return null == i || null == r
                ? null
                : {
                      projectId: e,
                      guildId: r,
                      applicationId: i.application_id,
                      projectName: i.name,
                      publishedRevision: l,
                  };
        },
    },
);

var n,
    a = t(582128),
    i = t(855986),
    r = t(976860),
    s = t(260498),
    u = t(722701),
    o = t(738604),
    d = t(652215);
t.d(
    l,
    {},
    {
        Ay: function (e, l) {
            let r = (n || (n = t.t(a, 2))).useContext(o.bI)?.guildId ?? null,
                d = l.published_revision ?? null,
                { sent: c, canOffer: f } = (0, i.cf)(
                    [u.A, s.Ay],
                    () => {
                        let t = u.A.getPublishStatus(e),
                            n = s.Ay.getProject(e);
                        return {
                            sent:
                                null == d ? null : (t?.patchNotesSent?.find((e) => e.publishedRevision === d) ?? null),
                            canOffer:
                                null != d &&
                                l.update &&
                                d === t?.publishedRevision &&
                                null != r &&
                                null != n &&
                                "guild" === n.install_scope &&
                                (0, s.jf)(n),
                        };
                    },
                    [e, d, l.update, r],
                );
            return null != c
                ? { state: "sent", sent: c }
                : f && null != d && null != r
                  ? { state: "offer", publishedRevision: d, fallbackGuildId: r }
                  : null;
        },
        Y0: function (e) {
            let { guildId: l, channelId: t, messageId: n } = e;
            (0, r.pX)(d.BVt.CHANNEL(l, t, n));
        },
        tA: function (e, l) {
            let { publishedRevision: t, fallbackGuildId: n } = l,
                a = s.Ay.getProject(e),
                i = null == a ? null : (0, o.KL)(a, n);
            return null == a || null == i
                ? null
                : {
                      projectId: e,
                      guildId: i,
                      applicationId: a.application_id,
                      projectName: a.name,
                      publishedRevision: t,
                  };
        },
    },
);

var l,
    r = n(582128),
    i = n(855986),
    a = n(976860),
    u = n(260498),
    s = n(722701),
    o = n(738604),
    c = n(652215);
n.d(
    t,
    {},
    {
        Ay: function (e, t) {
            let a = (l || (l = n.t(r, 2))).useContext(o.bI)?.guildId ?? null,
                c = t.published_revision ?? null,
                { sent: d, canOffer: f } = (0, i.cf)(
                    [s.A, u.Ay],
                    () => {
                        let n = s.A.getPublishStatus(e),
                            l = u.Ay.getProject(e);
                        return {
                            sent:
                                null == c ? null : (n?.patchNotesSent?.find((e) => e.publishedRevision === c) ?? null),
                            canOffer:
                                null != c &&
                                t.update &&
                                c === n?.publishedRevision &&
                                null != a &&
                                null != l &&
                                "guild" === l.install_scope &&
                                (0, u.jf)(l),
                        };
                    },
                    [e, c, t.update, a],
                );
            return null != d
                ? { state: "sent", sent: d }
                : f && null != c && null != a
                  ? { state: "offer", publishedRevision: c, fallbackGuildId: a }
                  : null;
        },
        Y0: function (e) {
            let { guildId: t, channelId: n, messageId: l } = e;
            (0, a.pX)(c.BVt.CHANNEL(t, n, l));
        },
        tA: function (e, t) {
            let { publishedRevision: n, fallbackGuildId: l } = t,
                r = u.Ay.getProject(e),
                i = null == r ? null : (0, o.KL)(r, l);
            return null == r || null == i
                ? null
                : {
                      projectId: e,
                      guildId: i,
                      applicationId: r.application_id,
                      projectName: r.name,
                      publishedRevision: n,
                  };
        },
    },
);

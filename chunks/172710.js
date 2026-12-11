var i = n(723702),
    r = n(210528),
    a = n(981616),
    s = n(272984);
function l(e, t, n) {
    let l;
    ((0, i.xl)() || (l = window.open("", "_blank")),
        (0, a.getSpotifyMetadataFromActivity)(e, t)
            .then((e) => n(e))
            .then((e) => {
                let { resourceType: t, resourceId: n } = e,
                    i = r.A.isProtocolRegistered() ? s.RQ.PLAYER_OPEN(t, n) : s.RQ.WEB_OPEN(t, n);
                null != l ? (l.location.href = i) : window.open(i);
            })
            .catch(() => {
                null != l && l.close();
            }));
}
function o(e, t) {
    let n = r.A.isProtocolRegistered() ? s.RQ.PLAYER_OPEN(e, t) : s.RQ.WEB_OPEN(e, t);
    window.open(n);
}
n.d(
    t,
    {},
    {
        Mp: function (e) {
            let { sync_id: t, metadata: n } = e;
            if (null == t) return;
            let i = (0, s.NJ)(n?.type ?? s.M0.TRACK);
            null != i && o(i, t);
        },
        Pt: function () {
            window.open(s.RQ.PREMIUM_SITE);
        },
        QX: function (e, t) {
            l(e, t, (t) => {
                let { album_id: n } = t;
                return {
                    resourceType: (0, s.NJ)(e.metadata?.type) === s.M0.EPISODE ? s.M0.SHOW : s.M0.ALBUM,
                    resourceId: n,
                };
            });
        },
        VA: o,
        mN: function (e, t, n) {
            l(e, t, (e) => {
                let { artist_ids: t } = e;
                if (null == t) throw Error("no artist ids in metadata");
                let i = t[n];
                if (null == i) throw Error("invalid artist index");
                return { resourceType: s.M0.ARTIST, resourceId: i };
            });
        },
    },
);

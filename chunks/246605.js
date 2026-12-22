var i = n(404598),
    r = n(620632),
    s = n(933681),
    a = n(73153),
    l = n(274184),
    o = n(129230),
    c = n(499785),
    d = n(652215);
n.d(
    t,
    {},
    {
        oX: function (e) {
            let t = l.Ay.getLastSeenTimestamp();
            if (null === t || (null != t && Date.now() - t >= l.bh))
                return (
                    a.h.dispatch({ type: "SURVEY_SEEN", key: e }),
                    c.A.post({
                        url: d.Rsh.USER_SURVEY_SEEN(e),
                        trackedActionData: {
                            event: i.NetworkActionNames.USER_SURVEY_SEEN,
                            properties: (t) => (0, s.e0)({ key: e }),
                        },
                        rejectWithError: (0, r.fT)(),
                    })
                );
        },
        pX: function (e, t) {
            (a.h.dispatch({ type: "SURVEY_HIDE", key: e }),
                t
                    ? o.default.track(d.HAw.APP_NOTICE_CLOSED, {
                          notice_type: d.kqX.SURVEY,
                          survey_id: e,
                          dismissed: t,
                      })
                    : o.default.track(d.HAw.APP_NOTICE_PRIMARY_CTA_OPENED, { notice_type: d.kqX.SURVEY }));
        },
        xr: function (e, t) {
            a.h.dispatch({ type: "SURVEY_OVERRIDE", id: e, isActionTriggered: t });
        },
    },
);

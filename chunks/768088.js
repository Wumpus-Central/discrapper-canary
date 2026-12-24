var r = n(477900);
n(582128);
var i = n(205693),
    l = n(37965),
    a = n(487329),
    o = n(338771),
    s = n(975571),
    u = n(200749),
    c = n(652215),
    d = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { stream: t, width: n, avError: h, avErrorContext: m, selected: f = !1, noArt: p = !1 } = e,
                g = (function (e) {
                    switch (e?.type) {
                        case a.iy.SCREENSHARE_OS_ERROR:
                            return d.intl.format(d.t.e9LMuh, { errorMessage: e.errorMessage });
                        case a.iy.STREAM_FAILED_TO_START:
                        default:
                            return d.intl.string(d.t.rSlOep);
                    }
                })(m),
                A = (0, a.B1)(h ?? a.iy.STREAM_FAILED_TO_START)?.errorCode;
            return (0, r.jsx)(u.A, {
                header: g,
                size: (0, u.J)(n),
                noArt: p,
                selected: f,
                description: d.intl.format(d.t.sXsgsP, { helpUrl: s.A.getArticleURL(c.MVz.STREAM_FAILED) }),
                errorCodeMessage: d.intl.formatToPlainString(d.t.ejOT95, { errorCode: A }),
                onCTAClick: () => {
                    ((0, l.W)(i.x.STREAM, t.ownerId), (0, o.A)(t));
                },
                callToAction: d.intl.string(d.t["4EGMWL"]),
            });
        },
    },
);

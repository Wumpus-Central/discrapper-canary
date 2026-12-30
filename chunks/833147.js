var t = e(477900);
e(582128);
var n = e(536246),
    o = e(358415),
    u = e(355361);
e.d(
    r,
    {},
    {
        A: function (a) {
            let {
                application: r,
                queryParams: e,
                url: s,
                contextSource: c,
                onIframeMount: i,
                onIframeUnmount: l,
                onGuestReload: p,
                transparent: d = !1,
            } = a;
            return (0, t.jsx)(o.oI, {
                allowPopups: (0, n.b)(r),
                referrerPolicy: "origin",
                url: s,
                onIframeMount: i,
                onIframeUnmount: l,
                onGuestReload: p,
                contextSource: c,
                queryParams: e,
                className: u.p,
                style: d ? o.cT : void 0,
                transparentWhileLoading: d,
                shouldRefocus: !1,
            });
        },
    },
);

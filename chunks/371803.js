n(938796);
var i = n(665260),
    l = n(803805),
    s = n(373570),
    r = n(731068),
    a = n(343552),
    o = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { url: t, proxyUrl: n, width: o, height: d, flags: c } = e,
                u = (0, i.Lt)(c, r.e5.IS_ANIMATED);
            return null != o && null != d && (0, s.yt)(n, u)
                ? { width: o, height: d, src: (0, a.qw)(n, u), url: t, format: l.TL.IMAGE }
                : null;
        },
        H: function (e, t, n) {
            if (null == t) return null;
            let i = e.find(
                (e) =>
                    e.type === o.Auw.GIFV &&
                    ((null != n && e.url === n) ||
                        [e.image, e.video, e.thumbnail].some((e) => null != e && (e.url === t || e.proxyURL === t))),
            );
            return null == i ? null : (0, a.oi)(i.url, i.image, i.video, i.thumbnail, i.provider?.name);
        },
    },
);

var l = n(332714),
    i = n(534573),
    r = n(403362),
    a = n(998218),
    s = n(835517);
(n(652215),
    n.d(
        t,
        {},
        {
            s: function (e, t, n, o, u) {
                if (null == e) return;
                let c = a.A.toURLSafe(e),
                    d =
                        null != window.GLOBAL_ENV.MEDIA_PROXY_ENDPOINT
                            ? a.A.toURLSafe(window.GLOBAL_ENV.MEDIA_PROXY_ENDPOINT, window.location.href)
                            : null;
                if (
                    null != c &&
                    ((null != d &&
                        (c.host === d.host ||
                            ((0, r.iT)() && (0, l.M)(c.hostname) && (0, l.M)(d.hostname) && c.port === d.port))) ||
                        (0, i.v4)(c))
                ) {
                    if (null == n || null == o || n <= 0 || o <= 0) return;
                    let e = t.width ?? 0,
                        l = t.height ?? 0,
                        i = (0, s.A)(),
                        r = e > 0 && l > 0,
                        a = r ? e : n,
                        d = r ? l : o,
                        m = Math.min(Math.min(n / a, o / d, 1) * i, 4096 / a, 4096 / d);
                    return (
                        c.searchParams.set("width", String(Math.max(1, Math.round(a * m)))),
                        c.searchParams.set("height", String(Math.max(1, Math.round(d * m)))),
                        c.searchParams.set("keep_aspect_ratio", "true"),
                        null != u && c.searchParams.set("format", u),
                        c.toString()
                    );
                }
                return e;
            },
        },
    ));

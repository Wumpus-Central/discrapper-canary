var i = n(620632),
    r = n(332714),
    a = n(534573),
    s = n(927813),
    l = n(998218),
    o = n(256964),
    d = n(652215);
let u = +s.A.Millis.HOUR,
    c = [window.GLOBAL_ENV.CDN_HOST, window.GLOBAL_ENV.MEDIA_PROXY_ENDPOINT?.substring(2)]
        .map(r.K)
        .filter((e) => null != e && "" !== e);
function _(e) {
    return (
        c.some((t) =>
            (function (e, t) {
                if (e === t || e.endsWith(`.${t}`)) return !0;
                let n = t.indexOf("."),
                    i = e.indexOf(".");
                if (-1 === n || -1 === i || e.substring(i + 1) !== t.substring(n + 1)) return !1;
                let r = e.substring(0, i),
                    a = `${t.substring(0, n)}-`;
                return r.startsWith(a) && r.length > a.length;
            })(e.hostname, t),
        ) || !1
    );
}
function E(e) {
    let t = Array.from(o.p).some((t) => e.pathname.startsWith(t));
    return _(e) && t;
}
function f(e) {
    let t = parseInt(e.searchParams.get("ex") ?? "", 16);
    return isNaN(t) ? void 0 : t * s.A.Millis.SECOND;
}
function A(e) {
    let t = f(e);
    return null == t || t <= Date.now() + u;
}
function h(e) {
    let t = l.A.toURLSafe(e.url);
    return null != t && A(t);
}
function I(e) {
    if (null == e) return !1;
    let t = l.A.toURLSafe(e.url);
    return (
        null != t && !!(!(!_(t) || t.pathname.startsWith("/external/")) && (t.searchParams.has("ex") || E(t))) && A(t)
    );
}
function p(e) {
    return I(e.image) || e.images?.some(I) || I(e.video);
}
n.d(
    t,
    {},
    {
        $r: function (e) {
            return e.attachments.some(h) || e.embeds.some(p);
        },
        AN: async function (e) {
            let t = l.A.toURLSafe(e);
            return null != t && A(t)
                ? ((await (async function (e) {
                      return (
                          await i.Bo.post({
                              url: d.Rsh.ATTACHMENTS_REFRESH_URLS,
                              body: { attachment_urls: [e] },
                              rejectWithError: (0, i.fT)(),
                          })
                      ).body.refreshed_urls[0].refreshed;
                  })(e)) ?? e)
                : e;
        },
        BX: function (e) {
            return (0, a.v4)(e);
        },
        Dy: f,
        i: E,
        w6: function (e) {
            let t = l.A.toURLSafe(e);
            if (null == t) return e;
            for (let e of ["ex", "is", "hm"]) t.searchParams.delete(e);
            return t;
        },
    },
);

var i = n(620632),
    r = n(618651);
n.d(
    t,
    {},
    {
        L: function (e, t) {
            if ("function" != typeof fetch || new Blob([t]).size > 57344) return !1;
            let { default: a } = n(46653),
                { default: s } = n(129230),
                l = { "Content-Type": "application/json" },
                o = a.getToken();
            (null != o && "" !== o && (l.Authorization = o), (0, r.D)());
            let d = s.getSuperPropertiesBase64();
            null != d && (l["X-Super-Properties"] = d);
            let u = a.getFingerprint();
            null != u && "" !== u && (l["X-Fingerprint"] = u);
            let c = a.getInstallationForTracking();
            null != c && "" !== c && (l["X-Installation-ID"] = c);
            try {
                return (
                    fetch((0, i.TP)() + e, { method: "POST", keepalive: !0, headers: l, body: t }).catch(() => {}), !0
                );
            } catch {
                return !1;
            }
        },
    },
);

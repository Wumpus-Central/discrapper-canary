var i = n(492366),
    r = n(125233),
    a = n(395422);
n(235627);
var s = n(146587);
n.d(
    t,
    { XG: () => 120, gB: () => i.g },
    {
        Ay: function (e) {
            let { discordTag: t, note: n, location: l, errorUxConfig: o = i.g.SHOW_ALWAYS } = e;
            !(t = t.trim()).includes("#") && t.startsWith("@") && (t = t.substring(1));
            let d = (0, a.Ty)(t);
            if (null != d) return Promise.reject(d);
            if (null != n) {
                if (n.length > 120) return Promise.reject(s.intl.string(s.t.ckHwck));
                n = n.replace(/\n/g, " ").trim();
            }
            return i.A.sendRequest({
                discordTag: t,
                context: { location: l },
                note: "" !== n ? n : void 0,
                errorUxConfig: o,
            }).then(
                () => s.intl.format(s.t.Rtl1Ep, { discordTag: t }),
                (e) =>
                    Promise.reject(
                        e?.body?.note != null ? s.intl.string(s.t.ckHwck) : ((0, r.A)(e) ?? (0, a.vU)(e.body?.code, t)),
                    ),
            );
        },
    },
);

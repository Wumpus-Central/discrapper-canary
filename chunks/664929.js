var l = n(392054),
    i = n(213404),
    r = n(834968);
(n(73510),
    n.d(
        t,
        {},
        {
            Rg: function (e) {
                return e.type === l.Hf.BUILT_IN ? r.A : i.A;
            },
            Yn: function (e, t) {
                let n = t,
                    l = !1,
                    i = t.indexOf(":");
                if (i >= 0) {
                    let e = t.lastIndexOf(" ", i);
                    e >= 0 ? ((t = t.substring(0, e)), (l = !0)) : (t = t.substring(0, i));
                } else t = t.substring(0, t.length);
                let r = t.split(" ", 4);
                return (
                    r.length > 3 && ((l = !0), r.pop()),
                    (t = r.join(" ")),
                    (n.length > t.length || t.endsWith(" ")) && ((l = !0), (t = t.trimEnd())),
                    { text: t, parts: r, hasSpaceTerminator: l }
                );
            },
            a8: function (e) {
                return `${e / 16}rem`;
            },
        },
    ));

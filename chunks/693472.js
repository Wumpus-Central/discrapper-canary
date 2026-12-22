i(951178);
var n = i(215380),
    a = i(146587);
let r = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/,
    l = /^vibe-conjuring-[1-9][0-9]{0,19}$/,
    s = /^([a-z][a-z0-9+.-]*):\/\//i,
    o = /^([a-z0-9-]+)\.vibeyard\.tools$/,
    u = /^(?:\/[A-Za-z0-9_~-][A-Za-z0-9._~-]*)*\/?$/;
i.d(
    t,
    {},
    {
        BX: 343,
        ee: function (e) {
            var t;
            let i,
                n = e.trim(),
                a = s.exec(n);
            if (null != a && "https" !== a[1].toLowerCase()) return { ok: !1, reason: "invalid_url" };
            let c = null != a ? n.slice(a[0].length) : n,
                p = c.search(/[/?#]/),
                d = (-1 === p ? c : c.slice(0, p)).toLowerCase(),
                h = -1 === p ? "/" : c.slice(p),
                _ = d;
            if (null != a || d.includes(".")) {
                let e = o.exec(d);
                if (null == e) return { ok: !1, reason: "invalid_url" };
                _ = e[1];
            }
            return r.test(_)
                ? l.test(_)
                    ? { ok: !1, reason: "conjuring_app" }
                    : h.length > 256 || !u.test(h)
                      ? { ok: !1, reason: "invalid_path" }
                      : {
                            ok: !0,
                            app: _,
                            path: h,
                            normalizedInput: n,
                            suggestedProjectName:
                                (i = ((t = _).startsWith("vibe-") && t.length - 5 >= 2 ? t.slice(5) : t)
                                    .split("-")
                                    .filter((e) => "" !== e)
                                    .map((e) => e[0].toUpperCase() + e.slice(1))
                                    .join(" ")
                                    .trim()).length >= 2
                                    ? i.slice(0, 128)
                                    : t.slice(0, 128),
                        }
                : { ok: !1, reason: "invalid_app_name" };
        },
        ke: function (e) {
            switch (e) {
                case "invalid_url":
                    return a.intl.string(n.default["8ANI4O"]);
                case "invalid_app_name":
                    return a.intl.string(n.default.bEbFoO);
                case "conjuring_app":
                    return a.intl.string(n.default["+QrtrK"]);
                case "invalid_path":
                    return a.intl.string(n.default["74yo/H"]);
            }
        },
    },
);

(n(323874), n(14289), n(35956));
var i = n(582128),
    r = n(975807),
    a = n(853022),
    s = n(292702);
let l = "steam",
    o = /^\/app\/(\d+)(?:\/)?/,
    d = /^\/games\/store\/title\/([^/]+)/;
n.d(
    t,
    {},
    {
        A: function (e) {
            let [t, n] = i.useState(!1);
            return i.useCallback(
                async (i) => {
                    let c;
                    if (null == i) return;
                    try {
                        c = new URL(i);
                    } catch {
                        return;
                    }
                    let u = await (async function (e) {
                        if ("store.steampowered.com" === e.hostname && (await s.A.isProtocolRegistered(l))) {
                            let t = e.pathname.match(o)?.[1];
                            if (null != t) return `${l}://store/${t}`;
                        }
                        if (e.hostname === a.bH && (await s.A.isProtocolRegistered("msxbox"))) {
                            let t = e.pathname.match(d)?.[1];
                            if (null != t) return (0, a.b9)(decodeURIComponent(t));
                        }
                        return null;
                    })(c);
                    if (
                        (null != u && t && (u = null),
                        c.searchParams.set("utm_source", "discord"),
                        (i = c.toString()),
                        null != e)
                    )
                        e(i);
                    else if (null != u) {
                        var _;
                        let e;
                        ((_ = u),
                            (e = setTimeout(() => n(!0), 5e3)),
                            window.addEventListener("blur", () => clearTimeout(e), { once: !0 }),
                            (0, r.A)(_));
                    } else (0, r.A)(i);
                },
                [e, t],
            );
        },
    },
);

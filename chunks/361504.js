(n(323874),
    n(14289),
    n(35956),
    n.d(
        t,
        {},
        {
            b: function () {
                {
                    let e = window.location?.origin;
                    if ("http://localhost:3333" !== e && "http://127.0.0.1:3333" !== e) return !1;
                }
                let e = (function () {
                    let e = window.GLOBAL_ENV.API_ENDPOINT ?? "",
                        t = e.startsWith("//") ? `http:${e}` : e;
                    try {
                        return new URL(t).hostname;
                    } catch {
                        return null;
                    }
                })();
                return "localhost" === e || "127.0.0.1" === e;
            },
            d: function () {
                return null;
            },
        },
    ));

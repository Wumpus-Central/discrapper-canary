(r(508300), r(393431), r(532706), r(42231), r(232424), r(949626), r(767709), r(65162));
var n = r(281445);
let o = /^[0-9]+$/,
    a = new Set(Object.values(n.X));
function i(e) {
    return null == e || "string" == typeof e;
}
r.d(
    t,
    {},
    {
        GF: function (e) {
            try {
                var t, r;
                let n = e.replace(/-/g, "+").replace(/_/g, "/"),
                    c = n.padEnd(4 * Math.ceil(n.length / 4), "="),
                    l = atob(c),
                    p = Uint8Array.from(l, (e) => e.charCodeAt(0)),
                    s = new TextDecoder().decode(p),
                    u = JSON.parse(s);
                if (
                    !(
                        "string" == typeof u.name &&
                        "string" == typeof u.game_id &&
                        i(u.plan_name) &&
                        i(u.region_name) &&
                        i(u.ip) &&
                        i(u.port) &&
                        (null == (t = u.sku_id) || "" === t || ("string" == typeof t && o.test(t))) &&
                        (null == (r = u.provider) || ("string" == typeof r && a.has(r)))
                    )
                )
                    return null;
                return u;
            } catch {
                return null;
            }
        },
        gG: function (e) {
            return `${location.protocol}//${location.host}/game-servers/share/${(function (e) {
                let t = JSON.stringify(e),
                    r = new TextEncoder().encode(t),
                    n = "";
                for (let e of r) n += String.fromCharCode(e);
                return btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
            })(e)}`;
        },
    },
);

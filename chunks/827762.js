((t.byteLength = function (e) {
    var t = l(e),
        r = t[0],
        n = t[1];
    return ((r + n) * 3) / 4 - n;
}),
    (t.toByteArray = function (e) {
        var t,
            r,
            a = l(e),
            o = a[0],
            s = a[1],
            u = new i(((o + s) * 3) / 4 - s),
            c = 0,
            d = s > 0 ? o - 4 : o;
        for (r = 0; r < d; r += 4)
            ((t =
                (n[e.charCodeAt(r)] << 18) |
                (n[e.charCodeAt(r + 1)] << 12) |
                (n[e.charCodeAt(r + 2)] << 6) |
                n[e.charCodeAt(r + 3)]),
                (u[c++] = (t >> 16) & 255),
                (u[c++] = (t >> 8) & 255),
                (u[c++] = 255 & t));
        return (
            2 === s && ((t = (n[e.charCodeAt(r)] << 2) | (n[e.charCodeAt(r + 1)] >> 4)), (u[c++] = 255 & t)),
            1 === s &&
                ((t = (n[e.charCodeAt(r)] << 10) | (n[e.charCodeAt(r + 1)] << 4) | (n[e.charCodeAt(r + 2)] >> 2)),
                (u[c++] = (t >> 8) & 255),
                (u[c++] = 255 & t)),
            u
        );
    }),
    (t.fromByteArray = function (e) {
        for (var t, n = e.length, i = n % 3, a = [], o = 0, s = n - i; o < s; o += 16383)
            a.push(
                (function (e, t, n) {
                    for (var i, a = [], o = t; o < n; o += 3)
                        ((i = ((e[o] << 16) & 0xff0000) + ((e[o + 1] << 8) & 65280) + (255 & e[o + 2])),
                            a.push(r[(i >> 18) & 63] + r[(i >> 12) & 63] + r[(i >> 6) & 63] + r[63 & i]));
                    return a.join("");
                })(e, o, o + 16383 > s ? s : o + 16383),
            );
        return (
            1 === i
                ? a.push(r[(t = e[n - 1]) >> 2] + r[(t << 4) & 63] + "==")
                : 2 === i &&
                  a.push(r[(t = (e[n - 2] << 8) + e[n - 1]) >> 10] + r[(t >> 4) & 63] + r[(t << 2) & 63] + "="),
            a.join("")
        );
    }));
for (
    var r = [],
        n = [],
        i = "u" > typeof Uint8Array ? Uint8Array : Array,
        a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
        o = 0,
        s = a.length;
    o < s;
    ++o
)
    ((r[o] = a[o]), (n[a.charCodeAt(o)] = o));
function l(e) {
    var t = e.length;
    if (t % 4 > 0) throw Error("Invalid string. Length must be a multiple of 4");
    var r = e.indexOf("=");
    -1 === r && (r = t);
    var n = r === t ? 0 : 4 - (r % 4);
    return [r, n];
}
((n[45] = 62), (n[95] = 63));

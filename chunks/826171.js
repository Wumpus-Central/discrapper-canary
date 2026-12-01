var n, i, a, o, s, l;
function u(e) {
    let t = !1,
        r = [];
    for (let n = 0; n < e.length; n++) {
        let i = e.charAt(n);
        "_" == i
            ? (t = !0)
            : /\d/.test(i)
              ? (r.push(i), (t = !0))
              : t
                ? (r.push(i.toUpperCase()), (t = !1))
                : 0 == n
                  ? r.push(i.toLowerCase())
                  : r.push(i);
    }
    return r.join("");
}
function c(e) {
    var t, r, n, i;
    return (
        (e.localName = null != (t = e.localName) ? t : u(e.name)),
        (e.jsonName = null != (r = e.jsonName) ? r : u(e.name)),
        (e.repeat = null != (n = e.repeat) ? n : a.NO),
        (e.opt = null != (i = e.opt) ? i : !e.repeat && !e.oneof && "message" == e.kind),
        e
    );
}
(r.d(t, { rO: () => i, sA: () => a, LN: () => n, mS: () => c }),
    ((o = n || (n = {}))[(o.DOUBLE = 1)] = "DOUBLE"),
    (o[(o.FLOAT = 2)] = "FLOAT"),
    (o[(o.INT64 = 3)] = "INT64"),
    (o[(o.UINT64 = 4)] = "UINT64"),
    (o[(o.INT32 = 5)] = "INT32"),
    (o[(o.FIXED64 = 6)] = "FIXED64"),
    (o[(o.FIXED32 = 7)] = "FIXED32"),
    (o[(o.BOOL = 8)] = "BOOL"),
    (o[(o.STRING = 9)] = "STRING"),
    (o[(o.BYTES = 12)] = "BYTES"),
    (o[(o.UINT32 = 13)] = "UINT32"),
    (o[(o.SFIXED32 = 15)] = "SFIXED32"),
    (o[(o.SFIXED64 = 16)] = "SFIXED64"),
    (o[(o.SINT32 = 17)] = "SINT32"),
    (o[(o.SINT64 = 18)] = "SINT64"),
    ((s = i || (i = {}))[(s.BIGINT = 0)] = "BIGINT"),
    (s[(s.STRING = 1)] = "STRING"),
    (s[(s.NUMBER = 2)] = "NUMBER"),
    ((l = a || (a = {}))[(l.NO = 0)] = "NO"),
    (l[(l.PACKED = 1)] = "PACKED"),
    (l[(l.UNPACKED = 2)] = "UNPACKED"));

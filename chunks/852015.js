var n, i, a, o;
let s;
(((a = n || (n = {})).symbol = Symbol.for("protobuf-ts/unknown")),
    (a.onRead = (e, t, r, n, i) => {
        (s(t) ? t[a.symbol] : (t[a.symbol] = [])).push({ no: r, wireType: n, data: i });
    }),
    (a.onWrite = (e, t, r) => {
        for (let { no: e, wireType: n, data: i } of a.list(t)) r.tag(e, n).raw(i);
    }),
    (a.list = (e, t) => {
        if (s(e)) {
            let r = e[a.symbol];
            return t ? r.filter((e) => e.no == t) : r;
        }
        return [];
    }),
    (a.last = (e, t) => a.list(e, t).slice(-1)[0]),
    (s = (e) => e && Array.isArray(e[a.symbol])),
    ((o = i || (i = {}))[(o.Varint = 0)] = "Varint"),
    (o[(o.Bit64 = 1)] = "Bit64"),
    (o[(o.LengthDelimited = 2)] = "LengthDelimited"),
    (o[(o.StartGroup = 3)] = "StartGroup"),
    (o[(o.EndGroup = 4)] = "EndGroup"),
    (o[(o.Bit32 = 5)] = "Bit32"),
    r.d(t, { O0: () => i, f$: () => n }));

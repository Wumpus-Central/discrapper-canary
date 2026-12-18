let n;
(r(321073), r(393431), r(532706), r(42231), r(232424), r(949626), r(767709), r(65162));
var a = r(235412);
r.d(
    t,
    {},
    {
        BT: function (e) {
            n = e;
        },
        I: async function (e) {
            if (null == n) throw Error("Cap sync hashing is unavailable on this platform.");
            let { strToU8: t } = await Promise.resolve().then(r.bind(r, 687813));
            return n.hash(t(e));
        },
        Qv: async function (e) {
            let t;
            if (e.byteLength > a.Cu) throw Error("Cap sync attachment is too large.");
            if (e.byteLength < 18 || 31 !== e[0] || 139 !== e[1] || 8 !== e[2])
                throw Error("Invalid Cap sync gzip attachment.");
            let { Gunzip: i, strFromU8: s } = await Promise.resolve().then(r.bind(r, 687813));
            if (n?.decompress != null) t = await n.decompress(e);
            else {
                let r = [],
                    n = 0,
                    s = new i((e) => {
                        if ((n += e.byteLength) > a.Cu) throw Error("Cap sync attachment is too large.");
                        r.push(e);
                    });
                for (let t = 0; t < e.byteLength; t += 1024) s.push(e.subarray(t, t + 1024), !1);
                (s.push(new Uint8Array(0), !0), (t = new Uint8Array(n)));
                let o = 0;
                for (let e of r) (t.set(e, o), (o += e.byteLength));
            }
            if (t.byteLength > a.Cu) throw Error("Cap sync attachment is too large.");
            return s(t);
        },
        g$: async function (e) {
            let { strToU8: t, gzipSync: i } = await Promise.resolve().then(r.bind(r, 687813)),
                s = t(e);
            if (s.byteLength > a.Cu) throw Error("Cap sync data is too large. Nothing was truncated.");
            let o = n?.compress != null ? await n.compress(s) : i(s, { level: 6, mtime: 0 });
            if (o.byteLength > a.Cu) throw Error("Cap sync attachment is too large.");
            return { bytes: o, rawBytes: s.byteLength, compressedBytes: o.byteLength };
        },
        x7: function (e) {
            if (null == n) throw Error("Cap sync hashing is unavailable on this platform.");
            return n.hash(e);
        },
    },
);

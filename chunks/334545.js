var n = r(827762),
    a = r(687813),
    i = r(389986),
    s = r(235412);
r.d(
    t,
    {},
    {
        X: async function (e) {
            if (123 !== e[0]) return await (0, i.Qv)(e);
            let t = (0, a.strFromU8)(e),
                r = JSON.parse(t);
            if (null != r && "object" == typeof r && !("encoding" in r)) return t;
            if (
                null == r ||
                "object" != typeof r ||
                !("encoding" in r) ||
                "gzip-base64" !== r.encoding ||
                !("data" in r) ||
                "string" != typeof r.data ||
                !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(r.data)
            )
                throw Error("Invalid Cap sync attachment encoding.");
            return await (0, i.Qv)(n.toByteArray(r.data));
        },
        Z: function (e) {
            let t = (0, a.strToU8)(e);
            return t.byteLength > s.Cu
                ? Promise.reject(Error("Cap sync attachment is too large. Local data is unchanged."))
                : Promise.resolve({ bytes: t, rawBytes: t.byteLength, compressedBytes: t.byteLength });
        },
    },
);

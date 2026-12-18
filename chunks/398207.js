(r(323874), r(14289), r(35956));
var n = r(151754),
    a = r.n(n);
function i(e) {
    try {
        let t = JSON.parse(e);
        if (
            Array.isArray(t) &&
            3 === t.length &&
            "string" == typeof t[0] &&
            "string" == typeof t[1] &&
            "number" == typeof t[2]
        )
            return { kind: "attachment", resource: t[0], filename: t[1], size: t[2], serialized: e };
        let r = t.slice(1);
        return { kind: "legacy", content: r, serialized: e };
    } catch (t) {
        return { kind: "invalid", error: t, serialized: e };
    }
}
function s(e) {
    return JSON.stringify([e.messageId, e.rev, e.by, e.hash]);
}
function o(e) {
    switch (e.kind) {
        case "attachment":
            return [e.filename, e.size];
        case "legacy":
            return e.content;
        case "invalid":
            throw e.error;
    }
}
r.d(
    t,
    {},
    {
        $E: s,
        Lb: function (e, t) {
            return s(e) === s(t) && a()(o(e.attachment), o(t.attachment));
        },
        PM: function (e) {
            return i(JSON.stringify([e.id ?? new URL(e.url).pathname, e.filename, e.size]));
        },
        h3: function (e) {
            return { ...e, attachment: i(e.attachment) };
        },
        zq: function (e) {
            return { ...e, attachment: e.attachment.serialized };
        },
    },
);

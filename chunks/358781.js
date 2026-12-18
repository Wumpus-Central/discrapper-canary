r(321073);
let s = [
    "content",
    "url",
    "title",
    "description",
    "fields",
    "name",
    "value",
    "text",
    "components",
    "accessory",
    "author",
    "provider",
    "footer",
];
r.d(
    t,
    {},
    {
        L: function (e) {
            let t = [],
                r = new WeakSet();
            function n(e) {
                if ("string" == typeof e) t.push(e);
                else if (null != e && "object" == typeof e && !r.has(e))
                    if ((r.add(e), Array.isArray(e))) e.forEach(n);
                    else for (let t of s) n(e[t]);
            }
            return (n(e.content), n(e.components), n(e.embeds), t);
        },
    },
);

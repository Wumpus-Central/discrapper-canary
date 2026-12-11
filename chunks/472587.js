let i = "cap-capture:v1:ec5fe045-9ae4-4215-bbbc-89c522b513ce",
    r = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
    a = RegExp(`^${i} id=(${r})$`),
    s = RegExp(`^${i} id=${r}\\n\u{1F50D} Capture: ([1-9]\\d*)\\. `, "gm"),
    l = RegExp(`^\\s*${i} `);
n.d(
    t,
    {},
    {
        Az: i,
        bI: a,
        jB: function (e) {
            return `${i} id=${e}`;
        },
        kF: s,
        qQ: function (e) {
            return l.test(e);
        },
    },
);

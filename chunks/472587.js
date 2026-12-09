let i = "cap-capture:v1:ec5fe045-9ae4-4215-bbbc-89c522b513ce",
    l = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
    r = RegExp(`^${i} id=(${l})$`),
    a = RegExp(`^${i} id=${l}\\n\u{1F50D} Capture: ([1-9]\\d*)\\. `, "gm"),
    s = RegExp(`^\\s*${i} `);
n.d(
    t,
    {},
    {
        Az: i,
        bI: r,
        jB: function (e) {
            return `${i} id=${e}`;
        },
        kF: a,
        qQ: function (e) {
            return s.test(e);
        },
    },
);

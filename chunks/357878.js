var i = n(368239),
    r = n(146587);
let l = [
    { value: "confusing", label: () => r.intl.string(i.default.cQb7Tx) },
    { value: "broken", label: () => r.intl.string(i.default["W4X+SP"]) },
    { value: "not_useful", label: () => r.intl.string(i.default["IM+dUv"]) },
    { value: "too_much_change", label: () => r.intl.string(i.default.FAlAEW) },
    { value: "other", label: () => r.intl.string(i.default.lrmdGY) },
];
n.d(
    t,
    {},
    {
        bm: ["1", "2", "3", "4", "5"],
        j2: {
            promptVersion: 1,
            rating: {
                question: (e) => r.intl.formatToPlainString(i.default["40Q5lb"], { labName: e }),
                lowLabel: () => r.intl.string(i.default.KbWvPG),
                highLabel: () => r.intl.string(i.default["/FWUxt"]),
            },
            choices: { question: () => r.intl.string(i.default["5R786S"]), selectMode: "single", options: l },
        },
    },
);

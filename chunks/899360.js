var l = t(839516),
    i = t(291848),
    r = t(792996);
let a = { kind: "available" },
    u = { kind: "all_full" };
function o(e) {
    let { name: n } = e,
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    return r.intl.formatToPlainString(i.default.xuM052, { orgName: n, displayNoun: t ?? "other" });
}
t.d(
    n,
    {},
    {
        Ay: function (e) {
            if (
                null == e ||
                0 === e.length ||
                !e.every((e) => {
                    let { organization: n } = e;
                    return (0, l.A)(n);
                })
            )
                return a;
            if (1 === e.length) {
                let [{ organization: n, displayNoun: t }] = e;
                return { kind: "single_full", organization: n, displayNoun: t };
            }
            return u;
        },
        m$: function (e) {
            switch (e.kind) {
                case "available":
                    return;
                case "single_full":
                    return o(e.organization, e.displayNoun);
                case "all_full":
                    return r.intl.string(i.default.bY80Jh);
            }
        },
        zA: o,
    },
);

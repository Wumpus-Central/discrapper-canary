var i = t(839516),
    r = t(673383),
    l = t(291848),
    a = t(792996);
let u = { kind: "available" },
    o = { kind: "all_full" };
function A(e) {
    let { name: n } = e,
        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : r.XG.GUILD;
    return a.intl.formatToPlainString(l.default.xuM052, { orgName: n, displayNoun: t });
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
                    return (0, i.A)(n);
                })
            )
                return u;
            if (1 === e.length) {
                let [{ organization: n }] = e;
                return { kind: "single_full", organization: n };
            }
            return o;
        },
        m$: function (e, n) {
            switch (e.kind) {
                case "available":
                    return;
                case "single_full":
                    return A(e.organization, n.get(e.organization.applicationId)?.displayNoun);
                case "all_full":
                    return a.intl.string(l.default.bY80Jh);
            }
        },
        zA: A,
    },
);
